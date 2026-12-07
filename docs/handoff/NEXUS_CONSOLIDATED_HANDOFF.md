# NEXUS — Consolidated Conversation Handoff

Version 2.1 | 2026-12-07

This is a structured synthesis, not a verbatim chat transcript.


---

# NEXUS — The Engineering Universe
## Master project brief

**Product:** Personal engineering portfolio with an optional immersive 3D universe.  
**Brand:** NEXUS — The Engineering Universe.  
**Core promise (working copy):** “I engineer complex ideas into practical digital systems.”  
**Status:** Product direction approved; implementation not yet started.

## Strategy
The public website is a professional profile first. The immersive universe is an optional exploration layer. All essential content must be available in conventional, searchable, accessible HTML. Never force visitors to explore a fictional world to discover the engineer's identity, experience, CV, projects, or contact details.

### Two modes
- **Professional mode:** fast, accessible, searchable, responsive website; default entry point.
- **Universe mode:** optional explorable 3D world visualizing capabilities, projects, engineering principles, and relationships.

The same canonical content powers both modes. No duplicated facts or separate hidden content database.

## Owner profile — conversation-supplied facts requiring final verification
The owner described 12+ years of software engineering experience, with experience across Java, .NET, Ruby on Rails, Android, PHP ecosystems (Laravel, Symfony, Zend, Magento, Yii, CodeIgniter), Python automation/ML-related work, C++, Swift/macOS, JavaScript (Express, Next.js, Vue, React), ERP, Shopify apps/themes, A/B testing, system analysis/design, interviewing, and mentoring. Confirm dates, exact roles, depth, ownership, and public suitability before publishing. Technology exposure must not be presented as equal mastery.

## Audience priorities
1. Recruiters/hiring managers: identity, seniority, experience, strongest evidence, CV, contact.
2. Engineering leaders: architecture, trade-offs, decisions, validation, reliability, technical depth.
3. Clients/collaborators: delivery ability and practical outcomes.
4. Peers/learners: principles, simulations, technical writing.

## Homepage order
1. Name, role, positioning.
2. Verified proof points.
3. Capability map.
4. Four to five substantial case studies.
5. Career timeline.
6. Engineering approach.
7. Invitation to explore NEXUS.
8. Contact.

Primary CTA: **View Engineering Work**. Secondary CTA: **Explore the Universe**. CV and Contact remain obvious.

## Six districts — approved
1. **Nexus Core:** identity, philosophy, career evolution, capability network.
2. **Systems Architecture:** backend, APIs, data, infrastructure, reliability, architecture lab.
3. **Product Engineering:** frontend, applications, UX, product delivery, product lifecycle.
4. **Commerce & Experimentation:** Shopify, e-commerce, CRO, analytics, experimentation lab.
5. **Automation & Intelligence:** Python, automation, integrations, AI-assisted systems, workflow lab.
6. **Engineering Leadership:** system design, mentoring, collaboration, technical decisions, decision archive.

Districts represent problem domains/capabilities, not programming languages.

## Launch ambition
Ambitious target: complete professional website; six meaningful districts; 4+ substantial case studies; three simulations; mobile; mouse/touch/keyboard; 2D/HTML fallback; search, deep links, SEO, accessibility, performance, and approved truthful content. Quality takes priority over shipping everything simultaneously. Professional mode can launch independently before the 3D experience.

## Non-goals
No mandatory cinematic intro, auto audio, hidden navigation, cursor gimmicks, mouse-only interaction, user accounts, multiplayer, custom CMS/database without a demonstrated need, generic chatbot at launch, WebGPU dependency, or decorative 3D assets without explanatory value.

## Truthfulness and confidentiality
Never fabricate employers, clients, dates, ownership, responsibilities, metrics, outcomes, or technical decisions. Separate individual contribution from team outcomes. Mark every project public/anonymized/private. Remove credentials, private URLs, customer data, internal dashboards, source code, and unapproved company material. Use synthetic examples and label them.


---

# Product requirements and UX

## Visitor journeys
**Recruiter:** Home → identity → experience → selected projects → CV → contact.  
**Technical reviewer:** Home → case study → architecture/decision → evidence → capabilities → simulation.  
**Explorer:** Home → optional Universe → world overview → district → project/capability → technical detail.

