// Minimal local user shape for profile resolution — the realtime presence
// system was removed, so the game no longer imports types from it.
type GameUser = {
  socketId: string;
  name: string;
  color: string;
  avatar?: string;
};
import type { PlayerSnap } from "./protocol";

export type PlayerProfile = { name: string; color: string; avatar?: string };
export type PlayerProfiles = Map<string, PlayerProfile>;

export function collectPlayerProfiles(users: GameUser[]): PlayerProfiles {
  return new Map(
    users.map((user) => [
      user.socketId,
      {
        name: user.name,
        color: user.color,
        avatar: user.avatar,
      },
    ]),
  );
}

export function resolvePlayerProfile(
  player: PlayerSnap,
  profiles: PlayerProfiles,
): PlayerProfile {
  const profile = profiles.get(player.id);
  return {
    name: profile?.name || player.name,
    color: profile?.color || player.color,
    avatar: profile?.avatar,
  };
}
