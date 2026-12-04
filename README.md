# Ishwar Soni — AI Engineer Portfolio

Live: **https://ishwarsoni.me**

An ink-and-gold portfolio inspired by dark ink-painting art: a direct hero
with no intro gate, then About, Selected Projects, Skills, Experience,
Certifications and Contact — all readable at a glance, with light
transform/opacity-only animations and ember particles in the hero.

## Featured work

- **OncoLink** — AI-assisted oncology document intelligence: LLM extraction,
  Pydantic v2 schema validation, multi-document harmonization, conflict
  detection, and evidence-grounded RAG Q&A. Educational/demo software only.
- **Datacleanr** — ML-safe data-cleaning library: target column never modified
  in `clean()`, per-step rollback, validated on 50 datasets with 0 failures.
- **Motion Processing Pipeline** — BVH → SMPL-H reconstruction from AMASS
  data: coordinate basis transforms, grounding, foot-lock stabilization.
- **TuneMyEmail** — AI-assisted email client for Web, Android and iOS
  (Expo / React Native / TypeScript): 110 Jest suites, 1,400 tests passing.
  Backend-dependent features need a configured remote backend; OTP and
  IMAP/SMTP setup flows are documented simulations in the frontend.

## Tech

Next.js 16 (App Router) + React 19 + TypeScript, Tailwind CSS 4, GSAP,
Framer Motion, Lenis. No backend — static content in `data/*.ts`.

## Run locally

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm run lint
```

## Structure

- `app/` — layout, home page, `/work/[slug]` case-study pages
- `components/wukong/` — the homepage experience (hero with ink-mountain
  SVG + ember canvas, about, projects, skills, experience,
  certifications, contact)
- `components/work/` — case-study page renderer
- `components/diagrams/` — SVG architecture diagrams for the case studies
- `components/ui/` — shared primitives
- `data/` — all site content: `site.ts`, `projects.ts`, `series.ts`,
  `experience.ts`, `capabilities.ts`, `certifications.ts`, `about.ts`,
  `education.ts`
- `public/` — portrait, résumé PDF, OG image, `robots.txt`, `sitemap.xml`

Content edits are data edits: change a project in `data/projects.ts` or
copy in `data/site.ts` / `data/about.ts` — no component changes needed
for copy updates.

## Deploy

Push to `main` on GitHub (`ishwarsoni/portfolio`); Vercel deploys
`ishwarsoni.me` from there. For outreach, share `https://ishwarsoni.me` —
the home page opens directly on the work, with no intro to skip.
