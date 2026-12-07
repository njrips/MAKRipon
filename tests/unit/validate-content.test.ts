import { describe, expect, it } from "vitest";
import { site } from "@/content/site";
import { validateContent } from "@/lib/content/validate";
import type { SiteContent } from "@/schemas/content";

function withProject(
  content: SiteContent,
  project: SiteContent["projects"][number],
): SiteContent {
  return { ...content, projects: [...content.projects, project] };
}

const sampleProject: SiteContent["projects"][number] = {
  id: "project-sample",
  slug: "sample-system",
  title: "Sample system",
  summary: "A fixture used only by the validator test.",
  visibility: "public",
  context: "Fixture context.",
  role: "Fixture role.",
  contribution: ["Fixture contribution."],
  solution: "Fixture solution.",
  architecture: "Fixture architecture.",
  decisionIds: [],
  validation: ["Fixture check."],
  outcomes: [
    {
      description: "Fixture outcome.",
      evidenceIds: ["evidence-sample"],
      verified: true,
    },
  ],
  lessons: ["Fixture lesson."],
  capabilityIds: [],
  technologyIds: [],
  principleIds: [],
  districtIds: ["systems"],
  assetIds: [],
};

describe("validateContent", () => {
  it("accepts the published placeholder site", () => {
    expect(validateContent(site)).toEqual([]);
  });

  it("rejects an unverified public outcome", () => {
    const content = withProject(site, {
      ...sampleProject,
      outcomes: [
        {
          description: "Unverified claim.",
          evidenceIds: ["evidence-sample"],
          verified: false,
        },
      ],
    });
    content.evidence = [
      {
        id: "evidence-sample",
        type: "document",
        title: "Fixture",
        approvalStatus: "approved",
        supports: ["project-sample"],
      },
    ];

    expect(validateContent(content).join(" ")).toMatch(/unverified outcome/);
  });

  it("rejects private records in the public module", () => {
    const content = withProject(site, {
      ...sampleProject,
      id: "project-private",
      slug: "private-system",
      visibility: "private",
    });

    expect(validateContent(content).join(" ")).toMatch(/private/);
  });

  it("rejects a secret-shaped string", () => {
    const content = withProject(site, {
      ...sampleProject,
      id: "project-secret",
      slug: "secret-system",
      summary: "password=hunter2",
    });

    expect(validateContent(content).join(" ")).toMatch(
      /Blocked secret-like text/,
    );
  });

  it("rejects an unknown district", () => {
    const content = withProject(site, {
      ...sampleProject,
      id: "project-district",
      slug: "district-system",
      districtIds: ["not-a-district"],
    });

    expect(validateContent(content).join(" ")).toMatch(/unknown district/);
  });

  it("rejects private experience", () => {
    const content: SiteContent = {
      ...site,
      experience: [
        {
          id: "role-private",
          title: "Engineer",
          organization: "Unapproved",
          visibility: "private",
          start: "2020-01",
          end: null,
          summary: "Not for publication.",
          contribution: ["Unapproved contribution."],
        },
      ],
    };

    expect(validateContent(content).join(" ")).toMatch(
      /Experience role-private is private/,
    );
  });

  it("accepts a project that cites a public decision", () => {
    const content = withProject(
      {
        ...site,
        evidence: [
          {
            id: "evidence-sample",
            type: "document",
            title: "Fixture evidence",
            approvalStatus: "approved",
            supports: ["project-linked"],
          },
        ],
        decisions: [
          {
            id: "decision-static",
            title: "Ship as static HTML",
            context: "The pages are known at build time.",
            decision: "Use a static export.",
            rationale: "No request-time data is required.",
            visibility: "public" as const,
          },
        ],
      },
      {
        ...sampleProject,
        id: "project-linked",
        slug: "linked-system",
        decisionIds: ["decision-static"],
      },
    );

    expect(validateContent(content)).toEqual([]);
  });

  it("rejects a private decision and a missing decision link", () => {
    const missing = withProject(site, {
      ...sampleProject,
      id: "project-decision",
      slug: "decision-system",
      decisionIds: ["missing-decision"],
    });
    expect(validateContent(missing).join(" ")).toMatch(/missing decision/);

    const content: SiteContent = {
      ...site,
      decisions: [
        {
          id: "decision-private",
          title: "Unapproved choice",
          context: "Not for publication.",
          decision: "Keep it private.",
          rationale: "The record is not approved.",
          evidenceIds: ["missing-evidence"],
          visibility: "private",
        },
      ],
    };

    const messages = validateContent(content).join(" ");
    expect(messages).toMatch(/Decision decision-private is private/);
    expect(messages).toMatch(/missing evidence/);
  });

  it("rejects a published project without architecture", () => {
    const content = withProject(site, {
      ...sampleProject,
      id: "project-anon",
      slug: "anon-system",
      visibility: "anonymized",
      architecture: undefined,
    });

    expect(validateContent(content).join(" ")).toMatch(/needs an architecture/);
  });

  it("rejects an unknown technology", () => {
    const content = withProject(site, {
      ...sampleProject,
      id: "project-tech",
      slug: "tech-system",
      technologyIds: ["not-a-technology"],
    });

    expect(validateContent(content).join(" ")).toMatch(/unknown technology/);
  });

  it("rejects an experience date that is not a calendar date", () => {
    const content: SiteContent = {
      ...site,
      experience: [
        {
          id: "role-date",
          title: "Engineer",
          organization: "Approved",
          visibility: "public",
          start: "soon",
          end: null,
          summary: "Fixture.",
          contribution: ["Fixture contribution."],
        },
      ],
    };

    expect(validateContent(content).join(" ")).toMatch(/YYYY/);
  });

  it("rejects a role that ends before it starts", () => {
    const content: SiteContent = {
      ...site,
      experience: [
        {
          id: "role-order",
          title: "Engineer",
          organization: "Approved",
          visibility: "public",
          start: "2021-01",
          end: "2020-01",
          summary: "Fixture.",
          contribution: ["Fixture contribution."],
        },
      ],
    };

    expect(validateContent(content).join(" ")).toMatch(/ends before it starts/);
  });

  it("rejects duplicate slugs", () => {
    const content = {
      ...site,
      projects: [sampleProject, { ...sampleProject, id: "project-copy" }],
    };

    expect(validateContent(content).join(" ")).toMatch(
      /Duplicate project slug/,
    );
  });
});
