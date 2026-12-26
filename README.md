# MAD / Press

Contact delivery uses the server-only `BREVO_API_KEY` environment variable in production.

A new editorial portfolio for Mohamed El Kacemi. Built with Next.js App Router, React, TypeScript, and Tailwind CSS. The site is statically rendered and uses no 3D or animation library.

## Run

```bash
npm install
npm run dev
```

Open http://localhost:3000. For a production check:

```bash
npm run build
npm run start
```

## Structure

```text
src/app/                 Route, SEO metadata, global styles
src/components/          Reusable UI, motion behavior, contact form
src/sections/            Page chapters
src/data/site.ts          All editable personal and project content
public/projects/          Project screenshots from the current portfolio
public/Mohamed_El_Kacemi_Resume.pdf
public/og.svg             Open Graph artwork
```

## Where to change

- Name, role, location, email, social links, and domain: `src/data/site.ts`.
- Projects, descriptions, images, stack, and verified live/source URLs: `src/data/site.ts`. Replace each `REPLACE_ME` entry. Place new screenshots in `public/projects/`.
- Skills and current learning focus: `src/data/site.ts`.
- Education: edit the Digital Development entry and add its missing dates in `src/data/site.ts`.
- Photo: `site.photo` is an optional `REPLACE_ME` field. This design uses a typographic portrait instead of a photo; add an image to `public/` and render it in `src/sections/content.tsx` if desired.
- Colors and typography: CSS variables and type rules in `src/app/globals.css` and `src/app/signal.css`.
- CV: replace `public/Mohamed_El_Kacemi_Resume.pdf`, keeping that filename. The link comes from `site.resume`.

The form uses FormSubmit AJAX with site.email as its recipient. Check that inbox for an activation request on first use. The honeypot, minimum fill time and cooldown are client-side guards.

The scroll-driven background waveform is in `src/components/signal.tsx`. Skills and tool logos are paired in `src/sections/stack.tsx`. Each project has three named screens. Keep the views array in the same order as the cover and two screenshots.

The homepage uses V3. The MAD wordmark edition is available at /v1. Open /v2 for the alternate poster design and expandable projects. Both versions share src/data/site.ts.

## V3 — Press

Open / or /v3 for the illustrated edition. The matching 404 page is in src/app/not-found.tsx. Type Mad or Mohamed in the browser console for a surprise. Edit its layout in src/app/v3/page.tsx, vintage CRT in arch-print.tsx and colors and scroll choreography in press.css. All editions share src/data/site.ts. Motion follows the system reduced motion preference. Browsers without scroll timelines display the static layout.

V3 and V3.2 share src/app/v3/press.tsx and terminal.tsx. Open /v3.2 for the pocket console. A and the directional controls cycle through project covers. B restores the simulated terminal.
