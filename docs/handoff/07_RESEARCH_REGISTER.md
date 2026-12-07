# Research register and implementation audit

Verify current docs and version compatibility at implementation time. Prefer official sources; record access date, versions, constraints, and decisions in `docs/RESEARCH_AUDIT.md`.

## Official documentation starting points
- Next.js static exports: https://nextjs.org/docs/app/guides/static-exports
- Next.js `generateStaticParams`: https://nextjs.org/docs/app/api-reference/functions/generate-static-params
- Cloudflare Pages: https://developers.cloudflare.com/pages/
- Cloudflare Next.js on Workers: https://developers.cloudflare.com/workers/framework-guides/web-apps/nextjs/
- OpenNext Cloudflare: https://opennext.js.org/cloudflare
- Cloudflare Pages limits: https://developers.cloudflare.com/pages/platform/limits/
- R3F performance: https://r3f.docs.pmnd.rs/advanced/scaling-performance
- R3F pitfalls: https://r3f.docs.pmnd.rs/advanced/pitfalls
- Three.js GLTFLoader: https://threejs.org/docs/#examples/en/loaders/GLTFLoader
- Three.js KTX2Loader: https://threejs.org/docs/#examples/en/loaders/KTX2Loader
- Three.js cleanup: https://threejs.org/manual/#en/cleanup
- WCAG 2.2: https://www.w3.org/TR/WCAG22/
- Web Vitals: https://web.dev/articles/vitals
- Google SEO starter guide: https://developers.google.com/search/docs/fundamentals/seo-starter-guide
- Google ProfilePage structured data: https://developers.google.com/search/docs/appearance/structured-data/profile-page
- GitHub repository instructions: https://docs.github.com/en/copilot/how-tos/configure-custom-instructions/add-repository-instructions
- Cursor docs: https://docs.cursor.com/

## Research questions
1. Which current Next.js version and static export setup satisfy route/content needs?
2. Exact Cloudflare Pages build/output settings and current limits?
3. Compatible static image pipeline?
4. Is a Worker/API actually needed at launch?
5. Current R3F/Three compatibility and best asset compression choices?
6. GPU memory and decoded asset budgets for target midrange mobile?
7. How to test context loss/restoration and dispose resources?
8. Which WCAG 2.2 AA criteria apply to 3D controls, panels, and forms?
9. What accessible non-visual district navigation will be used?
10. How does current Cursor discover `AGENTS.md` and project rules?
11. How should parallel agent work be isolated and reviewed?
12. Check NEXUS brand/domain/handles/trademark risk.

For every material technical choice: state the question; inspect official docs; compare options; explain maintenance, cost, portability, compatibility; recommend one; note what evidence would change the choice; add ADR. Do not use stale tutorial snippets without checking installed versions.
