# Research audit

Checked 7 December 2026 against npm and the official docs linked from `docs/handoff/07_RESEARCH_REGISTER.md`.

## Versions in this repo

| Package           | Choice  | Why                                                                                                                                                                                                                                    |
| ----------------- | ------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| next              | 16.5.1  | Current stable. Static export still uses `output: "export"` and writes `out/`.                                                                                                                                                         |
| react / react-dom | 19.3.1  | Inside React Three Fiber 9's range (`>=19 <19.4`) for later.                                                                                                                                                                           |
| typescript        | 5.9.x   | `eslint-config-next@16.5.1` allows TypeScript `>=4.8.4 <6.1.0`. Do not move to TypeScript 7.                                                                                                                                           |
| tailwindcss       | 4.3.5   | Patch update from the 4.3.3 scaffold. CSS-first config.                                                                                                                                                                                |
| zod               | 4.6.7   | Schemas target Zod 4.                                                                                                                                                                                                                  |
| eslint            | 10.16.0 | Allowed by `eslint-config-next` (`>=9`). `eslint-plugin-import`, `eslint-plugin-jsx-a11y`, and `eslint-plugin-react` still declare peers only through ESLint 9, so npm prints override warnings. Lint is still the check that matters. |
| vitest            | 5.1.2   | Needs `@types/node` 22 or 24. This repo uses Node 24 types.                                                                                                                                                                            |

A Next.js security release is scheduled for 15 December 2026 on the 16.5 line. Stay on 16.5.1 until that patch is published, then upgrade to it.

## Static export

`next.config.ts` sets `output: "export"`, `trailingSlash: true`, and `images.unoptimized: true`. Cache Components and partial prefetching are left unset. The scaffold had both turned on, and the static-export guide says they are unsupported.

Cloudflare Pages can host the `out/` directory with the Next.js static HTML preset (`npx next build`, output directory `out`). A Worker is not part of this phase. Contact is withheld until a real address is approved, so there is no form handler to host.

## Content

Public copy is one module, `src/content/site.ts`. The validator refuses private projects, unpublished evidence, unverified public outcomes, duplicate ids, and secret-shaped strings. Decision links are ids (`decisionIds`), matching a single decision record rather than copied prose.

Name, role, contact, employers, dates, and case studies are empty. The only approved sentence on the page is the working promise.

## Second pass

The professional site now has separate Work, Experience, and Contact routes, all generated at build time. `robots.ts` is marked `force-static` and does not invent a sitemap URL, because no domain is approved. Structured data is a `WebSite` record only. A `Person` record waits for a verified name.

`public/_headers` is the Cloudflare Pages header file. Static export cannot set response headers itself. The file sets `nosniff`, a strict referrer policy, `X-Frame-Options: DENY`, and a locked-down permissions policy. A Content-Security-Policy is not set: Next still ships inline scripts, and a static export cannot attach a per-request nonce.

Private projects and roles are rejected by validation and also filtered before render. Decision records can carry optional constraints, options, trade-offs, consequences, evidence ids, and a retrospective. A private decision, a missing decision id, and a missing evidence id all fail validation.

## Third pass

The capability index is a real route, `/capabilities`, fed by the same district records as the homepage. The root segment has a loading state and an error state that does not print the underlying error. Cursor rules in `.cursor/rules/` cover frontend, content, simulation, universe, and security. Playwright runs the public journey against the static `out/` directory. CI also checks formatting.

## Fourth pass

`npm view next version` on 7 December 2026 still returns 16.5.1. The 15 December security release is not published, so the pin stays.

The installed static-export guide allows a dynamic route only when `generateStaticParams` is present and `dynamicParams` is not true. This Next.js build also rejects an empty parameter list under `output: "export"`. The case-study route therefore emits one placeholder path, `/projects/_placeholder`, which renders the not-found page. `robots.txt` disallows that path. A real case study replaces it.

Header focus used the same dark green as the header background, so the ring was hard to see. Keyboard focus in the header now uses the light header text color.

## Fifth pass

`npm view next version` on 7 December 2026 still returns 16.5.1. Experience and project dates must be `YYYY`, `YYYY-MM`, or `YYYY-MM-DD`. After `npm run build`, `npm run scan-export` reads HTML, text, XML, and JSON in `out/` and fails if one contains a secret-shaped string or `not-for-publication`. JavaScript chunks are not scanned: the static runtime includes a URL parser that assigns an empty `password` field. Cloudflare `_headers` now also sets same-origin opener and resource policies. A content-security policy is still omitted because the static export cannot nonce Next's inline scripts.

## Sixth pass

`npm view next version` on 7 December 2026 still returns 16.5.1. The architecture lab is a constant-rate comparison, not an M/M/n formula and not a random simulation. The same function feeds the page and the unit tests, and the page states that the inputs are synthetic.

## Seventh pass

The root `loading.tsx` boundary was removed. On the static export it rendered “Loading” in the visible HTML and left the page inside a hidden container until client JavaScript revealed it. With JavaScript disabled, the article never appeared. The error page remains, and it still does not print the underlying error.

## Eighth pass

`npm view next version` on 8 December 2026 still returns 16.5.1. `@types/node` 26 and TypeScript 7 are newer and stay uninstalled. Each lab page now has a contents list whose labels match its headings. Standalone links use a 44px target. Links that sit inside a sentence stay inline, which is the exception in WCAG 2.5.8.

## Ninth pass

On 8 December 2026 the owner approved the public name M.A.K. Ripon, the role Software Engineer, the email njrips@gmail.com, and the seven roles printed on the 4 November 2022 resume. EchoLogyx stays open because that resume prints the end as DATE. Phone, home address, date of birth, marital status, and outcome counts stay unpublished. `npm view next version` is still 16.5.1.

## Tenth pass

Checked 13 December 2026. Scroll-driven CSS animations are Baseline newly available since 27 October 2026. The capability index gains a labeled SVG district map whose links match the district cards. Motion on that map is limited to `transform` under `prefers-reduced-motion: no-preference` and `@supports` for `animation-timeline: view()`. Labels stay at full opacity by default. `npm view next version` still returns 16.5.1. The [15 December 2026 security release](https://nextjs.org/blog/upcoming-nextjs-security-release-december-2026) is not published yet, so the pin stays.

## Not upgraded

- TypeScript 7. The ESLint config peer range stops before 6.1.
- React Three Fiber 10. Its default renderer is WebGPU. Fiber 9 stays the later choice.
- vinext / OpenNext. The site is a static export.
- Next.js beyond 16.5.1 until the patched 16.5 security release ships.