## Functional requirements
- Identity/role visible immediately; CV/contact accessible.
- Experience timeline, project index, case-study pages, capability map, principles, decision archive, articles.
- Search projects, capabilities, technologies, principles, articles, districts.
- Shareable deep links to projects, districts, decisions, labs.
- Optional guided ~5-minute tour; no mandatory onboarding.
- Universe world overview with central Nexus Core and six connected districts.
- Each district has a distinct silhouette/visual identity, purpose, capabilities, project links, principle/decision, and useful action.
- Projects are evidence structures, but each has one canonical content record.
- Three layers: world overview → district → technical deep dive.
- Persistent HTML panel; keyboard/touch/mouse support; exit to conventional navigation.
- Every 3D interaction has an HTML/list equivalent.

## Case study template
1. Context/problem.
2. User's actual role and contribution.
3. Constraints and alternatives.
4. Architecture and rationale.
5. Implementation.
6. Validation/testing.
7. Verified outcomes and evidence.
8. Lessons learned.
9. Related capabilities, technologies, principles, districts.

Prefer four excellent case studies over many shallow cards. Outcomes need source, context, timeframe, and approval.

## Homepage layout
Header with name/mark, nav, CV, contact; hero with role and promise; evidence strip; selected work; capability map; engineering approach (understand → explore → design → build/validate → learn); timeline; NEXUS invitation; footer/contact.

## Routes proposal
`/`, `/about`, `/experience`, `/engineering`, `/projects`, `/projects/[slug]`, `/capabilities`, `/decisions`, `/writing`, `/writing/[slug]`, `/labs`, `/labs/architecture`, `/labs/experimentation`, `/labs/automation`, `/universe`, `/universe/systems`, `/universe/product`, `/universe/commerce`, `/universe/automation`, `/universe/leadership`, `/contact`. Generate routes at build time for static hosting.

## Mobile
Professional site is primary. Universe gets simplified scene/2D map, district selector or bottom sheet, HTML panel, simplified camera controls, vertical simulation layout, large touch targets, and 2D fallback.

## Motion and visual principles
Futuristic but readable; restrained glow, strong typography and hierarchy. No forced intro, audio, scroll hijacking, hover-only controls, mouse-only camera, or continuous idle animation. Respect reduced motion and keep motion nonessential. Accessibility and content clarity outrank atmosphere.


---

# Technical architecture

## Recommended baseline
- Next.js static export, TypeScript, React.
- React Three Fiber + Three.js; Drei helpers selectively.
- Tailwind CSS + CSS variables/design tokens.
- GSAP only for complex sequences; CSS for simple transitions.
- MDX + typed JSON content; Zod validation.
- Vitest unit tests; Playwright E2E.
- Cloudflare Pages static hosting.
- Optional Cloudflare Workers for future APIs.
- R2 only if asset delivery needs justify it.
- No database/CMS at launch.

Verify current versions and compatibility before installing. Do not blindly use latest packages.

## Static-export constraints
Design as a built static site. Do not rely on Server Actions, request-dependent Route Handlers, ISR, request cookies/state, runtime server redirects/headers, or default server-side Next image optimization. Generate all project/district/article pages at build time. Use a compatible static image strategy. If future server behavior is needed, create a separate Worker/API and document it in an ADR.

Cloudflare has separate guidance for static Next.js on Pages and full-stack Next.js on Workers. The initial portfolio does not need a full-stack adapter. Re-evaluate only if actual requirements change.

## Rendering boundaries
- Professional site is HTML/React and works without WebGL.
- 3D loads only after explicit user entry.
- R3F owns scene rendering.
- React/HTML owns navigation, content, search, accessibility, and routing.
- Scene emits domain interaction events; it is not the content store or router.
- Simulation logic is independent TypeScript and imports neither React nor Three.js.

