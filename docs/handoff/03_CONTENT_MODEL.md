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
