// Solo-mode replacement for the socket.io game server.
//
// LocalGameSocket mimics the slice of the socket.io-client API that the game
// engine (engine/game.ts), the HUD overlay (game-overlay.tsx), the ping
// monitor (engine/ping.ts) and the leaderboard dialog (leaderboard.tsx) use,
// while running the whole Zombie Survival simulation locally at TICK_HZ.
// There is exactly one player, one room ("solo") and no network: server ->
// client events are dispatched to registered handlers, client -> server
// events drive the simulation, and run history lives in localStorage.

import {
  ARENA,
  BOOM_RADIUS,
  D_HEALTH,
  D_NUKE,
  D_SHOTGUN,
  D_SMG,
  DROP_TTL,
  E_BOOM,
  E_NUKE,
  E_PICKUP,
  PLAYER_HP,
  PLAYER_R,
  REVIVE_TIME,
  TICK_HZ,
  WEAPONS,
  ZOMBIES,
  Z_BOOMER,
  Z_BOSS,
  Z_BRUTE,
  Z_RUNNER,
  Z_WALKER,
  castRay,
  collide,
  type GameInput,
  type GamePhase,
  type Leaderboard,
  type LeaderboardEntry,
  type LeaderboardPeriod,
  type LeaderboardReply,
  type PlayerSnap,
  type Snapshot,
} from "../protocol";
import type { PlayerProfile } from "../player-profile";

export const LOCAL_PLAYER_ID = "local-player";
export const LOCAL_ROOM = "solo";
export const LOCAL_PROFILE: PlayerProfile = { name: "Player", color: "#4caf7d" };

const RUNS_KEY = "zombie-survival-runs";
const MAX_ALIVE = 26;
const SPAWN_INTERVAL = 0.7;
const INTERMISSION = 5;
const ATTACK_CD = 0.9;
const ATTACK_SLACK = 0.2;
const PICKUP_RANGE = 1.2;
const HEAL_AMOUNT = 40;
const BOOM_TRIGGER = 1.5;
const MAX_DROPS = 12;

const r2 = (value: number) => Math.round(value * 100) / 100;
const clamp01 = (value: number) => Math.max(0, Math.min(1, value));

type Handler = (...args: never[]) => void;
type Zed = { id: number; type: number; x: number; z: number; r: number; hp: number; maxHp: number; atkCd: number };
type Drop = { id: number; type: number; x: number; z: number; ttl: number };

// ---------------------------------------------------------------------------
// Run history (localStorage)
// ---------------------------------------------------------------------------

