# NEXUS

Personal engineering portfolio. The professional site is the default. The 3D universe is a later, optional layer over the same content.

Identity, employers, dates, and outcomes are empty until they are verified. Do not invent them.

## Scripts

```bash
npm run dev
npm run lint
npm run typecheck
npm run test
npm run test:e2e
npm run validate-content
npm run scan-export
npm run format:check
npm run build
npm run preview
```

`npm run build` writes a static site to `out/`. `npm run test:e2e` builds nothing by itself; run `npm run build` first. `npm run preview` serves `out/` at `http://127.0.0.1:4173`. Cache Components and the default Next.js image optimizer are off, because a static export cannot use them.

Published routes: `/`, `/projects`, `/experience`, `/capabilities`, `/decisions`, `/labs`, `/labs/architecture`, `/labs/experimentation`, `/labs/automation`, `/contact`. A case-study page is added for each approved project. Until then, static export keeps one disallowed placeholder path because Next.js cannot export a dynamic route with zero pages. The universe is described on the homepage and is not a 3D scene yet.

## Preview hosting

When a deploy is approved, Cloudflare Pages can use the Next.js static HTML preset: build command `npm run build`, output directory `out`. No Worker is part of this site. Do not deploy from this repository until that approval is explicit.

## Notes

- Canonical copy for this phase lives in `src/content/site.ts` and is checked by Zod.
- The planning documents are in `docs/handoff/`. The build order is `docs/IMPLEMENTATION_PLAN.md`.
- Architecture decisions are in `docs/decisions/`.
- Version decisions from 7 December 2026 are in `docs/RESEARCH_AUDIT.md`.
