import SlideShow from "@/components/slide-show";
import { TypographyH3, TypographyP } from "@/components/ui/typography";
import { ReactNode } from "react";
import {
  ArgusDemo,
  BoutiqueDemo,
  PhotosMngDemo,
  SchoolDemo,
  StageLinkDemo,
  StockDemo,
} from "@/components/project-demos";

const BASE_PATH = "/assets/projects-screenshots";

// Renders a brand SVG from /public as a monochrome glyph that inherits the
// surrounding text color (the skill dock styles every icon via currentColor).
const MaskIcon = ({ src, title }: { src: string; title?: string }) => (
  <span
    role="img"
    aria-label={title}
    className="block bg-current"
    style={{
      width: "1em",
      height: "1em",
      WebkitMaskImage: `url(${src})`,
      maskImage: `url(${src})`,
      WebkitMaskRepeat: "no-repeat",
      maskRepeat: "no-repeat",
      WebkitMaskPosition: "center",
      maskPosition: "center",
      WebkitMaskSize: "contain",
      maskSize: "contain",
    }}
  />
);

export type Skill = {
  title: string;
  bg: string;
  fg: string;
  icon: ReactNode;
};
// Brand chips sourced from mono SVGs in /public/assets/logos, rendered via
// MaskIcon so each one inherits the dock's currentColor.
const brand = (title: string, file: string): Skill => ({
  title,
  bg: "black",
  fg: "white",
  icon: <MaskIcon src={`/assets/logos/${file}`} title={title} />,
});
const textMark = (title: string, mark: ReactNode): Skill => ({
  title,
  bg: "black",
  fg: "white",
  icon: <span className="font-bold text-[0.62em] tracking-tight">{mark}</span>,
});
const PROJECT_SKILLS = {
  react: brand("React.js", "react-mono.svg"),
  js: brand("JavaScript", "javascript-mono.svg"),
  ts: brand("TypeScript", "typescript-mono.svg"),
  python: brand("Python", "python-mono.svg"),
  php: brand("PHP", "php-mono.svg"),
  laravel: brand("Laravel", "laravel-mono.svg"),
  mysql: brand("MySQL", "mysql-mono.svg"),
  sqlite: brand("SQLite", "sqlite-mono.svg"),
  sqlalchemy: textMark("SQLAlchemy", "SQLA"),
  opencv: textMark("OpenCV", "CV"),
  django: textMark("Django", "Dj"),
};

const Features = ({ items }: { items: string[] }) => (
  <>
    <TypographyH3 className="mt-10 mb-4">Key features</TypographyH3>
    <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-2.5">
      {items.map((item) => (
        <li key={item} className="flex gap-2.5 text-[15px] leading-relaxed text-muted-foreground">
          <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
          {item}
        </li>
      ))}
    </ul>
  </>
);

const DemoIntro = ({ children }: { children: ReactNode }) => (
  <>
    <TypographyH3 className="mt-10 mb-3">Try it — interactive demo</TypographyH3>
    <TypographyP className="mb-5">{children}</TypographyP>
  </>
);