## 3D performance
Lazy-load scene/models/textures. Use on-demand rendering when idle; avoid React state updates every frame. Reuse geometries/materials and instance repeated objects. Pause when hidden/inactive; dispose GPU resources; test WebGL context loss/restoration. Use GLB/glTF. Evaluate Draco/Meshopt geometry and KTX2/Basis textures with real device benchmarks. Measure download size, decode time, decoded memory, GPU memory, draw calls, frame rate, and interaction latency separately. Compressed download size is not decoded memory; textures may consume several times their file size.

Provide High/Standard/Mobile/Lite and accessible 2D modes where practical. WebGPU is optional future work, never a launch dependency.

## Core Web Vitals target
At 75th percentile where field data exists, separately for mobile/desktop: LCP ≤2.5s, INP ≤200ms, CLS ≤0.1. Lighthouse is diagnostic, not the sole release gate.

## Proposed structure
```text
nexus/
├── AGENTS.md
├── .github/
│   ├── copilot-instructions.md
│   └── instructions/
│       ├── frontend.instructions.md
│       ├── universe.instructions.md
│       ├── simulation.instructions.md
│       ├── content.instructions.md
│       └── security.instructions.md
├── public/{fonts,images,models,icons}/
├── src/
│   ├── app/
│   ├── components/{layout,navigation,content,case-studies,simulations}/
│   ├── content/{profile,experience,projects,capabilities,decisions,principles,articles}/
│   ├── features/{universe,search,simulations}/
│   ├── lib/{content,validation,seo,utils}/
│   ├── schemas/
│   ├── styles/
│   └── types/
├── tests/{unit,e2e}/
├── scripts/
└── docs/decisions/
```
Adapt after checking the actual Next.js App Router/static-export conventions.

## Quality gates
Strict TypeScript; lint/format; unit tests; Playwright journeys; content validation in CI; successful static build; no broken links; no private data in build; keyboard/reduced-motion checks; asset and performance audit.


---

# Content model and validation

## Principle
Canonical structured content is shared by professional and Universe modes. Presentation components must not duplicate project facts.

## Entities
Person, Experience, Project, Contribution, Capability, Technology, Engineering Principle, Decision Record, District, Simulation, Article, Evidence, Relationship.

## Relationships
Person → Experience/Contribution. Project → Contribution/Evidence/Decision/Capability/Technology/Principle/District. Decision → Principle/Evidence. Capability → Principle/Project. District → Project/Simulation/Article. Simulation/Article → Principle. Technology use alone does not prove capability.

## Project fields
`id`, `slug`, `title`, `summary`, `visibility` (`public|anonymized|private`), verified period, context, role, contribution, solution, architecture, decisions, validation, outcomes (with evidence IDs and verified flag), lessons, capability IDs, technology IDs, principle IDs, district IDs, asset IDs.

## Evidence fields
ID, type (`metric|screenshot|diagram|public-link|document`), title, description, source/approval reference, approval status (`approved|anonymized|not-for-publication`), supported records, captured date if relevant. No unapproved metric in public output.

## Decision record
Context, constraints, options, decision, rationale, trade-offs, consequences, evidence, retrospective.

## Suggested TypeScript shape
```ts
type Visibility = "public" | "anonymized" | "private";
interface Project {
  id: string; slug: string; title: string; summary: string;
  visibility: Visibility;
  period?: { start?: string; end?: string };
  context: string; role: string; contribution: string[];
  solution: string; architecture?: string;
  decisions: string[]; validation: string[];
  outcomes: { description: string; evidenceIds: string[]; verified: boolean }[];
  lessons: string[]; capabilityIds: string[];
  technologyIds: string[]; principleIds: string[]; districtIds: string[];
}
interface Evidence {
  id: string;
  type: "metric" | "screenshot" | "diagram" | "public-link" | "document";
  title: string; description?: string;
  approvalStatus: "approved" | "anonymized" | "not-for-publication";
  supports: string[];
}
```
Use Zod runtime schemas and derive TS types where practical.

## Validation script
Check unique IDs/slugs; valid references; required case-study sections; no unverified public metrics; no private/not-for-publication evidence in public build; no confidential placeholders; alt text/decorative declarations; meaningful district links; unused/duplicate assets; external links where practical; duplicate canonical content. Keep private records out of the public build, not merely hidden in the UI.


---

# Simulation specifications

