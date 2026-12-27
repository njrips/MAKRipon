import { describe, expect, it } from "vitest";
import { site } from "@/content/site";
import {
  adjacentStudies,
  catalogForStudies,
  projectStaticParams,
  publishedDecisions,
  publishedExperience,
  publishedProjects,
  studiesForDistrict,
  studiesForOrganization,
} from "@/lib/content/publish";
import type { Decision, Experience, Project } from "@/schemas/content";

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

  it("hides private decisions and builds only public project paths", () => {
    const decision = {
      id: "decision-public",
      title: "Choose static export",
      context: "Fixture.",
      decision: "Export HTML.",
      rationale: "The pages are known.",
      visibility: "public",
    } satisfies Decision;

    expect(
      publishedDecisions([
        decision,
        { ...decision, id: "decision-private", visibility: "private" },
      ]).map((item) => item.id),
    ).toEqual(["decision-public"]);

    expect(
      projectStaticParams([
        project,
        {
          ...project,
          id: "hidden",
          slug: "hidden-system",
          visibility: "private",
        },
      ]),
    ).toEqual([{ slug: "sample-system" }]);
    expect(projectStaticParams([])).toEqual([{ slug: "_placeholder" }]);
  });

  it("walks published studies and keeps private ones out of the sequence", () => {
    const first = { ...project, id: "first", slug: "first" };
    const hidden = {
      ...project,
      id: "hidden",
      slug: "hidden",
      visibility: "private" as const,
    };
    const third = { ...project, id: "third", slug: "third" };
    const sequence = adjacentStudies([first, hidden, third], "hidden");
    expect(sequence.previous).toBeUndefined();
    expect(sequence.next).toBeUndefined();
    expect(adjacentStudies([first, hidden, third], "third").previous?.id).toBe(
      "first",
    );
  });

  it("collects catalog entries named by the studies in a district", () => {
    const studies = studiesForDistrict(site.projects, "systems");
    expect(
      catalogForStudies(studies, site.capabilities, "capabilityIds").map(
        (item) => item.id,
      ),
    ).toEqual(["apparel-erp", "hr-access", "doctor-registration"]);
    expect(
      catalogForStudies(studies, site.technologies, "technologyIds").some(
        (item) => item.id === "laravel",
      ),
    ).toBe(true);
    expect(catalogForStudies(studies, site.principles, "principleIds")).toEqual(
      [],
    );
  });

  it("groups the published JCL studies under that organization", () => {
    expect(
      studiesForOrganization(site.projects, "JCL Group").map(
        (item) => item.slug,
      ),
    ).toEqual(["apparel-erp", "hr-access"]);
  });

  it("keeps SplitBase client stores and commercial figures out of the record", () => {
    const text = JSON.stringify(site);
    expect(text).toContain("SplitBase clients");
    expect(text).not.toMatch(
      /Merman|Prime Sports|Welcome Kit|Priceify|splitter\.echologyx/,
    );
    expect(text).not.toMatch(/\$\d/);
  });
});