export type Project = {
  id: string;
  category: string;
  title: string;
  src: string;
  screenshots: string[];
  skills: { frontend: Skill[]; backend: Skill[] };
  content: React.ReactNode | any;
  github?: string;
  live: string;
};
const projects: Project[] = [
  {
    id: "school",
    category: "Web App · Django",
    title: "School Admin — Gestion Étudiants",
    src: `${BASE_PATH}/school/cover.png`,
    screenshots: ["cover.png", "etudiants.png", "emploi.png"],
    skills: {
      frontend: [PROJECT_SKILLS.js],
      backend: [PROJECT_SKILLS.django, PROJECT_SKILLS.python, PROJECT_SKILLS.sqlite],
    },
    live: "",
    content: (
      <>
        <TypographyP>
          A complete school administration platform built with Django: students,
          teachers, classes and groups managed from one clean dashboard, with weekly
          schedules, attendance tracking, reports — and built-in communication
          (chat and inbox) so the administration, teachers and students stay in
          the same place. Light interface, navy sidebar, everything one click away.
        </TypographyP>
        <SlideShow
          images={[
            `${BASE_PATH}/school/cover.png`,
            `${BASE_PATH}/school/etudiants.png`,
            `${BASE_PATH}/school/emploi.png`,
          ]}
        />
        <Features
          items={[
            "Students, teachers, classes and groups management (full CRUD)",
            "Weekly schedule per class and group",
            "Attendance tracking: present / absent / late, with daily rate",
            "Reports: admin reports and teacher reports",
            "Built-in communication: chat and inbox",
            "Django backend with SQLite — fast to deploy for a single school",
          ]}
        />
        <DemoIntro>
          The dashboard in miniature: KPI cards, today&apos;s attendance for 3ème B —
          tap a student&apos;s status to cycle it, watch the attendance rate update,
          then save the session.
        </DemoIntro>
        <SchoolDemo />
      </>
    ),
  },
  {
    id: "stock",
    category: "Web App · PHP / MySQL",
    title: "StockPro — Inventory Manager",
    src: `${BASE_PATH}/stock/cover.png`,
    screenshots: ["cover.png", "inventaire.png", "mouvements.png"],
    skills: {
      frontend: [PROJECT_SKILLS.js],
      backend: [PROJECT_SKILLS.php, PROJECT_SKILLS.mysql],
    },
    live: "",
    content: (
      <>
        <TypographyP>
          A professional inventory dashboard for small shops that still track stock
          in notebooks and spreadsheets. Products, quantities, entries and exits are
          managed from one clean SaaS-style interface: KPI cards, a live stock table
          with status pills, low-stock alerts before anything runs out — and a
          dashboard that always knows what the stock is worth.
        </TypographyP>
        <SlideShow
          images={[
            `${BASE_PATH}/stock/cover.png`,
            `${BASE_PATH}/stock/inventaire.png`,
            `${BASE_PATH}/stock/mouvements.png`,
          ]}
        />
        <Features
          items={[
            "Pro dashboard: stock value, product count, alerts and movements at a glance",
            "Product catalogue with SKU, prices and per-product alert thresholds",
            "Stock movements log: entries, exits and physical-inventory adjustments",
            "Automatic alerts — low stock and out-of-stock are flagged instantly",
            "Live valuation: total stock value recalculated on every movement",
            "Secure PHP PDO backend with prepared statements",
          ]}
        />
        <DemoIntro>
          The dashboard, live: search a product, adjust its quantity with + / − and
          watch its status, the alerts and the total stock value react — then switch
          to the movements history.
        </DemoIntro>
        <StockDemo />
      </>
    ),
  },
  {
    id: "stagelink",
    category: "Complete App · PFE Project",
    title: "StageLink",
    src: `${BASE_PATH}/stagelink/cover.png`,
    screenshots: ["cover.png", "offres.png", "candidatures.png"],
    skills: {
      frontend: [PROJECT_SKILLS.react, PROJECT_SKILLS.js],
      backend: [PROJECT_SKILLS.laravel, PROJECT_SKILLS.php, PROJECT_SKILLS.mysql],
    },
    live: "",
    content: (
      <>
        <TypographyP>
          StageLink is my end-of-studies project (PFE): a complete application that
          connects students with internships and micro-missions. Students discover
          offers with transparent conditions, apply in under a minute with a verified
          profile, and follow every application on a clear status timeline.
          Companies publish guided offers and sort candidates without HR complexity,
          while one Admin + Verification dashboard handles student verification
          (OpenCV pre-check, human decision) and moderation.
        </TypographyP>
        <TypographyP>
          Stages and micro-missions live in separate sections, the phone experience
          is optimized on its own (tab bar, compact centered content), and the whole
          product is designed end-to-end — 15 screens, light blue theme and a dark
          black version, flat colors, no gradients. Planned stack from the cahier
          des charges: React + Vite frontend, Laravel API, MySQL.
        </TypographyP>
        <SlideShow
          images={[
            `${BASE_PATH}/stagelink/cover.png`,
            `${BASE_PATH}/stagelink/offres.png`,
            `${BASE_PATH}/stagelink/candidatures.png`,
          ]}
        />
        <Features
          items={[
            "Complete app: public discovery, student space, company space, one Admin + Verification dashboard",
            "Stages and micro-missions in separate sections, conditions visible before applying",
            "Verified student badge: OpenCV pre-check (indicative) + human decision, document never public",
            "Application tracking timeline: sent, viewed, shortlisted, interview, decision",
            "Guided offer creation for companies (3 steps + public preview)",
            "Phone UX optimized separately: tab bar, compact centered content, creation actions at the top",
            "Light mode keeps the blue; dark version replaces blue with dark black — flat, no gradients",
          ]}
        />
        <DemoIntro>
          The app in miniature, all three sides: browse Stages or Micro-missions and
          apply, follow your applications on the timeline, then switch to the
          Admin + Verification queue and decide.
        </DemoIntro>
        <StageLinkDemo />
      </>
    ),
  },
  {
    id: "boutique",
    category: "E-commerce Template · PHP / MySQL",
    title: "Boutique — Online Shop with Cash on Delivery",
    src: `${BASE_PATH}/boutique/cover.png`,
    screenshots: ["cover.png", "collection.png", "admin.png"],
    skills: {
      frontend: [PROJECT_SKILLS.js],
      backend: [PROJECT_SKILLS.php, PROJECT_SKILLS.mysql],
    },
    live: "",
    content: (
      <>
        <TypographyP>
          A complete online shop template for clothing boutiques: storefront,
          catalogue with filters, cart, and one single order form — the customer
          orders on the site with cash on delivery, or via WhatsApp with a
          pre-filled message. Behind it, a pro admin dashboard runs the whole
          business: sales chart, orders by status and source, stock alerts,
          categories, site images and themes — no code needed for the shop owner.
        </TypographyP>
        <SlideShow
          images={[
            `${BASE_PATH}/boutique/cover.png`,
            `${BASE_PATH}/boutique/collection.png`,
            `${BASE_PATH}/boutique/admin.png`,
          ]}
        />
        <Features
          items={[
            "Guest checkout with cash on delivery + WhatsApp order button (pre-filled message)",
            "Automatic out-of-stock: at 0 units the product can no longer be ordered",
            "Pro admin: revenue chart (14 days), top products, low-stock alerts",
            "Orders by status and source (Site / WhatsApp), manual WhatsApp order entry",
            "Invoice page with PDF download; cancelling an order restores stock",
            "5 shop themes + 3 fonts, chosen from the admin; 100% offline assets, no CDN",
            "Hardened: bcrypt login, CSRF, rate limits, anti-duplicate orders, PDO prepared statements",
          ]}
        />
        <DemoIntro>
          Shop like a customer: add pieces to the cart, watch the delivery fee
          disappear from 300 DH, then order — cash on delivery or via WhatsApp.
        </DemoIntro>
        <BoutiqueDemo />
      </>
    ),
  },
  {
    id: "argus",
    category: "Cybersecurity · SOC Platform UI",
    title: "ARGUS SOC — Security Operations Console",
    src: `${BASE_PATH}/argus/cover.png`,
    screenshots: ["cover.png", "alertes.png", "incidents.png"],
    skills: {
      frontend: [PROJECT_SKILLS.js],
      backend: [PROJECT_SKILLS.php],
    },
    live: "",
    content: (
      <>
        <TypographyP>
          A complete visual prototype of an enterprise Security Operations Center:
          dashboard, alerts, incidents, cases, investigations, assets,
          vulnerabilities, tasks, reports, integrations, IAM, tenants and settings —
          20 routes in a vanilla-JS single-page app, zero framework, zero CDN,
          100% offline. All data is simulated but coherently linked (alerts point
          to incidents, assets and analysts), with a live event feed and white +
          night themes, flat colors, no gradients.
        </TypographyP>
        <SlideShow
          images={[
            `${BASE_PATH}/argus/cover.png`,
            `${BASE_PATH}/argus/alertes.png`,
            `${BASE_PATH}/argus/incidents.png`,
          ]}
        />
        <Features
          items={[
            "20 routes: dashboard, alerts, incidents, cases, investigations, assets, vulnerabilities…",
            "SOC KPIs: alerts, criticals, open incidents, MTTD / MTTR, 14-day trend, severity donut",
            "Alert detail with IoCs, MITRE metadata, timeline and investigation notes",
            "Global search across alerts, incidents, cases, assets and CVEs",
            "Simulated live feed with real-time clock; timestamps re-based to opening time",
            "White + night themes, zero gradients; small PHP JSON API stub included",
          ]}
        />
        <DemoIntro>
          The alert feed in miniature: filter by severity and take charge of an
          alert — the counter ticks like the real console&apos;s live feed.
        </DemoIntro>
        <ArgusDemo />
      </>
    ),
  },
  {
    id: "photosmng",
    category: "Local-first App · Python / OpenCV",
    title: "PhotosMng — Local Photo Manager",
    src: `${BASE_PATH}/photosmng/cover.png`,
    screenshots: ["cover.png", "review.png", "selecteurs.png"],
    skills: {
      frontend: [PROJECT_SKILLS.js],
      backend: [PROJECT_SKILLS.python, PROJECT_SKILLS.opencv],
    },
    live: "",
    content: (
      <>
        <TypographyP>
          A 100% local photo manager with three goals: clean exact duplicates
          (SHA-256), triage near-duplicates intelligently (perceptual hash), and
          group faces into one folder per person (YuNet detection + SFace
          embeddings via OpenCV). One safety rule everywhere: it never deletes —
          duplicates are moved, faces are copied, borderline cases go to a
          &quot;to verify&quot; folder, and originals stay untouched until you
          confirm the final cleanup.
        </TypographyP>
        <SlideShow
          images={[
            `${BASE_PATH}/photosmng/cover.png`,
            `${BASE_PATH}/photosmng/review.png`,
            `${BASE_PATH}/photosmng/selecteurs.png`,
          ]}
        />
        <Features
          items={[
            "Exact duplicates by SHA-256; near-duplicates by 64-bit pHash (Hamming ≤ 10)",
            "Face grouping: YuNet + SFace 128-d embeddings, conservative clustering with cannot-link rules",
            "Swipe review queue (← delete queue, → keep) + group-by-group reviewer, multi-keeper",
            "Name people and merge groups by name; unnamed groups become Person_1…Person_n",
            "Never deletes: moves to _doublons/ and _similaires/, copies to _personnes/",
            "Python backend + browser UI, IndexedDB state, CLI mode — nothing leaves the machine",
          ]}
        />
        <DemoIntro>
          Triage like the app: click photos to keep or move them across duplicate,
          similar and face groups — a group always keeps at least one photo.
        </DemoIntro>
        <PhotosMngDemo />
      </>
    ),
  },
];

export default projects;
