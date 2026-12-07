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