function loadRuns(): LeaderboardEntry[] {
  try {
    if (typeof window === "undefined") return [];
    const raw = window.localStorage.getItem(RUNS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as LeaderboardEntry[];
    return Array.isArray(parsed) ? parsed.filter((e) => e && typeof e.wave === "number") : [];
  } catch {
    return [];
  }
}

function saveRuns(runs: LeaderboardEntry[]) {
  try {
    if (typeof window === "undefined") return;
    window.localStorage.setItem(RUNS_KEY, JSON.stringify(runs.slice(0, 100)));
  } catch {
    // storage full/blocked: the run simply isn't recorded
  }
}

const byRank = (a: LeaderboardEntry, b: LeaderboardEntry) =>
  b.wave - a.wave || b.score - a.score || a.endedAt.localeCompare(b.endedAt);

function weekStartMs(now: Date) {
  const day = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
  day.setUTCDate(day.getUTCDate() - ((day.getUTCDay() + 6) % 7)); // back to Monday 00:00 UTC
  return day.getTime();
}

function buildLeaderboard(period: LeaderboardPeriod): Leaderboard {
  const runs = loadRuns();
  const best = [...runs].sort(byRank)[0] ?? null;
  const since = period === "week" ? weekStartMs(new Date()) : 0;
  const entries = runs
    .filter((entry) => new Date(entry.endedAt).getTime() >= since)
    .sort(byRank)
    .slice(0, 20);
  return { entries, personalBest: best };
}

function bestWave(): number {
  return loadRuns().reduce((max, entry) => Math.max(max, entry.wave), 0);
}

// ---------------------------------------------------------------------------
// Wave composition: growing counts and a widening mix from the ZOMBIES table
// ---------------------------------------------------------------------------

function waveComposition(wave: number): number[] {
  const comp: number[] = [];
  const add = (type: number, count: number) => {
    for (let i = 0; i < count; i++) comp.push(type);
  };
  if (wave % 5 === 0) add(Z_BOSS, 1);
  add(Z_WALKER, 5 + wave * 2);
  if (wave >= 2) add(Z_RUNNER, Math.floor(wave * 1.2));
  if (wave >= 3) add(Z_BRUTE, Math.floor((wave - 1) / 2));
  if (wave >= 4) add(Z_BOOMER, Math.floor(wave / 2));
  // shuffle the escorts; a boss always leads its wave
  const escorts = comp.filter((t) => t !== Z_BOSS);
  for (let i = escorts.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [escorts[i], escorts[j]] = [escorts[j], escorts[i]];
  }
  return comp.some((t) => t === Z_BOSS) ? [Z_BOSS, ...escorts] : escorts;
}

// ---------------------------------------------------------------------------
// The local socket + simulation
// ---------------------------------------------------------------------------

export class LocalGameSocket {
  readonly id = LOCAL_PLAYER_ID;
  connected = true;
  readonly io = { engine: { transport: { writable: true } } };

  private handlers = new Map<string, Set<Handler>>();
  private timer: ReturnType<typeof setInterval> | null = null;

  // room / run state
  private joined = false;
  private phase: GamePhase = "lobby";
  private runId: string | null = null;
  private runStartedAt = 0;
  private wave = 0;
  private score = 0;

  // the one player
  private px = 0;
  private pz = 8;
  private pa = -Math.PI / 2;
  private hp = PLAYER_HP;
  private weapon = 0;
  private ammo = -1;
  private down = false;
  private kills = 0;
  private ready = false;
  private inputSeq: number | undefined;
  private firing = false;
  private fireCd = 0;
  private downT = 0;

  // horde state
  private zombies = new Map<number, Zed>();
  private spawnQueue: number[] = [];
  private drops = new Map<number, Drop>();
  private nextZombieId = 1;
  private nextDropId = 1;
  private spawnT = 0;
  private nextWaveT = 0;

  // per-tick snapshot channels, drained by buildSnapshot()
  private tickShots: number[] = [];
  private tickEvents: number[] = [];
  private tickHits: { x: number; z: number; type: number; damage: number }[] = [];

  // -- socket.io surface ----------------------------------------------------

  readonly volatile = {
    emit: (event: string, ...args: unknown[]) => {
      this.handleEmit(event, args);
    },
    timeout: (_ms: number) => ({
      emit: (event: string, ...args: unknown[]) => {
        this.handleAckEmit(event, args);
      },
    }),
  };

  timeout(_ms: number) {
    return {
      emit: (event: string, ...args: unknown[]) => {
        this.handleAckEmit(event, args);
      },
    };
  }

  on(event: string, handler: Handler) {
    let set = this.handlers.get(event);
    if (!set) {
      set = new Set();
      this.handlers.set(event, set);
    }
    set.add(handler);
    this.startLoopIfNeeded();
    return this;
  }

  off(event?: string, handler?: Handler) {
    if (event === undefined) {
      this.handlers.clear();
    } else if (handler === undefined) {
      this.handlers.delete(event);
    } else {
      this.handlers.get(event)?.delete(handler);
    }
    if (!this.handlers.get("game:snap")?.size) this.stopLoop();
    return this;
  }

  emit(event: string, ...args: unknown[]) {
    this.handleEmit(event, args);
    return this;
  }

  // -- event routing ----------------------------------------------------------

  private dispatch(event: string, ...args: unknown[]) {
    const set = this.handlers.get(event);
    if (!set) return;
    for (const handler of [...set]) (handler as (...a: unknown[]) => void)(...args);
  }

  private handleEmit(event: string, args: unknown[]) {
    switch (event) {
      case "game:join":
        this.join();
        break;
      case "game:ready":
        this.ready = !!(args[0] as { ready?: boolean } | undefined)?.ready;
        break;
      case "game:start":
        this.startRun();
        break;
      case "game:lobby":
        this.toLobby();
        break;
      case "game:leave":
        this.leave();
        break;
      case "game:in":
        this.applyInput(args[0] as GameInput);
        break;
      case "game:ping": {
        const ack = args[args.length - 1];
        if (typeof ack === "function") queueMicrotask(() => (ack as () => void)());
        break;
      }
      case "game:leaderboard": {
        const ack = args[args.length - 1];
        if (typeof ack === "function") {
          const period = (args[0] as { period?: LeaderboardPeriod } | undefined)?.period ?? "all";
          const reply: LeaderboardReply = { data: buildLeaderboard(period) };
          queueMicrotask(() => (ack as (r: LeaderboardReply) => void)(reply));
        }
        break;
      }
    }
  }

  // socket.io timeout emits call back with (null, ...serverArgs) on success
  private handleAckEmit(event: string, args: unknown[]) {
    const ack = args[args.length - 1];
    if (typeof ack !== "function") {
      this.handleEmit(event, args);
      return;
    }
    const cb = ack as (...a: unknown[]) => void;
    if (event === "game:ping") {
      queueMicrotask(() => cb(null));
    } else if (event === "game:leaderboard") {
      const period = (args[0] as { period?: LeaderboardPeriod } | undefined)?.period ?? "all";
      const reply: LeaderboardReply = { data: buildLeaderboard(period) };
      queueMicrotask(() => cb(null, reply));
    } else {
      this.handleEmit(event, args.slice(0, -1));
      queueMicrotask(() => cb(null));
    }
  }

  // -- room / run lifecycle ---------------------------------------------------

  private join() {
    if (!this.joined) {
      this.joined = true;
      this.resetRoom();
    }
    queueMicrotask(() => this.dispatch("game:joined", { room: LOCAL_ROOM }));
    this.startLoopIfNeeded();
  }

  private leave() {
    this.joined = false;
    this.resetRoom();
    this.stopLoop();
  }

  private resetRoom() {
    this.phase = "lobby";
    this.runId = null;
    this.wave = 0;
    this.score = 0;
    this.zombies.clear();
    this.drops.clear();
    this.spawnQueue = [];
    this.nextWaveT = 0;
    this.resetPlayer();
  }

  private resetPlayer() {
    this.px = 0;
    this.pz = 8;
    this.pa = -Math.PI / 2;
    this.hp = PLAYER_HP;
    this.weapon = 0;
    this.ammo = -1;
    this.down = false;
    this.kills = 0;
    this.ready = false;
    this.firing = false;
    this.fireCd = 0;
    this.inputSeq = undefined;
  }

  private startRun() {
    if (!this.joined || this.phase !== "lobby") return;
    this.resetPlayer();
    this.score = 0;
    this.zombies.clear();
    this.drops.clear();
    this.runId = `run-${Date.now().toString(36)}-${Math.floor(Math.random() * 1e6).toString(36)}`;
    this.runStartedAt = performance.now();
    this.phase = "playing";
    this.startWave(1);
  }

  private toLobby() {
    if (this.phase !== "over") return;
    this.resetRoom();
  }

  private startWave(n: number) {
    this.wave = n;
    this.spawnQueue = waveComposition(n);
    this.spawnT = 0;
    this.nextWaveT = 0;
  }

  private gameOver() {
    this.phase = "over";
    this.firing = false;
    const entry: LeaderboardEntry = {
      id: this.runId ?? `run-${Date.now().toString(36)}`,
      wave: this.wave,
      score: this.score,
      duration: Math.max(0, Math.round((performance.now() - this.runStartedAt) / 1000)),
      endedAt: new Date().toISOString(),
      players: [{ name: LOCAL_PROFILE.name, color: LOCAL_PROFILE.color, kills: this.kills, me: true }],
    };
    const runs = loadRuns();
    runs.push(entry);
    saveRuns(runs);
    queueMicrotask(() => this.dispatch("game:leaderboard-updated"));
  }

  // -- input ------------------------------------------------------------------

  private applyInput(input: GameInput) {
    if (!Array.isArray(input)) return;
    const [x, z, aim, firing, seq] = input;
    if (typeof x === "number" && Number.isFinite(x) && typeof z === "number" && Number.isFinite(z)) {
      // The client predicts movement (already collided); re-collide here as
      // the authoritative check and adopt the position.
      const pos = { x, z };
      collide(pos, PLAYER_R);
      this.px = pos.x;
      this.pz = pos.z;
    }
    if (typeof aim === "number" && Number.isFinite(aim)) this.pa = aim;
    if (typeof seq === "number") this.inputSeq = seq;
    this.firing = firing === 1 && this.phase === "playing" && !this.down;
  }

  // -- tick loop ----------------------------------------------------------------

  private startLoopIfNeeded() {
    if (this.timer !== null || !this.joined) return;
    if (!this.handlers.get("game:snap")?.size) return;
    this.timer = setInterval(() => this.tick(), 1000 / TICK_HZ);
  }

  private stopLoop() {
    if (this.timer !== null) clearInterval(this.timer);
    this.timer = null;
  }

  private tick() {
    this.tickShots = [];
    this.tickEvents = [];
    this.tickHits = [];
    if (this.phase === "playing") this.simulate(1 / TICK_HZ);
    this.dispatch("game:snap", this.buildSnapshot());
  }

  private simulate(dt: number) {
    if (this.down) {
      this.downT -= dt;
      if (this.downT <= 0) {
        this.gameOver();
        return;
      }
    } else {
      this.fireCd -= dt;
      if (this.firing && this.fireCd <= 0) this.shoot();
      this.checkPickups();
    }

    // spawning
    if (this.spawnQueue.length > 0) {
      this.spawnT -= dt;
      if (this.spawnT <= 0 && this.zombies.size < MAX_ALIVE) {
        this.spawnZombie(this.spawnQueue.shift()!);
        this.spawnT = SPAWN_INTERVAL;
      }
    }

    this.updateZombies(dt);

    // drop expiry
    for (const [id, drop] of this.drops) {
      drop.ttl -= dt;
      if (drop.ttl <= 0) this.drops.delete(id);
    }

    // wave cleared -> intermission -> next wave
    if (!this.down && this.spawnQueue.length === 0 && this.zombies.size === 0) {
      if (this.nextWaveT <= 0) {
        this.nextWaveT = INTERMISSION;
      } else {
        this.nextWaveT -= dt;
        if (this.nextWaveT <= 0) this.startWave(this.wave + 1);
      }
    }
  }

  private spawnZombie(type: number) {
    const cfg = ZOMBIES[type] ?? ZOMBIES[0];
    const inset = ARENA - 1.2;
    const side = Math.floor(Math.random() * 4);
    const along = Math.random() * 2 * inset - inset;
    let x = side === 0 ? -inset : side === 1 ? inset : along;
    let z = side === 2 ? -inset : side === 3 ? inset : along;
    // never spawn on top of the player: mirror to the far side
    if (Math.hypot(x - this.px, z - this.pz) < 9) {
      x = -x;
      z = -z;
    }
    const pos = { x, z };
    collide(pos, cfg.r);
    const id = this.nextZombieId++;
    this.zombies.set(id, { id, type, x: pos.x, z: pos.z, r: cfg.r, hp: cfg.hp, maxHp: cfg.hp, atkCd: 0 });
  }

  private updateZombies(dt: number) {
    // separation: cheap pairwise push-apart so the horde doesn't stack
    const list = [...this.zombies.values()];
    for (let i = 0; i < list.length; i++) {
      for (let j = i + 1; j < list.length; j++) {
        const a = list[i];
        const b = list[j];
        const dx = b.x - a.x;
        const dz = b.z - a.z;
        const min = a.r + b.r;
        const d2 = dx * dx + dz * dz;
        if (d2 >= min * min || d2 === 0) continue;
        const d = Math.sqrt(d2);
        const push = ((min - d) / d) * 0.5;
        a.x -= dx * push;
        a.z -= dz * push;
        b.x += dx * push;
        b.z += dz * push;
      }
    }

    for (const zed of [...this.zombies.values()]) {
      const cfg = ZOMBIES[zed.type] ?? ZOMBIES[0];
      zed.atkCd -= dt;
      const dx = this.px - zed.x;
      const dz = this.pz - zed.z;
      const dist = Math.hypot(dx, dz);

      if (zed.type === Z_BOOMER && dist <= BOOM_TRIGGER && !this.down) {
        this.killZombie(zed, { drops: false });
        continue;
      }
      const range = zed.r + PLAYER_R + ATTACK_SLACK;
      if (dist > range) {
        const step = Math.min(cfg.speed * dt, dist);
        const pos = { x: zed.x + (dx / dist) * step, z: zed.z + (dz / dist) * step };
        collide(pos, zed.r);
        zed.x = pos.x;
        zed.z = pos.z;
      } else if (zed.atkCd <= 0 && !this.down) {
        zed.atkCd = ATTACK_CD;
        this.damagePlayer(cfg.dmg);
      }
    }
  }

  private shoot() {
    const w = WEAPONS[this.weapon] ?? WEAPONS[0];
    if (this.ammo === 0) {
      // dry fire: fall back to the pistol
      this.weapon = 0;
      this.ammo = -1;
      this.fireCd = 0.1;
      return;
    }
    this.fireCd = w.cd / 1000;
    if (this.ammo > 0) this.ammo--;

    const damage = new Map<Zed, number>();
    let firstDist: number = w.range;
    for (let pellet = 0; pellet < w.pellets; pellet++) {
      const angle = this.pa + (Math.random() - 0.5) * w.spread;
      const { dist, hit } = castRay(this.px, this.pz, angle, w.range, this.zombies.values());
      if (pellet === 0) firstDist = dist;
      if (hit) damage.set(hit, (damage.get(hit) ?? 0) + w.dmg);
    }
    this.tickShots.push(0, r2(this.px), r2(this.pz), r2(this.pa), r2(firstDist));
    for (const [zed, dmg] of damage) {
      zed.hp -= dmg;
      this.tickHits.push({ x: zed.x, z: zed.z, type: zed.type, damage: dmg });
      if (zed.hp <= 0) this.killZombie(zed, { drops: true });
    }
    if (this.ammo === 0) {
      this.weapon = 0;
      this.ammo = -1;
    }
  }

  private killZombie(zed: Zed, opts: { drops: boolean }) {
    if (!this.zombies.delete(zed.id)) return;
    const cfg = ZOMBIES[zed.type] ?? ZOMBIES[0];
    this.kills++;
    this.score += cfg.score;
    if (zed.type === Z_BOOMER) this.explode(zed);
    if (opts.drops) this.rollDrop(zed);
  }

  private explode(zed: Zed) {
    this.tickEvents.push(E_BOOM, r2(zed.x), r2(zed.z), 0);
    if (this.down) return;
    const dist = Math.hypot(zed.x - this.px, zed.z - this.pz);
    if (dist <= BOOM_RADIUS) this.damagePlayer(dist <= BOOM_RADIUS / 2 ? 40 : 20);
  }

  private rollDrop(zed: Zed) {
    if (this.drops.size >= MAX_DROPS) return;
    let type: number | null = null;
    if (zed.type === Z_BOSS) {
      type = Math.random() < 0.5 ? D_NUKE : D_HEALTH;
    } else {
      const roll = Math.random();
      if (roll < 0.12) type = D_HEALTH;
      else if (roll < 0.19) type = D_SHOTGUN;
      else if (roll < 0.26) type = D_SMG;
      else if (roll < 0.285) type = D_NUKE;
    }
    if (type === null) return;
    const id = this.nextDropId++;
    this.drops.set(id, { id, type, x: zed.x, z: zed.z, ttl: DROP_TTL });
  }

  private checkPickups() {
    for (const [id, drop] of this.drops) {
      if (Math.hypot(drop.x - this.px, drop.z - this.pz) > PICKUP_RANGE) continue;
      this.drops.delete(id);
      if (drop.type === D_NUKE) {
        this.tickEvents.push(E_NUKE, r2(this.px), r2(this.pz), 0);
        for (const zed of [...this.zombies.values()]) {
          this.zombies.delete(zed.id);
          this.kills++;
          this.score += (ZOMBIES[zed.type] ?? ZOMBIES[0]).score;
        }
        this.spawnQueue = [];
      } else {
        this.tickEvents.push(E_PICKUP, r2(drop.x), r2(drop.z), drop.type);
        if (drop.type === D_HEALTH) this.hp = Math.min(PLAYER_HP, this.hp + HEAL_AMOUNT);
        else if (drop.type === D_SHOTGUN) {
          this.weapon = 1;
          this.ammo = WEAPONS[1].ammo;
        } else if (drop.type === D_SMG) {
          this.weapon = 2;
          this.ammo = WEAPONS[2].ammo;
        }
      }
    }
  }

  private damagePlayer(dmg: number) {
    if (this.down || dmg <= 0) return;
    this.hp -= dmg;
    if (this.hp <= 0) {
      this.hp = 0;
      this.down = true;
      this.downT = REVIVE_TIME;
      this.firing = false;
    }
  }

  // -- snapshot -----------------------------------------------------------------

  private buildSnapshot(): Snapshot {
    const player: PlayerSnap = {
      id: LOCAL_PLAYER_ID,
      name: LOCAL_PROFILE.name,
      color: LOCAL_PROFILE.color,
      x: r2(this.px),
      z: r2(this.pz),
      a: r2(this.pa),
      hp: Math.max(0, Math.round(this.hp)),
      w: this.weapon,
      ammo: this.ammo,
      down: this.down,
      rev: 0,
      kills: this.kills,
      inputSeq: this.inputSeq,
      ready: this.ready,
      connected: true,
    };
    const z: number[] = [];
    for (const zed of this.zombies.values()) {
      z.push(zed.id, zed.type, r2(zed.x), r2(zed.z), r2(clamp01(zed.hp / zed.maxHp)));
    }
    const d: number[] = [];
    const dropTtl: Record<number, number> = {};
    for (const drop of this.drops.values()) {
      d.push(drop.id, drop.type, r2(drop.x), r2(drop.z));
      dropTtl[drop.id] = r2(Math.max(0, drop.ttl));
    }
    return {
      room: LOCAL_ROOM,
      hostId: LOCAL_PLAYER_ID,
      runId: this.runId,
      phase: this.phase,
      wave: this.wave,
      left: this.zombies.size + this.spawnQueue.length,
      next: this.nextWaveT > 0 ? Math.ceil(this.nextWaveT) : 0,
      score: this.score,
      best: Math.max(bestWave(), this.phase === "playing" ? this.wave : 0),
      p: [player],
      z,
      d,
      s: this.tickShots,
      e: this.tickEvents,
      hits: this.tickHits,
      dropTtl,
    };
  }
}
