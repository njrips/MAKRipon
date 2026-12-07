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
