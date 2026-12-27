# M.A.K. Ripon

Personal engineering portfolio for M.A.K. Ripon. NEXUS is the internal project codename. The professional site is the default. The 3D universe is an optional layer over the same six districts.

Published identity, employers, dates, and study text come from the approved career record. Outcome counts, client stores, and decision records stay off until they are verified. Do not invent them.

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

Published routes: `/`, `/about`, `/projects`, `/collection`, `/experience`, `/capabilities`, `/capabilities/[district]`, `/insights`, `/search`, `/guide`, `/decisions`, `/labs`, `/labs/architecture`, `/labs/experimentation`, `/labs/automation`, `/cv`, `/contact`, `/universe`. A case-study page is added for each approved project. `/universe` is an optional 3D scene. The homepage does not load that renderer. The site also works without WebGL.

Theme: System is the default. The header uses one sun-or-moon button; the icon morphs, hover or focus shows the action, and Escape dismisses that tooltip. A click switches to the opposite of the current appearance and plays a sunrise or sunset unless motion is reduced or paused. If that opposite matches the system, the stored choice is cleared and the page follows System again. An explicit Light or Dark choice is stored in `localStorage` and stays in sync across tabs. Print hides the theme control. Search filters published pages, studies, roles, districts, capabilities, technology exposure, principles, the evidence ledger, and the engineering approach.

`/guide/` offers four guided tours for different visitors and a directory of published pages. The project index includes a timeline grouped by recorded periods and a text download of the displayed studies.

The synthetic labs save scenarios in shareable URLs, download JSON and CSV reports, import validated JSON reports, compare scenarios, and support undo and redo during a visit. The capabilities catalog links entries to published studies and career records. `/universe/?view=2d` opens the 2D map without loading the 3D scene.

`/collection/` lets visitors choose and order published case studies, then share, print, or download the reading list. The selection is stored only in the URL. `/insights/#study-matrix` shows the districts, technologies, tools, and capabilities recorded for each study. Search supports `type:`, `title:`, exclusions with `-`, and uppercase `OR`.

The synthetic labs also show temporary traffic bursts and recovery, confidence intervals, experiment duration estimates, and capped retry delays.

The CV page offers concise, full, and district-focused versions generated from the published content. After changing that content, run `npm run write-cv` to regenerate the PDF files. `npm run validate-content` fails when a generated PDF is out of date.

After replacing `public/portraits/hero.png` or the desk, city, or world JPEG images, regenerate their responsive WebP copies with `node scripts/write-portrait-assets.mjs`.

## Preview hosting

When a deploy is approved, Cloudflare Pages can use the Next.js static HTML preset: build command `npm run build`, output directory `out`. No Worker is part of this site. Do not deploy from this repository until that approval is explicit.

## Notes

- Canonical copy for this phase lives in `src/content/site.ts` and is checked by Zod.
- Planning notes, architecture decisions, and research audits live in `docs/` on this machine. That folder is not part of the repository.
