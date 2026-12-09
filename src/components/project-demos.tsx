"use client";

/**
 * Interactive mini-demos for Mad's projects.
 * Everything runs locally in the browser (useState only) — no backend,
 * no database — so visitors can *feel* each product from the portfolio.
 */
import React, { useEffect, useMemo, useState } from "react";
import {
  ArrowLeftRight,
  BadgeCheck,
  Bell,
  Boxes,
  CalendarCheck,
  Check,
  GraduationCap,
  Images,
  Inbox,
  LayoutDashboard,
  MessageCircle,
  Minus,
  PackageSearch,
  Plus,
  RotateCcw,
  ScanFace,
  Search,
  Send,
  ShieldAlert,
  ShoppingCart,
  Trash2,
  Truck,
  Users,
  Wallet,
} from "lucide-react";
import { cn } from "@/lib/utils";

/* ---------------------------------- shared --------------------------------- */

const DemoShell = ({
  title,
  hint,
  children,
}: {
  title: string;
  hint: string;
  children: React.ReactNode;
}) => (
  <div className="rounded-2xl border border-border bg-card/60 overflow-hidden">
    <div className="flex items-center justify-between gap-3 border-b border-border px-5 py-3">
      <div className="flex items-center gap-2 min-w-0">
        <span className="relative flex h-2.5 w-2.5 shrink-0">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60" />
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
        </span>
        <span className="font-semibold text-sm truncate">{title}</span>
      </div>
      <span className="text-[11px] uppercase tracking-widest text-muted-foreground shrink-0">
        Live demo · {hint}
      </span>
    </div>
    <div className="p-5">{children}</div>
  </div>
);

const Chip = ({
  active,
  onClick,
  children,
}: {
  active?: boolean;
  onClick?: () => void;
  children: React.ReactNode;
}) => (
  <button
    type="button"
    onClick={onClick}
    className={cn(
      "px-3 py-1.5 rounded-full text-xs font-medium border transition-colors",
      active
        ? "bg-primary text-primary-foreground border-primary"
        : "bg-transparent text-muted-foreground border-border hover:text-foreground hover:border-foreground/40"
    )}
  >
    {children}
  </button>
);

const Kpi = ({ label, value, sub, tone }: { label: string; value: string; sub: string; tone?: string }) => (
  <div className="rounded-xl border border-border bg-background/60 px-4 py-3">
    <div className="text-[10px] uppercase tracking-[0.14em] text-muted-foreground font-semibold">{label}</div>
    <div className={cn("text-2xl font-bold mt-1", tone)}>{value}</div>
    <div className="text-xs text-muted-foreground">{sub}</div>
  </div>
);

/* --------------------------- School Admin (Django) -------------------------- */

type Attendance = "present" | "absent" | "late";
const SCHOOL_STUDENTS = [
  "Adam El Fassi",
  "Sara Bennani",
  "Youssef Amrani",
  "Lina Haddad",
  "Omar Chraïbi",
  "Nour El Amrani",
  "Karim Bennis",
  "Maya Idrissi",
];
const SCHOOL_NAV = [
  { label: "Dashboard", icon: LayoutDashboard },
  { label: "Students", icon: GraduationCap },
  { label: "Teachers", icon: Users },
  { label: "Classes", icon: Boxes },
  { label: "Schedule", icon: CalendarCheck },
  { label: "Attendance", icon: BadgeCheck },
];

export const SchoolDemo = () => {
  const [marks, setMarks] = useState<Record<string, Attendance>>(() =>
    Object.fromEntries(SCHOOL_STUDENTS.map((s) => [s, "present" as Attendance]))
  );
  const [saved, setSaved] = useState(false);
  const counts = useMemo(() => {
    const c = { present: 0, absent: 0, late: 0 };
    Object.values(marks).forEach((m) => c[m]++);
    return c;
  }, [marks]);
  const rate = Math.round(((counts.present + counts.late * 0.5) / SCHOOL_STUDENTS.length) * 100);

  const cycle = (name: string) => {
    setSaved(false);
    setMarks((m) => ({
      ...m,
      [name]: m[name] === "present" ? "absent" : m[name] === "absent" ? "late" : "present",
    }));
  };

  return (
    <DemoShell title="School Admin — Gestion Étudiants" hint="click a status to change it">
      <div className="flex rounded-xl overflow-hidden border border-border">
        <aside className="hidden sm:flex w-40 shrink-0 flex-col gap-1 bg-[#0f172a] text-slate-400 p-3">
          <div className="text-white font-bold text-[13px] leading-tight px-2 pb-3">
            School Management System
          </div>
          {SCHOOL_NAV.map((n, i) => (
            <span
              key={n.label}
              className={cn(
                "flex items-center gap-2 rounded-lg px-2.5 py-2 text-xs font-semibold",
                i === 5 ? "bg-blue-900 text-white" : ""
              )}
            >
              <n.icon className="w-3.5 h-3.5" /> {n.label}
            </span>
          ))}
          <div className="mt-3 px-2 text-[10px] uppercase tracking-widest text-slate-500">Communication</div>
          <span className="flex items-center gap-2 rounded-lg px-2.5 py-2 text-xs font-semibold">
            <MessageCircle className="w-3.5 h-3.5" /> Chat
          </span>
          <span className="flex items-center gap-2 rounded-lg px-2.5 py-2 text-xs font-semibold">
            <Inbox className="w-3.5 h-3.5" /> Inbox
          </span>
        </aside>
        <div className="flex-1 min-w-0 p-4 bg-background/40">
          <div className="grid grid-cols-3 gap-2.5 mb-4">
            <Kpi label="Students" value="486" sub="18 classes" />
            <Kpi label="Teachers" value="34" sub="6 subjects" />
            <Kpi label="Attendance" value={`${rate} %`} sub="today, 3ème B" tone="text-emerald-500" />
          </div>
          <div className="grid sm:grid-cols-2 gap-2">
            {SCHOOL_STUDENTS.map((name) => (
              <div
                key={name}
                className="flex items-center justify-between gap-2 rounded-lg border border-border px-3 py-2"
              >
                <span className="text-sm truncate">{name}</span>
                <button
                  type="button"
                  onClick={() => cycle(name)}
                  className={cn(
                    "shrink-0 text-[11px] font-semibold px-2.5 py-1 rounded-full transition-colors",
                    marks[name] === "present" && "bg-emerald-500/15 text-emerald-500",
                    marks[name] === "absent" && "bg-red-500/15 text-red-500",
                    marks[name] === "late" && "bg-amber-500/15 text-amber-500"
                  )}
                >
                  {marks[name] === "present" ? "Present" : marks[name] === "absent" ? "Absent" : "Late"}
                </button>
              </div>
            ))}
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
            <span>
              {counts.present} present · {counts.absent} absent · {counts.late} late
            </span>
            <button
              type="button"
              onClick={() => setSaved(true)}
              className="ml-auto inline-flex items-center gap-2 bg-blue-700 text-white text-xs font-medium px-4 py-2 rounded-full hover:bg-blue-700/80 transition-colors"
            >
              {saved ? (
                <>
                  <BadgeCheck className="w-4 h-4" /> Saved — report updated
                </>
              ) : (
                "Save attendance"
              )}
            </button>
          </div>
        </div>
      </div>
    </DemoShell>
  );
};