## Shared contract
Each lab is a deterministic, independent TypeScript module with inputs/units, run/reset, result summary, explanation, explicit assumptions, synthetic-data disclosure, reproducible seed if random, accessible text/table results, and unit tests. No React/Three imports in the simulation engine.

```ts
interface SimulationDefinition<Input, State, Result> {
  createInitialState(input: Input): State;
  run(input: Input, state: State, seed: number): Result;
  explain(result: Result): string[];
  reset(input: Input): State;
}
```

## A. Architecture & Resilience Lab
Model client → gateway → API/service → worker → queue → database, with optional cache. Inputs: traffic/sec, service availability, latency/failure injection, worker count/capacity, queue depth/policy, cache hit rate, recovery. Compare sync vs queue, cache vs no cache, one vs multiple workers. Outputs: estimated throughput/bottleneck, simplified latency indicators, queue growth/drain, error/recovery. Explain model assumptions; do not market it as production capacity planning.

## B. Experimentation & CRO Lab
Inputs: control/variant visitors and conversions or rates, traffic split, sample size, expected effect/MDE, duration, early-stopping toggle with warning. Outputs: visitors/conversions, observed rates, absolute/relative uplift, uncertainty interval, test statistic, p-value explanation, sample-size/power interpretation, insufficient-sample warning. Implement a documented two-proportion test with known test cases. Explain randomization, sample-ratio mismatch, peeking, multiple comparisons, and practical vs statistical significance. A short simulation is not proof of real business lift.

## C. Automation Workflow Lab
Node types: trigger, validation, transformation, condition, API, retry, error handler, human approval, output. Trace node order, input/output summaries, simulated duration, errors, retries, final status. Compare retry policies, dead-letter vs silent failure, approval vs automatic execution, idempotent vs non-idempotent actions.

## Shared UX
Useful without 3D; plain-language definitions; visible assumptions; no fake precision; reset/replay; mobile vertical layout; keyboard/screen-reader support.


---

# AI-assisted development governance

## Model
AI-assisted, human-approved. Cursor may research, plan, implement, test, and refactor within clear task contracts. Owner reviews architecture, security, content accuracy, and integration.

## Suggested agent roles
- Orchestrator: task breakdown, dependencies, integration.
- Frontend: professional website, responsive UI, accessibility.
- Universe: R3F scene, district geometry, interactions, asset optimization.
- Simulation: pure TypeScript logic, statistical validation, tests.
- Content: schemas, MDX/JSON, case-study rendering, validation.
- QA: tests, accessibility, performance, security, build/deep links.

## Task contract
Context; objective; in/out of scope; owned files; interfaces; acceptance criteria; test commands; risks/assumptions; handoff summary.

## Parallel work
Use isolated branches/worktrees. One task owns a defined file set. Agree shared interfaces before parallel implementation. Avoid concurrent edits to the same files. Review diffs and run tests after integration. Never silently disable tests.

## Hard prohibitions
No fabricated employers/clients/dates/metrics/outcomes/ownership. No confidential company/customer data, credentials, tokens, private URLs, or personal data. No production deployment without explicit approval. No unapproved schema/architecture change. No deleting accessibility or tests to pass a build. No external publication without owner approval.

## Review
Check task contract, static-export compatibility, keyboard/reduced-motion, content relationships, error states, meaningful tests, bundle/performance impact, evidence for claims, and rollback path. Material architecture decisions require ADRs.


---

# Roadmap and acceptance

Effort points are relative planning estimates, not calendar commitments.

| Phase | Scope | Points |
|---|---|---:|
| 0 | Foundation, content inventory, brand/domain check, schemas, repo, CI, AI rules | 8 |
| 1 | Professional site, 4 case studies, experience, capabilities, CV/contact, SEO | 14 |
| 2 | Vertical slice: Nexus Core, six blockouts, one finished district, case study, one lab, 2D fallback | 15 |
| 3 | Full universe, six districts, map, panels, relationships, tour, search, deep links, mobile | 22 |
| 4 | Three simulations, comparisons, deterministic logic/tests | 15 |
| 5 | Accessibility, performance, SEO, contact, security, confidentiality, launch | 12 |
| 6 | Decision archive, more case studies, grounded AI guide, graph, articles | 8 |

