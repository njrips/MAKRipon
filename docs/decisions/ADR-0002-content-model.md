# ADR-0002: Public content model

Date: 2026-12-07
Status: Accepted

## Decision

One TypeScript module, `src/content/site.ts`, is the public copy of portfolio facts. Zod parses it at validation time. Projects point at decisions with `decisionIds`. A decision is its own record: context, the choice, the rationale, and optional constraints, options, trade-offs, consequences, evidence ids, and a retrospective. Capability, technology, and principle catalogs start empty. A project may cite them only after the catalog entry exists.

## Why

The handoff asks for one canonical source and for decisions to be records, not prose copied into every case study. Keeping the longer decision fields optional means an approved short record can ship before every narrative section exists. Empty identity, experience, and project lists stay empty. The validator rejects private records, unpublished evidence, unverified public outcomes, unknown ids, and secret-shaped strings.

## Consequences

Pages read this module. They do not embed a second copy of a name, employer, date, or metric. A future split into one file per record has to keep the same checks. MDX is not used until there is an approved article.

## What would change this

A second content source, such as a CMS, approved in a later ADR before it is wired in.
