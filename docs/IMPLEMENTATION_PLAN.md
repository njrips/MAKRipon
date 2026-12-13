# Implementation plan

Written 7 December 2026. This is the build order. It does not invent a name, employer, date, metric, domain, or case study.

## Done in the repository

- Next.js 16.5.1 static export, TypeScript 5.9, Tailwind 4.3, Zod 4, Vitest, ESLint, Prettier.
- Public routes: home, work, experience, capabilities, decisions, contact, and a not-found page. The case-study route is wired for static export. Until a project is approved, its only built path is a disallowed placeholder that shows the not-found page. The root segment has an error page. It does not use a loading boundary, because that boundary hid the static HTML until JavaScript ran.
- Content schema and a failing-closed validator, including decision records.
- Header, footer, skip link, focus styles, reduced motion, and Cloudflare `_headers`.
- `robots.txt` with no sitemap URL.
- JSON-LD limited to a WebSite record.
- Unit tests, a Playwright journey against `out/`, and CI for lint, types, unit tests, content validation, formatting, the static build, an export scan, and that journey.
- Cursor rules in `.cursor/rules/` for the same concerns as the handoff instruction files.
- ADR-0001, ADR-0002, ADR-0003, ADR-0004, and ADR-0005.
- Three synthetic labs: architecture, experimentation, and automation. Each is a fixed worked example with unit tests. They are not measurements of a real system.
- The homepage contents list underlines the section currently in view, using the same cue as the menu, and the browser tab uses a green N drawn from the existing palette.
- A missing address lists the real routes, including Labs, at the same 44px target size as the menu. An empty career record lists the fields a published role must contain.
- Each lab page lists its headings and jumps to them. A standalone link, including the routes on the contact page, is 44px tall. A lab row and a published study title use the whole row as the hit area.
- The homepage shows the approved name, role, and email. The career record lists the seven roles from the 4 November 2022 resume. EchoLogyx has no printed end date, so the page leaves it open. Outcome counts stay off. The homepage JSON-LD adds a Person record with the same name, role, and email a reader can see.
- The work index lists the nine parts a published study must contain, from the product brief. An empty decision archive lists the record shape from the content model, and a published record renders constraints, options, trade-offs, consequences, evidence, and a retrospective when those fields exist. Each district on the capability index links to the lab, the work index, the career record, or the decision archive named in the brief.
- The capability index shows a labeled SVG district map whose links match those district actions. A short text list under the figure keeps the same facts available without the drawing. Any map motion is compositor-only, gated by reduced-motion preference and scroll-timeline support, and never starts from hidden text.

## Blocked on the owner

These stay empty or undone until you supply the fact or the approval.

| Item                 | What is needed                                                                                                                                     |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| Case studies         | Approved text, architecture, and evidence. Four is the launch bar in the handoff, not a number to invent.                                          |
| Domain and trademark | A name you are willing to publish. NEXUS is the codename.                                                                                          |
| Phase 2 district     | Which district is the first 3D slice. Systems plus an architecture lab is the default recommendation because it does not depend on a client story. |
| Production deploy    | Explicit approval. The preview path is documented below and is not a launch.                                                                       |

## Next engineering, after those facts exist

1. Add the approved records to `src/content/site.ts` and keep `npm run validate-content` green.
2. Fill case-study pages from approved project records. The route is already generated at build time.
3. Add a sitemap only after the domain is real.
4. Add a Person JSON-LD record only after the name is real.
5. Open ADR-0004 before any contact form or Worker.
6. Open a slice ADR before installing React Three Fiber, Three.js, or GSAP.

## Preview

Local preview, after a build:

```bash
npm run build
npm run preview
```

Cloudflare Pages, when a deploy is approved: build command `npm run build`, output directory `out`, Next.js static HTML preset. Do not attach a Worker for this site.