/* ---------------------------------- Stock ---------------------------------- */

type Product = { name: string; sku: string; qty: number; price: number; seuil: number };
const INITIAL_PRODUCTS: Product[] = [
  { name: "Souris sans fil Logi", sku: "SKU-1001", qty: 5, price: 249, seuil: 8 },
  { name: "Clavier mécanique RGB", sku: "SKU-1002", qty: 26, price: 549, seuil: 10 },
  { name: "Écran 24\" Full HD", sku: "SKU-1003", qty: 11, price: 1899, seuil: 6 },
  { name: "Câble HDMI 2m", sku: "SKU-1004", qty: 3, price: 79, seuil: 15 },
  { name: "SSD 256 Go", sku: "SKU-1005", qty: 42, price: 499, seuil: 12 },
  { name: "Casque gaming", sku: "SKU-1006", qty: 0, price: 399, seuil: 5 },
];
const STOCK_MOVES = [
  { when: "Aujourd'hui 10:42", type: "Sortie", product: "Souris sans fil Logi", delta: -6, why: "Vente comptoir" },
  { when: "Aujourd'hui 09:15", type: "Entrée", product: "SSD 256 Go", delta: 20, why: "Réception fournisseur" },
  { when: "Hier 17:30", type: "Sortie", product: "Clavier mécanique RGB", delta: -4, why: "Commande #1042" },
  { when: "Hier 15:02", type: "Ajustement", product: "Câble HDMI 2m", delta: -2, why: "Inventaire physique" },
];

const stockStatus = (p: Product) =>
  p.qty === 0
    ? { label: "Rupture", cls: "bg-red-500/15 text-red-500", bar: "bg-red-500" }
    : p.qty <= p.seuil
      ? { label: "Stock bas", cls: "bg-amber-500/15 text-amber-500", bar: "bg-amber-500" }
      : { label: "En stock", cls: "bg-emerald-500/15 text-emerald-500", bar: "bg-emerald-500" };

