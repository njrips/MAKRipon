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
