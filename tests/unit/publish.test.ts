import { describe, expect, it } from "vitest";
import { publishedExperience, publishedProjects } from "@/lib/content/publish";
import type { Experience, Project } from "@/schemas/content";

const project = {
  id: "project-sample",
  slug: "sample-system",
  title: "Sample system",
  summary: "Fixture.",
  visibility: "public",
  context: "Fixture.",
  role: "Fixture.",
  contribution: ["Fixture."],
  solution: "Fixture.",
  decisionIds: [],
  validation: [],
  outcomes: [],
  lessons: ["Fixture."],
  capabilityIds: [],
  technologyIds: [],
  principleIds: [],
  districtIds: [],
  assetIds: [],
} satisfies Project;

describe("published records", () => {
  it("hides private projects and keeps anonymized ones", () => {
    const visible = publishedProjects([
      project,
      { ...project, id: "hidden", slug: "hidden", visibility: "private" },
      { ...project, id: "anon", slug: "anon", visibility: "anonymized" },
    ]);

    expect(visible.map((item) => item.id)).toEqual(["project-sample", "anon"]);
  });

  it("hides private experience", () => {
    const role = {
      id: "role-public",
      title: "Engineer",
      organization: "Approved",
      visibility: "public",
      start: "2020-01",
      end: null,
      summary: "Fixture.",
      contribution: ["Fixture."],
    } satisfies Experience;

    const visible = publishedExperience([
      role,
      { ...role, id: "role-private", visibility: "private" },
    ]);

    expect(visible.map((item) => item.id)).toEqual(["role-public"]);
  });
});