## Phase 0
Confirm NEXUS name/domain/handles/trademark risk; verify identity/CV; inventory case studies and classify public/anonymized/private; schemas/tokens; repo/AI instructions; CI, lint, typecheck, tests, preview; ADRs for stack/content/rendering/hosting.

## Phase 1
Build the professional site first. It must be independently launchable without 3D.

## Phase 2 — most important milestone
Build one complete vertical slice: Nexus Core, six district blockouts, one finished district, one approved project case study, one working simulation, HTML panel, 2D fallback, mobile/keyboard/reduced-motion/WebGL failure testing. Use results to revise asset budgets.

## Phase 3–5
Complete six districts; add relationships/search/deep links/guided tour/mobile; complete three labs; audit WCAG 2.2 AA; validate Core Web Vitals and GPU/asset metrics; SEO, sitemap, structured data, contact security, confidentiality scan, midrange mobile testing, owner-approved launch.

## Phase 6
Expand approved case studies and decision records, publish articles, consider content-grounded AI guide only after the content base is reliable.

## Release checklist
- [ ] Identity/role prominent; CV/contact work.
- [ ] 4+ approved substantial case studies; verified experience.
- [ ] Six meaningful districts and canonical content links.
- [ ] Three simulations work outside 3D and are tested.
- [ ] Mouse/touch/keyboard navigation and 2D fallback.
- [ ] WCAG 2.2 AA review; visible focus; skip link; semantic landmarks; reduced motion; no traps/hover-only controls/color-only status.
- [ ] No private content/secrets in build.
- [ ] Core Web Vitals targets at 75th percentile where data exists: LCP ≤2.5s, INP ≤200ms, CLS ≤0.1.
- [ ] Midrange mobile tested; deep links and static deployment verified.
- [ ] Release based on real visitor journeys, accessibility, performance, privacy, and truthful content—not checklist alone.


---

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


---

# Paste into Cursor Agent — NEXUS Phase 0

You are the technical lead and implementation agent for NEXUS — The Engineering Universe. Read `AGENTS.md` and all handoff documents before coding.

## First task: research and plan; do not build the full product yet
1. Inspect the repository and report its state.
2. Research current official docs for Next.js static export, Cloudflare Pages, R3F/Three.js, WCAG 2.2, Core Web Vitals, and current Cursor project instructions.
3. Verify version compatibility and deployment constraints as of today. Record URLs, access date, versions, and relevant limitations.
4. Identify conflicts between this handoff and current docs. Do not silently change the product direction.
5. Create:
   - `docs/RESEARCH_AUDIT.md`
   - `docs/IMPLEMENTATION_PLAN.md`
   - `docs/decisions/ADR-0001-static-first-architecture.md`
   - `docs/decisions/ADR-0002-content-model.md`
   - `docs/decisions/ADR-0003-3d-rendering-boundary.md`
   - proposed folder structure
   - prioritized issue backlog with dependencies and acceptance criteria
6. Ask questions only when missing facts block a decision. Otherwise state assumptions and use safe defaults.
7. Never invent professional history, employers, clients, metrics, responsibilities, outcomes, or project ownership. Use TODO placeholders for owner verification.
8. Never include private company/client material or secrets.

## After audit, propose a minimal Phase 0 implementation
- Next.js + TypeScript with static export configured.
- Strict TypeScript, lint, formatting, and test setup.
- Zod content schemas.
- Content validation script.
- Design-token foundation.
- Accessible professional homepage shell.
- CI build validation and preview instructions.

Do not start the full 3D universe until the professional site and content model are stable.

## Required response
Summarize repository state, research findings, conflicts, recommendation, open questions, implementation plan, and first small task. Do not generate large amounts of code before the plan is reviewed.

## Engineering rules
Static-first; no database/server runtime without documented need. R3F owns scene rendering; HTML owns content/navigation. Simulations are independent deterministic TypeScript. Every core feature has accessible HTML behavior. Lazy-load 3D only after explicit entry. Test architecture assumptions. Document material decisions as ADRs. No production deployment without explicit approval.