export const StockDemo = () => {
  const [tab, setTab] = useState<"inventaire" | "mouvements">("inventaire");
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [query, setQuery] = useState("");
  const [newName, setNewName] = useState("");
  const [newQty, setNewQty] = useState("");

  const visible = products.filter(
    (p) =>
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.sku.toLowerCase().includes(query.toLowerCase())
  );
  const totalValue = products.reduce((s, p) => s + p.qty * p.price, 0);
  const alerts = products.filter((p) => p.qty <= p.seuil);

  const bump = (sku: string, delta: number) =>
    setProducts((ps) =>
      ps.map((p) => (p.sku === sku ? { ...p, qty: Math.max(0, p.qty + delta) } : p))
    );

  const addProduct = () => {
    const name = newName.trim();
    const qty = parseInt(newQty, 10);
    if (!name || isNaN(qty)) return;
    setProducts((ps) => [
      ...ps,
      { name, sku: `SKU-${1007 + ps.length}`, qty, price: 100, seuil: 5 },
    ]);
    setNewName("");
    setNewQty("");
  };

  return (
    <DemoShell title="StockPro — Inventory dashboard" hint="search, adjust quantities, switch tabs">
      <div className="flex rounded-xl overflow-hidden border border-border">
        <aside className="hidden sm:flex w-40 shrink-0 flex-col gap-1 bg-[#111827] text-slate-400 p-3">
          <div className="text-white font-extrabold text-base px-2 pb-3">
            Stock<span className="text-indigo-400">Pro</span>
          </div>
          {[
            { label: "Tableau de bord", icon: LayoutDashboard, key: null },
            { label: "Inventaire", icon: Boxes, key: "inventaire" as const },
            { label: "Mouvements", icon: ArrowLeftRight, key: "mouvements" as const },
            { label: "Alertes", icon: Bell, key: null },
          ].map((n) => (
            <button
              key={n.label}
              type="button"
              onClick={() => n.key && setTab(n.key)}
              className={cn(
                "flex items-center gap-2 rounded-lg px-2.5 py-2 text-xs font-semibold text-left",
                n.key === tab ? "bg-indigo-600 text-white" : ""
              )}
            >
              <n.icon className="w-3.5 h-3.5" /> {n.label}
              {n.label === "Alertes" && alerts.length > 0 && (
                <span className="ml-auto bg-amber-500 text-white text-[10px] font-bold rounded-full px-1.5">
                  {alerts.length}
                </span>
              )}
            </button>
          ))}
          <div className="mt-auto px-2 text-[11px] text-slate-500">Magasin Central · Casablanca</div>
        </aside>
        <div className="flex-1 min-w-0 p-4 bg-background/40">
          <div className="grid grid-cols-3 gap-2.5 mb-4">
            <Kpi label="Valeur du stock" value={`${totalValue.toLocaleString("fr-FR")} DH`} sub="recalculée en direct" />
            <Kpi label="Produits" value={String(products.length)} sub="références actives" />
            <Kpi
              label="Alertes"
              value={String(alerts.length)}
              sub="stock bas / rupture"
              tone={alerts.length ? "text-amber-500" : "text-emerald-500"}
            />
          </div>
          {tab === "inventaire" ? (
            <>
              <div className="relative mb-3">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Rechercher un produit, un SKU…"
                  className="w-full bg-background border border-border rounded-lg pl-9 pr-3 py-2 min-h-11 text-base outline-none focus:border-indigo-500"
                />
              </div>
              <div className="space-y-2">
                {visible.map((p) => {
                  const st = stockStatus(p);
                  return (
                    <div key={p.sku} className="flex items-center gap-3 rounded-lg border border-border px-3 py-2">
                      <div className="min-w-0 flex-1">
                        <div className="text-sm font-medium truncate">{p.name}</div>
                        <div className="text-xs text-muted-foreground">
                          {p.sku} · {p.price} DH · valeur {(p.qty * p.price).toLocaleString("fr-FR")} DH
                        </div>
                        <div className="h-1.5 w-28 rounded-full bg-muted mt-1.5 overflow-hidden">
                          <div
                            className={cn("h-full rounded-full transition-all", st.bar)}
                            style={{ width: `${Math.min(100, p.qty * 2.2)}%` }}
                          />
                        </div>
                      </div>
                      <span className={cn("hidden md:inline text-[11px] font-semibold px-2.5 py-1 rounded-full", st.cls)}>
                        {st.label}
                      </span>
                      <div className="flex items-center gap-1 shrink-0">
                        <button type="button" aria-label="Decrease quantity" onClick={() => bump(p.sku, -1)} className="w-7 h-7 grid place-items-center rounded-md border border-border hover:bg-muted transition-colors">
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-8 text-center text-sm font-semibold tabular-nums">{p.qty}</span>
                        <button type="button" aria-label="Increase quantity" onClick={() => bump(p.sku, 1)} className="w-7 h-7 grid place-items-center rounded-md border border-border hover:bg-muted transition-colors">
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
                {visible.length === 0 && (
                  <p className="text-sm text-muted-foreground flex items-center gap-2 py-2">
                    <PackageSearch className="w-4 h-4" /> Aucun produit ne correspond à « {query} ».
                  </p>
                )}
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <input value={newName} onChange={(e) => setNewName(e.target.value)} placeholder="Nouveau produit…" className="flex-1 min-w-[140px] bg-background border border-border rounded-lg px-3 py-2 min-h-11 text-base outline-none focus:border-indigo-500" />
                <input value={newQty} onChange={(e) => setNewQty(e.target.value.replace(/[^0-9]/g, ""))} placeholder="Qté" inputMode="numeric" className="w-20 bg-background border border-border rounded-lg px-3 py-2 min-h-11 text-base outline-none focus:border-indigo-500" />
                <button type="button" onClick={addProduct} className="inline-flex items-center gap-2 bg-indigo-600 text-white text-xs font-medium px-4 py-2 rounded-full hover:bg-indigo-600/80 transition-colors">
                  <Plus className="w-4 h-4" /> Ajouter
                </button>
              </div>
            </>
          ) : (
            <div className="space-y-2">
              {STOCK_MOVES.map((m, i) => (
                <div key={i} className="flex flex-wrap items-center gap-3 rounded-lg border border-border px-3 py-2.5">
                  <span
                    className={cn(
                      "text-[11px] font-semibold px-2.5 py-1 rounded-full",
                      m.type === "Entrée" && "bg-emerald-500/15 text-emerald-500",
                      m.type === "Sortie" && "bg-blue-500/15 text-blue-500",
                      m.type === "Ajustement" && "bg-violet-500/15 text-violet-500"
                    )}
                  >
                    {m.type}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-medium truncate">{m.product}</div>
                    <div className="text-xs text-muted-foreground">{m.when} · {m.why}</div>
                  </div>
                  <span className={cn("font-bold tabular-nums", m.delta > 0 ? "text-emerald-500" : "text-red-500")}>
                    {m.delta > 0 ? `+${m.delta}` : m.delta}
                  </span>
                </div>
              ))}
              <p className="text-xs text-muted-foreground pt-1">
                Chaque entrée, sortie et ajustement est journalisé — la valeur du stock suit en temps réel.
              </p>
            </div>
          )}
        </div>
      </div>
    </DemoShell>
  );
};

/* -------------------------------- StageLink -------------------------------- */

type Offer = {
  title: string;
  company: string;
  city: string;
  type: "PFE" | "Été" | "Observation" | "Micro-mission";
  mode: string;
  paid: boolean;
  tags: string;
};
const OFFERS: Offer[] = [
  { title: "Développeur Web Full Stack", company: "Synext Groupe", city: "Casablanca", type: "PFE", mode: "Présentiel", paid: true, tags: "PHP · Laravel · React" },
  { title: "Stagiaire Développeur PHP", company: "AtlasTech", city: "Rabat", type: "PFE", mode: "Hybride", paid: true, tags: "PHP · MySQL · Bootstrap" },
  { title: "Développeur Front-End React", company: "DataSoft", city: "Casablanca", type: "Été", mode: "Remote", paid: false, tags: "React · TypeScript · API" },
  { title: "Intégration maquette Figma", company: "Studio Nord", city: "Tanger", type: "Micro-mission", mode: "Remote", paid: true, tags: "Figma · HTML/CSS" },
  { title: "Stagiaire Support IT", company: "NetMaroc", city: "Mohammedia", type: "Observation", mode: "Présentiel", paid: false, tags: "Réseaux · Windows" },
  { title: "API REST Laravel — module auth", company: "CloudDZ", city: "Agadir", type: "Micro-mission", mode: "Remote", paid: true, tags: "Laravel · MySQL" },
];
const APP_STEPS = ["Envoyée", "Consultée", "Présélectionnée", "Entretien", "Décision"];
const VERIF_QUEUE = [
  { name: "Yasmine R.", doc: "Carte étudiant", score: 92 },
  { name: "Omar C.", doc: "Attestation de scolarité", score: 88 },
  { name: "Lina H.", doc: "Carte étudiant", score: 95 },
];

export const StageLinkDemo = () => {
  const [view, setView] = useState<"offres" | "candidatures" | "admin">("offres");
  const [section, setSection] = useState<"Stages" | "Micro-missions">("Stages");
  const [query, setQuery] = useState("");
  const [applied, setApplied] = useState<Set<string>>(new Set(["Développeur Web Full Stack"]));
  const [decisions, setDecisions] = useState<Record<string, string>>({});

  const visible = OFFERS.filter(
    (o) =>
      (section === "Micro-missions" ? o.type === "Micro-mission" : o.type !== "Micro-mission") &&
      (o.title + o.company + o.tags + o.city).toLowerCase().includes(query.toLowerCase())
  );

  const apply = (title: string) =>
    setApplied((s) => {
      const next = new Set(s);
      if (next.has(title)) next.delete(title);
      else next.add(title);
      return next;
    });

  return (
    <DemoShell title="StageLink — the complete app" hint="student side + admin verification">
      <div className="flex flex-wrap items-center gap-2 mb-4">
        <span className="font-extrabold text-[#1e4f9c] dark:text-blue-300 mr-1">
          Stage<span className="text-teal-500">Link</span>
        </span>
        {(
          [
            ["offres", "Offres"],
            ["candidatures", `Mes candidatures (${applied.size})`],
            ["admin", "Admin + Vérification"],
          ] as const
        ).map(([key, label]) => (
          <Chip key={key} active={view === key} onClick={() => setView(key)}>
            {label}
          </Chip>
        ))}
        <span className="ml-auto inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-full bg-teal-500/15 text-teal-600 dark:text-teal-400">
          <BadgeCheck className="w-3.5 h-3.5" /> Étudiant vérifié
        </span>
      </div>

      {view === "offres" && (
        <>
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <div className="flex rounded-full border border-border overflow-hidden">
              {(["Stages", "Micro-missions"] as const).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSection(s)}
                  className={cn(
                    "px-4 py-1.5 text-xs font-semibold transition-colors",
                    section === s ? "bg-[#0b2a5b] text-white" : "text-muted-foreground"
                  )}
                >
                  {s}
                </button>
              ))}
            </div>
            <div className="relative flex-1 min-w-[180px]">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Rechercher une offre, une technologie, une ville…"
                className="w-full bg-background border border-border rounded-lg pl-9 pr-3 py-2 min-h-11 text-base outline-none focus:border-teal-500"
              />
            </div>
          </div>
          <div className="space-y-2">
            {visible.map((o) => {
              const done = applied.has(o.title);
              return (
                <div
                  key={o.title}
                  className={cn(
                    "flex flex-wrap items-center gap-3 rounded-lg border px-4 py-3 transition-colors",
                    done ? "border-teal-500/50 bg-teal-500/5" : "border-border"
                  )}
                >
                  <div className="min-w-0 flex-1">
                    <div className="font-medium truncate">{o.title}</div>
                    <div className="text-xs text-muted-foreground">
                      {o.company} · {o.city} · {o.tags}
                    </div>
                  </div>
                  <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-blue-500/15 text-blue-500">{o.type}</span>
                  <span className="hidden md:inline text-[11px] font-semibold px-2.5 py-1 rounded-full bg-muted text-muted-foreground">{o.mode}</span>
                  <span className={cn("hidden md:inline text-[11px] font-semibold px-2.5 py-1 rounded-full", o.paid ? "bg-emerald-500/15 text-emerald-500" : "bg-muted text-muted-foreground")}>
                    {o.paid ? "Rémunéré" : "Non rémunéré"}
                  </span>
                  <button
                    type="button"
                    onClick={() => apply(o.title)}
                    className={cn(
                      "inline-flex items-center gap-2 text-xs font-medium px-4 py-2 rounded-full transition-colors",
                      done ? "bg-emerald-500/15 text-emerald-500" : "bg-teal-500 text-white hover:bg-teal-500/80"
                    )}
                  >
                    {done ? (
                      <>
                        <BadgeCheck className="w-4 h-4" /> Candidature envoyée
                      </>
                    ) : (
                      <>
                        <Send className="w-3.5 h-3.5" /> Postuler
                      </>
                    )}
                  </button>
                </div>
              );
            })}
            {visible.length === 0 && (
              <p className="text-sm text-muted-foreground py-2">Aucune offre ne correspond à ta recherche.</p>
            )}
          </div>
        </>
      )}

      {view === "candidatures" && (
        <div className="space-y-2">
          {OFFERS.filter((o) => applied.has(o.title)).map((o, idx) => {
            const step = idx === 0 ? 4 : 1;
            return (
              <div key={o.title} className="rounded-lg border border-border px-4 py-3">
                <div className="flex flex-wrap items-center gap-3">
                  <div className="min-w-0 flex-1">
                    <div className="font-medium truncate">{o.title}</div>
                    <div className="text-xs text-muted-foreground">{o.company} · {o.city}</div>
                  </div>
                  <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-blue-500/15 text-blue-500">
                    {APP_STEPS[step - 1]}
                  </span>
                </div>
                <div className="flex items-center gap-1.5 mt-3">
                  {APP_STEPS.map((s, i) => (
                    <React.Fragment key={s}>
                      <span className={cn("w-2.5 h-2.5 rounded-full shrink-0", i < step ? "bg-teal-500" : "bg-muted")} />
                      {i < APP_STEPS.length - 1 && (
                        <span className={cn("h-0.5 flex-1 rounded", i < step - 1 ? "bg-teal-500" : "bg-muted")} />
                      )}
                    </React.Fragment>
                  ))}
                </div>
                <div className="flex justify-between text-[10px] text-muted-foreground mt-1.5">
                  {APP_STEPS.map((s) => (
                    <span key={s}>{s}</span>
                  ))}
                </div>
              </div>
            );
          })}
          {applied.size === 0 && (
            <p className="text-sm text-muted-foreground py-2">
              Aucune candidature pour le moment — postule depuis l&apos;onglet Offres.
            </p>
          )}
        </div>
      )}

      {view === "admin" && (
        <div>
          <p className="text-sm text-muted-foreground mb-3">
            Un seul dashboard pour l&apos;admin et la vérification : le score OpenCV est indicatif,
            la décision reste humaine. Le justificatif n&apos;est jamais public.
          </p>
          <div className="space-y-2">
            {VERIF_QUEUE.map((v) => {
              const d = decisions[v.name];
              return (
                <div key={v.name} className="flex flex-wrap items-center gap-3 rounded-lg border border-border px-4 py-3">
                  <ScanFace className="w-5 h-5 text-teal-500 shrink-0" />
                  <div className="min-w-0 flex-1">
                    <div className="font-medium">{v.name}</div>
                    <div className="text-xs text-muted-foreground">
                      {v.doc} · score qualité {v.score} % (indicatif)
                    </div>
                  </div>
                  {d ? (
                    <span className={cn("text-[11px] font-semibold px-2.5 py-1 rounded-full", d === "Approuvée" ? "bg-emerald-500/15 text-emerald-500" : "bg-red-500/15 text-red-500")}>
                      {d}
                    </span>
                  ) : (
                    <>
                      <button type="button" onClick={() => setDecisions((x) => ({ ...x, [v.name]: "Approuvée" }))} className="inline-flex items-center gap-1.5 bg-teal-500 text-white text-xs font-medium px-3.5 py-1.5 rounded-full hover:bg-teal-500/80 transition-colors">
                        <Check className="w-3.5 h-3.5" /> Approuver
                      </button>
                      <button type="button" onClick={() => setDecisions((x) => ({ ...x, [v.name]: "Refusée" }))} className="text-xs font-medium text-red-500 border border-red-500/30 rounded-full px-3.5 py-1.5 hover:bg-red-500/10 transition-colors">
                        Refuser
                      </button>
                    </>
                  )}
                </div>
              );
            })}
          </div>
          {Object.keys(decisions).length > 0 && (
            <button type="button" onClick={() => setDecisions({})} className="mt-3 inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors">
              <RotateCcw className="w-3.5 h-3.5" /> Réinitialiser la file
            </button>
          )}
        </div>
      )}
    </DemoShell>
  );
};

/* --------------------------------- Boutique -------------------------------- */

type ShopItem = { id: string; name: string; cat: string; price: number; old?: number; badge?: string; img: string };
const SHOP_ITEMS: ShopItem[] = [
  { id: "p01", name: "Robe Florale d'Été", cat: "Femme", price: 349, old: 449, badge: "Nouveau", img: "/assets/projects-screenshots/boutique/collection.png" },
  { id: "p03", name: "T-Shirt Blanc Premium", cat: "Homme", price: 129, old: 179, badge: "Promo", img: "" },
  { id: "p07", name: "Sac à Main Cuir", cat: "Accessoires", price: 399, img: "" },
  { id: "p08", name: "Pull Oversize Beige", cat: "Femme", price: 299, old: 379, badge: "Promo", img: "" },
  { id: "p11", name: "Sneakers Blanches", cat: "Accessoires", price: 459, old: 599, badge: "Promo", img: "" },
  { id: "p12", name: "Manteau Long Camel", cat: "Femme", price: 699, badge: "Best-seller", img: "" },
];
const SHOP_COLORS = ["#e8b4a0", "#dbeafe", "#fde68a", "#e7e5e4", "#dcfce7", "#f5d0a9"];

export const BoutiqueDemo = () => {
  const [cart, setCart] = useState<Record<string, number>>({ p01: 1 });
  const [ordered, setOrdered] = useState<"" | "site" | "whatsapp">("");
  const lines = SHOP_ITEMS.filter((i) => cart[i.id]);
  const subtotal = lines.reduce((s, i) => s + i.price * cart[i.id], 0);
  const delivery = subtotal === 0 || subtotal >= 300 ? 0 : 20;
  const count = Object.values(cart).reduce((s, n) => s + n, 0);

  const setQty = (id: string, delta: number) => {
    setOrdered("");
    setCart((c) => {
      const next = { ...c, [id]: Math.max(0, (c[id] || 0) + delta) };
      if (!next[id]) delete next[id];
      return next;
    });
  };

  return (
    <DemoShell title="Boutique Style — shop & cash on delivery" hint="add to cart, then order">
      <div className="grid md:grid-cols-[1fr_280px] gap-5">
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
          {SHOP_ITEMS.map((item, i) => (
            <div key={item.id} className="rounded-xl border border-border overflow-hidden bg-background/60">
              <div className="relative h-24 grid place-items-center" style={{ background: SHOP_COLORS[i] }}>
                <ShoppingCart className="w-7 h-7 text-black/25" />
                {item.badge && (
                  <span className="absolute top-2 left-2 text-[10px] font-bold bg-[#b4552d] text-white px-2 py-0.5 rounded-full">
                    {item.badge}
                  </span>
                )}
              </div>
              <div className="p-3">
                <div className="text-[10px] uppercase tracking-wider text-muted-foreground">{item.cat}</div>
                <div className="text-sm font-medium leading-tight truncate">{item.name}</div>
                <div className="text-sm mt-1">
                  <strong>{item.price} DH</strong>
                  {item.old && <s className="text-muted-foreground ml-1.5 text-xs">{item.old} DH</s>}
                </div>
                <button
                  type="button"
                  onClick={() => setQty(item.id, 1)}
                  className="mt-2 w-full bg-[#2b2118] text-white dark:bg-white dark:text-black text-xs font-medium px-3 py-2 rounded-full hover:opacity-80 transition-opacity"
                >
                  Ajouter au panier{cart[item.id] ? ` (${cart[item.id]})` : ""}
                </button>
              </div>
            </div>
          ))}
        </div>
        <div className="rounded-xl border border-border p-4 h-fit bg-background/60">
          <div className="flex items-center gap-2 font-semibold text-sm mb-3">
            <ShoppingCart className="w-4 h-4" /> Panier ({count})
          </div>
          {lines.length === 0 && <p className="text-sm text-muted-foreground">Ton panier est vide.</p>}
          <div className="space-y-2.5">
            {lines.map((i) => (
              <div key={i.id} className="flex items-center gap-2 text-sm">
                <span className="flex-1 min-w-0 truncate">{i.name}</span>
                <button type="button" aria-label="Decrease" onClick={() => setQty(i.id, -1)} className="w-6 h-6 grid place-items-center rounded-md border border-border"><Minus className="w-3 h-3" /></button>
                <span className="w-5 text-center font-semibold tabular-nums">{cart[i.id]}</span>
                <button type="button" aria-label="Increase" onClick={() => setQty(i.id, 1)} className="w-6 h-6 grid place-items-center rounded-md border border-border"><Plus className="w-3 h-3" /></button>
                <span className="w-16 text-right font-medium tabular-nums">{i.price * cart[i.id]} DH</span>
              </div>
            ))}
          </div>
          {lines.length > 0 && (
            <>
              <div className="border-t border-border mt-3 pt-3 space-y-1.5 text-sm">
                <div className="flex justify-between text-muted-foreground"><span>Sous-total</span><span>{subtotal} DH</span></div>
                <div className="flex justify-between text-muted-foreground">
                  <span className="inline-flex items-center gap-1"><Truck className="w-3.5 h-3.5" /> Livraison</span>
                  <span>{delivery === 0 ? "Gratuite (dès 300 DH)" : `${delivery} DH`}</span>
                </div>
                <div className="flex justify-between font-bold"><span>Total à la livraison</span><span>{subtotal + delivery} DH</span></div>
              </div>
              <button type="button" onClick={() => setOrdered("site")} className="mt-3 w-full inline-flex justify-center items-center gap-2 bg-[#b4552d] text-white text-xs font-semibold px-4 py-2.5 rounded-full hover:opacity-85 transition-opacity">
                <Wallet className="w-4 h-4" /> Commander — paiement à la livraison
              </button>
              <button type="button" onClick={() => setOrdered("whatsapp")} className="mt-2 w-full inline-flex justify-center items-center gap-2 bg-emerald-600 text-white text-xs font-semibold px-4 py-2.5 rounded-full hover:opacity-85 transition-opacity">
                <MessageCircle className="w-4 h-4" /> Commander via WhatsApp
              </button>
              {ordered && (
                <p className="mt-3 text-xs text-emerald-600 dark:text-emerald-400 flex items-start gap-1.5">
                  <BadgeCheck className="w-4 h-4 shrink-0" />
                  {ordered === "site"
                    ? "Commande CMD-2026-0149 créée — facture générée, stock décrémenté, paiement en espèces à la réception."
                    : "Message WhatsApp pré-rempli avec ta commande — l'admin la saisit dans le même système."}
                </p>
              )}
            </>
          )}
        </div>
      </div>
    </DemoShell>
  );
};

/* --------------------------------- ARGUS SOC -------------------------------- */

type SocEvent = { id: string; title: string; source: string; sev: "Critique" | "Élevée" | "Moyenne" | "Faible"; when: string };
const SOC_EVENTS: SocEvent[] = [
  { id: "ALT-1024", title: "Phishing — pièce jointe malveillante", source: "Passerelle e-mail", sev: "Critique", when: "il y a 2 min" },
  { id: "ALT-1023", title: "Brute-force SSH sur srv-web-01", source: "Pare-feu", sev: "Élevée", when: "il y a 9 min" },
  { id: "ALT-1022", title: "PowerShell encodé détecté", source: "EDR", sev: "Élevée", when: "il y a 14 min" },
  { id: "ALT-1021", title: "Exfiltration DNS suspecte", source: "SIEM", sev: "Critique", when: "il y a 21 min" },
  { id: "ALT-1020", title: "Connexion impossible (voyage)", source: "Identité", sev: "Moyenne", when: "il y a 34 min" },
  { id: "ALT-1019", title: "Scan de ports externe", source: "Pare-feu", sev: "Faible", when: "il y a 48 min" },
  { id: "ALT-1018", title: "Élévation de privilèges locale", source: "EDR", sev: "Moyenne", when: "il y a 1 h" },
];
const SEV_CLS: Record<SocEvent["sev"], string> = {
  Critique: "bg-red-500/15 text-red-500",
  "Élevée": "bg-orange-500/15 text-orange-500",
  Moyenne: "bg-amber-500/15 text-amber-500",
  Faible: "bg-sky-500/15 text-sky-500",
};

export const ArgusDemo = () => {
  const [filter, setFilter] = useState<string>("Toutes");
  const [acked, setAcked] = useState<Set<string>>(new Set());
  const [live, setLive] = useState(312);
  useEffect(() => {
    const t = setInterval(() => setLive((n) => n + (Math.random() > 0.45 ? 1 : 0)), 4000);
    return () => clearInterval(t);
  }, []);
  const visible = SOC_EVENTS.filter((e) => filter === "Toutes" || e.sev === filter);

  return (
    <DemoShell title="ARGUS SOC — live alert feed" hint="filter by severity, acknowledge">
      <div className="grid grid-cols-3 gap-2.5 mb-4">
        <Kpi label="Alertes (14 j)" value={String(live)} sub="flux en direct simulé" />
        <Kpi label="Critiques" value="18" sub="3 sur 24 h" tone="text-red-500" />
        <Kpi label="Incidents ouverts" value="6" sub="dont 3 en priorité P1" />
      </div>
      <div className="flex flex-wrap gap-2 mb-4">
        {["Toutes", "Critique", "Élevée", "Moyenne", "Faible"].map((s) => (
          <Chip key={s} active={filter === s} onClick={() => setFilter(s)}>
            {s}
          </Chip>
        ))}
        <span className="ml-auto inline-flex items-center gap-1.5 text-xs text-emerald-500 font-semibold">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" /> EN DIRECT
        </span>
      </div>
      <div className="space-y-2">
        {visible.map((e) => {
          const done = acked.has(e.id);
          return (
            <div key={e.id} className={cn("flex flex-wrap items-center gap-3 rounded-lg border px-4 py-3", done ? "border-border opacity-55" : "border-border")}>
              <ShieldAlert className={cn("w-5 h-5 shrink-0", e.sev === "Critique" ? "text-red-500" : e.sev === "Élevée" ? "text-orange-500" : "text-amber-500")} />
              <div className="min-w-0 flex-1">
                <div className="font-medium truncate">{e.title}</div>
                <div className="text-xs text-muted-foreground">{e.id} · {e.source} · {e.when}</div>
              </div>
              <span className={cn("text-[11px] font-semibold px-2.5 py-1 rounded-full", SEV_CLS[e.sev])}>{e.sev}</span>
              <button
                type="button"
                onClick={() =>
                  setAcked((s) => {
                    const next = new Set(s);
                    if (next.has(e.id)) next.delete(e.id);
                    else next.add(e.id);
                    return next;
                  })
                }
                className={cn(
                  "text-xs font-medium px-3.5 py-1.5 rounded-full transition-colors",
                  done ? "bg-emerald-500/15 text-emerald-500" : "bg-cyan-500 text-black hover:bg-cyan-400"
                )}
              >
                {done ? "Prise en charge" : "Prendre en charge"}
              </button>
            </div>
          );
        })}
        {visible.length === 0 && <p className="text-sm text-muted-foreground py-2">Aucune alerte de cette sévérité.</p>}
      </div>
    </DemoShell>
  );
};

/* -------------------------------- PhotosMng --------------------------------- */

type DupGroup = { id: string; label: string; files: { name: string; size: string; res: string }[] };
const DUP_GROUPS: DupGroup[] = [
  {
    id: "g1",
    label: "Doublons exacts — SHA-256 identique",
    files: [
      { name: "IMG_2041.jpg", size: "4,2 Mo", res: "4032 × 3024" },
      { name: "IMG_2041 (1).jpg", size: "4,2 Mo", res: "4032 × 3024" },
      { name: "copie plage.jpg", size: "4,2 Mo", res: "4032 × 3024" },
    ],
  },
  {
    id: "g2",
    label: "Photos similaires — pHash ≤ 10",
    files: [
      { name: "DSC_8810.jpg", size: "6,8 Mo", res: "6000 × 4000" },
      { name: "DSC_8811.jpg", size: "6,5 Mo", res: "6000 × 4000" },
      { name: "DSC_8812.jpg", size: "1,1 Mo", res: "1920 × 1280" },
    ],
  },
  {
    id: "g3",
    label: "Visages — Person_1 (YuNet + SFace)",
    files: [
      { name: "famille_012.jpg", size: "3,9 Mo", res: "4032 × 3024" },
      { name: "anniversaire_04.jpg", size: "4,4 Mo", res: "4032 × 3024" },
      { name: "plage_groupe.jpg", size: "5,1 Mo", res: "4032 × 3024" },
    ],
  },
];
const PHOTO_HUES = ["#f59e0b", "#38bdf8", "#a78bfa", "#34d399", "#fb7185", "#facc15", "#60a5fa", "#4ade80", "#f472b6"];

export const PhotosMngDemo = () => {
  const [groupIdx, setGroupIdx] = useState(0);
  const [keep, setKeep] = useState<Record<string, boolean>>({ "g1-0": true, "g2-0": true, "g3-0": true, "g3-1": true, "g3-2": true });
  const [applied, setApplied] = useState(false);
  const group = DUP_GROUPS[groupIdx];
  const keptCount = Object.values(keep).filter(Boolean).length;
  const total = DUP_GROUPS.reduce((s, g) => s + g.files.length, 0);

  const toggle = (key: string) => {
    setApplied(false);
    setKeep((k) => {
      const next = { ...k, [key]: !k[key] };
      // Safety rule, same as the app: a group always keeps at least one photo.
      const gid = key.split("-")[0];
      const anyKept = DUP_GROUPS.find((g) => g.id === gid)!.files.some((_, i) => next[`${gid}-${i}`]);
      return anyKept ? next : k;
    });
  };

  return (
    <DemoShell title="PhotosMng — duplicate & face triage" hint="click a photo to keep / move">
      <div className="flex flex-wrap items-center gap-2 mb-4">
        {DUP_GROUPS.map((g, i) => (
          <Chip key={g.id} active={groupIdx === i} onClick={() => setGroupIdx(i)}>
            {g.id === "g1" ? "Doublons" : g.id === "g2" ? "Similaires" : "Visages"}
          </Chip>
        ))}
        <span className="ml-auto text-sm text-muted-foreground">
          <strong className="text-lime-600 dark:text-lime-400">{keptCount} gardées</strong> · {total - keptCount} à déplacer
        </span>
      </div>
      <p className="text-sm font-medium mb-3 flex items-center gap-2">
        <Images className="w-4 h-4 text-lime-600 dark:text-lime-400" /> {group.label}
        <span className="text-muted-foreground font-normal">— groupe {groupIdx + 1} / {DUP_GROUPS.length}</span>
      </p>
      <div className="grid grid-cols-3 gap-3">
        {group.files.map((f, i) => {
          const key = `${group.id}-${i}`;
          const kept = !!keep[key];
          return (
            <button
              key={key}
              type="button"
              onClick={() => toggle(key)}
              className={cn(
                "rounded-xl border-2 overflow-hidden text-left transition-all",
                kept ? "border-lime-500" : "border-red-500/60 opacity-60"
              )}
            >
              <div
                className="h-28 grid place-items-center"
                style={{ background: `linear-gradient(135deg, ${PHOTO_HUES[(groupIdx * 3 + i) % PHOTO_HUES.length]}33, ${PHOTO_HUES[(groupIdx * 3 + i) % PHOTO_HUES.length]}88)` }}
              >
                <Images className="w-8 h-8 text-black/30" />
              </div>
              <div className="p-2.5 bg-background/60">
                <div className="text-xs font-medium truncate">{f.name}</div>
                <div className="text-[11px] text-muted-foreground">{f.res} · {f.size}</div>
                <span className={cn("inline-block mt-1.5 text-[10px] font-bold px-2 py-0.5 rounded-full", kept ? "bg-lime-500/20 text-lime-600 dark:text-lime-400" : "bg-red-500/15 text-red-500")}>
                  {kept ? "KEEP" : "→ MOVE"}
                </span>
              </div>
            </button>
          );
        })}
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <p className="text-xs text-muted-foreground flex items-center gap-1.5">
          <Trash2 className="w-3.5 h-3.5" />
          Rien n&apos;est jamais supprimé : les non-gardées sont déplacées (_doublons/, _similaires/), les visages copiés.
        </p>
        <button
          type="button"
          onClick={() => setApplied(true)}
          className="ml-auto inline-flex items-center gap-2 bg-lime-500 text-black text-xs font-bold px-4 py-2 rounded-full hover:bg-lime-400 transition-colors"
        >
          {applied ? (
            <>
              <BadgeCheck className="w-4 h-4" /> Nettoyage confirmé — originaux intacts
            </>
          ) : (
            "Confirm cleanup"
          )}
        </button>
      </div>
    </DemoShell>
  );
};
