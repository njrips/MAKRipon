import { z } from "zod";

const isoDateSchema = z
  .string()
  .regex(/^\d{4}(?:-\d{2}(?:-\d{2})?)?$/, "Use YYYY, YYYY-MM, or YYYY-MM-DD");

export const visibilitySchema = z.enum(["public", "anonymized", "private"]);

export const approvalStatusSchema = z.enum([
  "approved",
  "anonymized",
  "not-for-publication",
]);

export const evidenceSchema = z.object({
  id: z.string().min(1),
  type: z.enum(["metric", "screenshot", "diagram", "public-link", "document"]),
  title: z.string().min(1),
  description: z.string().optional(),
  capturedAt: isoDateSchema.optional(),
  approvalStatus: approvalStatusSchema,
  supports: z.array(z.string().min(1)),
});

export const outcomeSchema = z.object({
  description: z.string().min(1),
  evidenceIds: z.array(z.string().min(1)),
  verified: z.boolean(),
});

export const projectSchema = z.object({
  id: z.string().min(1),
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  title: z.string().min(1),
  summary: z.string().min(1),
  visibility: visibilitySchema,
  period: z
    .object({
      start: isoDateSchema.optional(),
      end: isoDateSchema.optional(),
    })
    .optional(),
  context: z.string().min(1),
  role: z.string().min(1),
  contribution: z.array(z.string().min(1)).min(1),
  solution: z.string().min(1),
  architecture: z.string().min(1).optional(),
  constraints: z.array(z.string().trim().min(1)).optional(),
  alternatives: z.array(z.string().trim().min(1)).optional(),
  decisionIds: z.array(z.string().min(1)),
  validation: z.array(z.string().min(1)),
  outcomes: z.array(outcomeSchema),
  lessons: z.array(z.string().min(1)),
  capabilityIds: z.array(z.string().min(1)),
  technologyIds: z.array(z.string().min(1)),
  principleIds: z.array(z.string().min(1)),
  districtIds: z.array(z.string().min(1)),
  assetIds: z.array(z.string().min(1)),
});

export const profileSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1).nullable(),
  role: z.string().min(1).nullable(),
  promise: z.string().min(1),
  promiseStatus: z.enum(["working-copy", "approved"]),
  contact: z.string().min(1).nullable(),
});

export const districtSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  summary: z.string().min(1),
});

export const catalogEntrySchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  summary: z.string().min(1),
});

export const experienceSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  organization: z.string().min(1),
  visibility: visibilitySchema,
  start: isoDateSchema,
  end: isoDateSchema.nullable(),
  summary: z.string().min(1),
  contribution: z.array(z.string().min(1)).min(1),
});

export const decisionSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  context: z.string().min(1),
  constraints: z.array(z.string().min(1)).optional(),
  options: z.array(z.string().min(1)).optional(),
  decision: z.string().min(1),
  rationale: z.string().min(1),
  tradeoffs: z.array(z.string().min(1)).optional(),
  consequences: z.array(z.string().min(1)).optional(),
  evidenceIds: z.array(z.string().min(1)).optional(),
  retrospective: z.string().min(1).optional(),
  visibility: visibilitySchema,
});

export const contentSchema = z.object({
  profile: profileSchema,
  projects: z.array(projectSchema),
  evidence: z.array(evidenceSchema),
  experience: z.array(experienceSchema),
  decisions: z.array(decisionSchema),
  districts: z.array(districtSchema).min(1),
  capabilities: z.array(catalogEntrySchema),
  technologies: z.array(catalogEntrySchema),
  principles: z.array(catalogEntrySchema),
});

export type SiteContent = z.infer<typeof contentSchema>;
export type Project = z.infer<typeof projectSchema>;
export type Evidence = z.infer<typeof evidenceSchema>;
export type Experience = z.infer<typeof experienceSchema>;
export type Decision = z.infer<typeof decisionSchema>;
export type District = z.infer<typeof districtSchema>;
export type CatalogEntry = z.infer<typeof catalogEntrySchema>;
