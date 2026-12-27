import { describe, expect, it } from "vitest";
import { site } from "@/content/site";
import {
  buildPortfolioGraph,
  defaultExploration,
  featuredSlugs,
  filterStudies,
  homeMapHref,
  parseExploration,
  relatedStudies,
  serializeExploration,
  toggleComparison,
} from "@/lib/content/portfolio-graph";
import { contentSchema, type SiteContent } from "@/schemas/content";

const graph = buildPortfolioGraph(site);

describe("portfolio graph", () => {
  it("keeps the featured order and all six districts", () => {
    expect(graph.featured).toEqual([...featuredSlugs]);
    expect(graph.districts.map((item) => item.id)).toEqual(
      site.districts.map((item) => item.id),
    );
    expect(graph.districts).toHaveLength(6);
    for (const district of graph.districts) {
      expect(district.href).toBe(`/capabilities/${district.id}/`);
      expect(district.universeHref).toBe(`/universe/#${district.id}`);
      for (const slug of district.studies) {
        const study = graph.studies.find((item) => item.slug === slug);
        expect(study?.districts.map((item) => item.id)).toContain(district.id);
      }
    }
  });

  it("separates tools named in a study from the wider role's technologies", () => {
    const apparel = graph.studies.find((item) => item.slug === "apparel-erp");
    expect(apparel?.tools).toEqual([]);
    expect(apparel?.technologies.length).toBeGreaterThan(0);
    expect(apparel?.capabilities.map((item) => item.id)).toEqual([
      "apparel-erp",
    ]);
    expect(
      graph.districts.find((item) => item.id === "automation")?.note,
    ).toContain("Lab only");
  });

  it("excludes private projects, decisions, and unverified outcomes", () => {
    const content: SiteContent = structuredClone(site);
    const hidden = content.projects[0]!;
    hidden.visibility = "private";
    hidden.title = "PRIVATE-PROJECT-MARKER";
    content.decisions.push({
      id: "private-decision",
      title: "PRIVATE-DECISION-MARKER",
      context: "Private fixture",
      decision: "Private fixture",
      rationale: "Private fixture",
      visibility: "private",
    });
    const visible = content.projects[1]!;
    visible.decisionIds = ["private-decision"];
    visible.outcomes = [
      {
        description: "UNVERIFIED-OUTCOME-MARKER",
        evidenceIds: [],
        verified: false,
      },
    ];
    const result = buildPortfolioGraph(content);
    const serialized = JSON.stringify(result);
    expect(serialized).not.toContain("PRIVATE-PROJECT-MARKER");
    expect(serialized).not.toContain("PRIVATE-DECISION-MARKER");
    expect(serialized).not.toContain("UNVERIFIED-OUTCOME-MARKER");
    expect(result.studies.some((item) => item.id === hidden.id)).toBe(false);
    expect(
      parseExploration(`?study=${hidden.slug}&compare=${hidden.slug}`, result)
        .compare,
    ).toEqual([]);
  });

  it("filters by district, technology, and every search term", () => {
    const base = defaultExploration(graph);
    expect(filterStudies(graph, base).map((item) => item.slug)).toEqual([
      ...featuredSlugs,
    ]);
    const commerce = parseExploration("?filter=commerce", graph);
    expect(commerce.work).toBe("all");
    expect(
      filterStudies(graph, commerce)
        .map((item) => item.slug)
        .sort(),
    ).toEqual(["splitbase-client-experiments", "wubbleyou-experiments"]);
    const combined = parseExploration(
      "?filter=systems&tool=zend&q=doctor%20registration",
      graph,
    );
    expect(filterStudies(graph, combined).map((item) => item.slug)).toEqual([
      "doctor-registration",
    ]);
    expect(
      filterStudies(graph, parseExploration("?filter=automation", graph)),
    ).toEqual([]);
    expect(
      filterStudies(graph, parseExploration("?q=no-such-study", graph)),
    ).toEqual([]);
  });

  it("sorts by recorded start and title without changing the source", () => {
    const before = graph.studies.map((item) => item.slug);
    const oldest = filterStudies(
      graph,
      parseExploration("?work=all&sort=oldest", graph),
    );
    expect(oldest[0]?.slug).toBe("doctor-registration");
    const newest = filterStudies(
      graph,
      parseExploration("?work=all&sort=newest", graph),
    );
    expect(newest[0]?.start).toBe("2021-08");
    const titled = filterStudies(
      graph,
      parseExploration("?work=all&sort=title", graph),
    ).map((item) => item.title);
    expect(titled).toEqual(
      [...titled].sort((a, b) => a.localeCompare(b, "en")),
    );
    expect(graph.studies.map((item) => item.slug)).toEqual(before);
  });

  it("round-trips valid URL state and preserves unrelated parameters", () => {
    const state = parseExploration(
      "?work=all&filter=systems&district=product&study=doctor-registration&layer=capabilities&map=list&compare=apparel-erp,hr-access&sort=title",
      graph,
    );
    const serialized = serializeExploration(state, graph, "?ref=shared");
    expect(new URLSearchParams(serialized).get("ref")).toBe("shared");
    expect(parseExploration(serialized, graph)).toEqual(state);
    expect(serializeExploration(defaultExploration(graph), graph)).toBe("");
    expect(homeMapHref("commerce", "wubbleyou-experiments")).toBe(
      "/?district=commerce&study=wubbleyou-experiments#universe-map",
    );
  });

  it("falls back independently for invalid, duplicate, or oversized parameters", () => {
    const state = parseExploration(
      `?district=missing&filter=commerce&filter=systems&layer=bad&map=3d&tool=unknown&sort=bad&q=${"x".repeat(121)}&compare=apparel-erp,missing,apparel-erp,hr-access,sazoo,doctor-registration`,
      graph,
    );
    expect(state.district).toBe(graph.districts[0]?.id);
    expect(state.filter).toBe("all");
    expect(state.layer).toBe("studies");
    expect(state.map).toBe("map");
    expect(state.tool).toBe("all");
    expect(state.sort).toBe("published");
    expect(state.q).toBe("");
    expect(state.compare).toEqual(["apparel-erp", "hr-access", "sazoo"]);

    const mismatch = parseExploration(
      "?district=commerce&study=apparel-erp",
      graph,
    );
    expect(mismatch.study).toBe("");
    expect(parseExploration("?study=doctor-registration", graph).district).toBe(
      "systems",
    );
    expect(parseExploration("?work=featured", graph, "index").work).toBe("all");
  });

  it("limits comparison to three studies and allows removal", () => {
    let selected: string[] = [];
    for (const slug of ["a", "b", "c", "d"]) {
      selected = toggleComparison(selected, slug);
    }
    expect(selected).toEqual(["a", "b", "c"]);
    expect(toggleComparison(selected, "b")).toEqual(["a", "c"]);
  });

  it("explains related studies and excludes the current study", () => {
    const related = relatedStudies(graph, "apparel-erp");
    expect(related.length).toBeGreaterThan(0);
    expect(related.some((item) => item.study.slug === "apparel-erp")).toBe(
      false,
    );
    for (const item of related) expect(item.reasons.length).toBeGreaterThan(0);
    expect(relatedStudies(graph, "missing")).toEqual([]);
  });

  it("accepts optional owner-approved constraints and alternatives", () => {
    expect(contentSchema.safeParse(site).success).toBe(true);
    const content = structuredClone(site);
    content.projects[0]!.constraints = ["Fixture constraint"];
    content.projects[0]!.alternatives = ["Fixture alternative"];
    expect(contentSchema.safeParse(content).success).toBe(true);
    content.projects[0]!.constraints = ["   "];
    expect(contentSchema.safeParse(content).success).toBe(false);
  });
});
