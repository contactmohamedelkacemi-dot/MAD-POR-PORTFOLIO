# Portfolio 3D — Mohamed El Kacemi

Personalized from the open-source template **Naresh-Khatri/3d-portfolio** (MIT — credit to Naresh Khatri, see `LICENSE`).
Next.js 16 · React 19 · TypeScript · Tailwind CSS · React Three Fiber · GSAP.

## Run it

```bash
npx -y pnpm@11.20.0 install   # or: pnpm install / npm install
npx -y pnpm@11.20.0 dev       # http://localhost:3000
npx -y pnpm@11.20.0 build     # production build
npx -y pnpm@11.20.0 start     # serve the production build
```

Deploy: Netlify / Vercel both work out of the box (Next.js preset, no env vars required).

## What was personalized

- **Identity** — "Mohamed El Kacemi" everywhere; hero, title, metadata, résumé page + a generated one-page PDF (`public/Mohamed_El_Kacemi_Resume.pdf`, regenerate with `~/workspace/portfolio-build/gen_resume.py`).
- **Skills keyboard** — 24 keycaps with Mad's real stack (HTML5, CSS3, JS, TS, React, Tailwind, PHP, Laravel, Node.js, Express, Python, Vite, MySQL, PostgreSQL, MongoDB, SQLite, Git, Docker, Linux, Figma, Three.js, Vue, Next.js, GitHub). Floating label reads **"Explore skills"**. Press counts are stored per-visitor in `localStorage` (the original global socket sync was removed).
- **Experience** — Mad's own two entries (Full Stack Developer; Software Developer), texts exactly as he provided them.
- **Projects** — 4 personal projects, each with prototype screenshots and a **live interactive demo** (no database, everything runs in the browser):
  - **EduGest — School Management** (Python) — attendance board demo
  - **StockPro — Inventory Manager** — searchable live inventory demo
  - **Family Medimap** — member timelines + doctor-sharing demo
  - **StageLink** (PFE) — internship search + apply demo
  - No "Visit"/"Source" buttons anywhere — by design.
- **Contact form** — sends through **FormSubmit** AJAX to `contact.mohamedelkacemi@gmail.com` (no backend, no API key).
- **Game** — Zombie Survival converted to **100 % solo/offline**: a local simulation replaces the multiplayer server; best score + leaderboard live in `localStorage`. No server needed.
- **Removed** — the realtime chat/presence system (remote cursors, online users, chat), the Blogs section, Naresh's analytics beacon (it reported hostnames to nareshkhatri.dev), and the Resend email route.

## ⚠️ TODO before going live

1. **Social links** — in `src/data/config.ts`, `twitter`, `discord` and `github` are `"#"` placeholders: paste Mad's real X, Discord and GitHub URLs (LinkedIn + Instagram are already real).
2. **Domain** — `config.site` is the placeholder `https://mohamedelkacemi.dev`: set the real domain after buying/deploying (used for sitemap/OG tags).
3. **FormSubmit activation** — the FIRST form submission sends a confirmation email to `contact.mohamedelkacemi@gmail.com`; click the activation link in it once, then the form works for everyone.
4. **Experience dates** — both entries currently say "2026 — Present": adjust in `src/data/constants.ts` (and regenerate the résumé PDF) if needed.
5. **Stacks to confirm** — StockPro is shown as PHP/MySQL and Family Medimap as Python/SQLite: if a stack differs, fix it in `src/data/projects.tsx`.

## Structure

- `src/data/config.ts` — name, email, socials, site URL
- `src/data/constants.ts` — skills (keyboard) + experience
- `src/data/projects.tsx` — the 4 projects (text, screenshots, skills)
- `src/components/project-demos.tsx` — the 4 interactive demos
- `public/assets/projects-screenshots/<project>/` — prototype screenshots
- `public/assets/backgrounds/<project>.jpg` — project card backgrounds
