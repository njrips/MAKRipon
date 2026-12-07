<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# NEXUS agent instructions

Read `docs/handoff/` before substantial work.

- Professional mode is default; Universe is optional. The site must work without WebGL.
- Preserve six districts and one canonical content source.
- Never fabricate identity, dates, employers, clients, responsibilities, ownership, metrics, outcomes, or technical decisions. Use TODOs for owner verification.
- Enforce public/anonymized/private visibility. Never expose secrets, private URLs, customer data, or unapproved company material.
- Label synthetic simulation data.
- Prefer static-first. Do not add server features that break export without an ADR and owner approval.
- R3F owns the scene; HTML owns content and navigation. Simulation logic is independent TypeScript.
- Lazy-load 3D after explicit entry. Support keyboard, touch, reduced motion, a 2D fallback, and WebGL failure.
- Use strict TypeScript, runtime schemas, tests, and content validation.
- Do not weaken tests or accessibility to pass a build.
- Use small reviewable tasks with file ownership, acceptance criteria, and validation commands.
- Use isolated branches or worktrees for parallel tasks. Do not overlap file ownership.
- Run relevant tests, typecheck, lint, and build before handoff.
- Document material architecture decisions in ADRs.
- Never deploy or publish without explicit owner approval.
