import { describe, expect, it } from "vitest";
import { site } from "@/content/site";
import {
  automationExamples,
  runAutomation,
} from "@/features/simulations/automation/trace";
import {
  compareProportions,
  proportionDesign,
} from "@/features/simulations/experimentation/proportions";
import {
  buildCatalog,
  defaultCatalogFilter,
  filterCatalog,
  namesTerm,
  parseCatalogFilter,
  serializeCatalogFilter,
} from "@/lib/content/catalog-index";
import { studyBrief } from "@/lib/content/study-brief";
import {
  architectureSpec,
  automationSpec,
  experimentSpec,
  initialValues,
  labErrors,
  numericValue,
  parseLab,
  planningSpec,
  serializeLab,
} from "@/lib/labs/state";

describe("shared laboratory state", () => {
  it("round-trips a scenario and preserves unrelated parameters", () => {
    const values = {
      ...initialValues(architectureSpec),
      workers: "3",
      cache: "0.5",
      mode: "sync",
    };
    const query = serializeLab(
      "?planning.baseline=0.2",
      "architecture",
      architectureSpec,
      values,
    );
    expect(new URLSearchParams(query).get("planning.baseline")).toBe("0.2");
    expect(parseLab(query, "architecture", architectureSpec)).toEqual({
      values,
      invalidLink: false,
    });
    expect(
      serializeLab(
        query,
        "architecture",
        architectureSpec,
        initialValues(architectureSpec),
      ),
    ).toBe("planning.baseline=0.2");
  });

  it("keeps an empty input empty instead of treating it as zero", () => {
    const values = { ...initialValues(architectureSpec), arrivals: "" };
    const query = serializeLab("", "architecture", architectureSpec, values);
    const parsed = parseLab(query, "architecture", architectureSpec);
    expect(parsed.values.arrivals).toBe("");
    expect(labErrors(architectureSpec, parsed.values)).toHaveProperty(
      "arrivals",
    );
    expect(numericValue(" ")).toBeNaN();
    expect(numericValue("0x10")).toBeNaN();
  });

  it("rejects duplicate, oversized, and invalid linked choices", () => {
    const parsed = parseLab(
      `?architecture.workers=2&architecture.workers=3&architecture.mode=unknown&architecture.cache=${"1".repeat(41)}`,
      "architecture",
      architectureSpec,
    );
    expect(parsed.invalidLink).toBe(true);
    expect(parsed.values).toEqual(initialValues(architectureSpec));
    expect(
      parseLab("?automation.valid=yes", "automation", automationSpec)
        .invalidLink,
    ).toBe(true);
  });

  it("enforces numeric bounds and whole numbers", () => {
    for (const workers of ["0", "1.5", "1001", "-1", "Infinity"]) {
      expect(
        labErrors(architectureSpec, {
          ...initialValues(architectureSpec),
          workers,
        }),
      ).toHaveProperty("workers");
    }
    expect(
      labErrors(automationSpec, {
        ...initialValues(automationSpec),
        retries: "1000000",
      }),
    ).toHaveProperty("retries");
    expect(
      runAutomation({ ...automationExamples[1].input, maxRetries: 1000000 }),
    ).toMatchObject({ ok: false });
  });

  it("starts the interactive experiment at a completed planned size", () => {
    const v = initialValues(experimentSpec);
    const result = compareProportions(
      {
        controlVisitors: numericValue(v.controlVisitors),
        controlConversions: numericValue(v.controlConversions),
        variantVisitors: numericValue(v.variantVisitors),
        variantConversions: numericValue(v.variantConversions),
        peeked: v.peeked,
      },
      proportionDesign,
      1,
    );
    expect(result).toMatchObject({ ok: true, decision: "inside-planned-size" });
    expect(labErrors(planningSpec, initialValues(planningSpec))).toEqual({});
  });
});

describe("connected catalog", () => {
  it("matches whole technology names", () => {
    expect(namesTerm("programmed it in C.", "C")).toBe(true);
    expect(namesTerm("CodeIgniter and CSS", "C")).toBe(false);
    expect(namesTerm("C++ and C#", "C")).toBe(false);
    expect(namesTerm("Node.js", "Node.js")).toBe(true);
    expect(namesTerm("NodeXjs", "Node.js")).toBe(false);
  });

  it("links technologies to published roles and distinguishes wider role stacks", () => {
    const catalog = buildCatalog(site);
    const node = catalog.find((item) => item.id === "node-js");
    expect(node?.roles.map((role) => role.href)).toEqual([
      "/experience/#jcl-group",
      "/experience/#soltechbd",
    ]);
    expect(node?.studies[0]?.note).toBe("Recorded for the wider role");
    expect(
      catalog.find((item) => item.id === "shopify")?.studies[0]?.note,
    ).toBeNull();
  });

  it("excludes private studies and roles", () => {
    const content = structuredClone(site);
    content.projects = content.projects.map((project) => ({
      ...project,
      visibility: "private",
    }));
    content.experience = content.experience.map((role) => ({
      ...role,
      visibility: "private",
    }));
    for (const item of buildCatalog(content)) {
      expect(item.studies).toEqual([]);
      expect(item.roles).toEqual([]);
    }
    expect(studyBrief(content.projects[0], content)).toBeNull();
  });

  it("combines filters and restores them from the URL", () => {
    const filter = {
      ...defaultCatalogFilter,
      q: "laravel",
      kind: "technologies" as const,
      sort: "name" as const,
    };
    const query = serializeCatalogFilter("?other=1", filter);
    expect(new URLSearchParams(query).get("other")).toBe("1");
    const parsed = parseCatalogFilter(
      query,
      site.districts.map((d) => d.id),
    );
    expect(parsed).toEqual(filter);
    expect(filterCatalog(buildCatalog(site), parsed).map((i) => i.id)).toEqual([
      "laravel",
    ]);
    expect(
      parseCatalogFilter(
        "?catalogType=bad&catalogDistrict=bad&catalog=a&catalog=b",
        ["core"],
      ),
    ).toEqual(defaultCatalogFilter);
    expect(
      filterCatalog(buildCatalog(site), {
        ...defaultCatalogFilter,
        q: "zzzz-no-match",
      }),
    ).toEqual([]);
  });

  it("exports published case study content without private decisions", () => {
    const content = structuredClone(site);
    const project = content.projects[0];
    content.decisions.push({
      id: "private-decision",
      title: "Private decision title",
      context: "Private context",
      decision: "Private decision",
      rationale: "Private rationale",
      visibility: "private",
    });
    project.decisionIds.push("private-decision");
    const brief = studyBrief(project, content);
    expect(brief).toContain(project.title);
    expect(brief).toContain(project.contribution[0]);
    expect(brief).not.toContain("Private decision");
  });
});
