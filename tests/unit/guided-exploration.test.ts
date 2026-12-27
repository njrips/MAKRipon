import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { site } from "@/content/site";
import {
  capacitySensitivity,
  minimumWorkers,
  runCapacity,
  type CapacityInput,
} from "@/features/simulations/architecture/capacity";
import {
  buildPortfolioGraph,
  defaultExploration,
  filterStudies,
  parseExploration,
  serializeExploration,
} from "@/lib/content/portfolio-graph";
import {
  filterRecovery,
  projectCollection,
  projectTimeline,
} from "@/lib/content/project-timeline";
import {
  labCsv,
  maxLabReportBytes,
  parseLabReport,
  recordLabChange,
} from "@/lib/labs/report";
import {
  architectureSpec,
  automationSpec,
  experimentSpec,
  initialValues,
  planningSpec,
  serializeLab,
} from "@/lib/labs/state";
import { buildGuides, currentGuide, guideHref } from "@/lib/navigation/guides";
import { partialSearch } from "@/lib/search/catalog";

describe("guided tours", () => {
  const guides = buildGuides(site);

  it("links every stop to an existing page and restores its position", () => {
    expect(guides).toHaveLength(4);
    for (const guide of guides) {
      expect(guide.stops.length).toBeGreaterThan(1);
      guide.stops.forEach((stop, index) => {
        const url = new URL(guideHref(guide, index), "https://makripon.com");
        const route = url.pathname.startsWith("/projects/")
          ? "src/app/projects/[slug]/page.tsx"
          : url.pathname.startsWith("/capabilities/")
            ? "src/app/capabilities/[district]/page.tsx"
            : `src/app${url.pathname}page.tsx`;
        expect(existsSync(route), stop.href).toBe(true);
        expect(currentGuide(guides, url.pathname, url.search)?.stop).toEqual(
          stop,
        );
      });
    }
  });

  it("ignores invalid, duplicate, and mismatched tour parameters", () => {
    for (const search of [
      "",
      "?guide=unknown.1",
      "?guide=recruiter.0",
      "?guide=recruiter.99",
      "?guide=recruiter.1&guide=recruiter.1",
      "?guide=https://example.com",
    ]) {
      expect(currentGuide(guides, "/about/", search)).toBeNull();
    }
    expect(currentGuide(guides, "/contact/", "?guide=recruiter.1")).toBeNull();
  });

  it("omits private case studies", () => {
    const content = {
      ...site,
      projects: site.projects.map((project) => ({
        ...project,
        visibility: "private" as const,
      })),
    };
    const stops = buildGuides(content).flatMap((guide) => guide.stops);
    expect(stops.some((stop) => stop.href.startsWith("/projects/"))).toBe(
      false,
    );
  });
});

describe("lab report import and history", () => {
  it("restores inputs for every lab and preserves the tour", () => {
    const labs = [
      ["Architecture", architectureSpec],
      ["Automation", automationSpec],
      ["Experiment", experimentSpec],
      ["Planning", planningSpec],
    ] as const;
    for (const [title, spec] of labs) {
      const inputs = initialValues(spec);
      const result = parseLabReport(
        JSON.stringify({
          synthetic: true,
          lab: title,
          inputs,
          result: { ignored: true },
        }),
        title,
        spec,
      );
      expect(result).toEqual({ ok: true, values: inputs });
    }
    const values = { ...initialValues(architectureSpec), workers: "3" };
    expect(
      serializeLab(
        "?guide=technical.5",
        "architecture",
        architectureSpec,
        values,
      ),
    ).toContain("guide=technical.5");
  });

  it("rejects malformed, oversized, mismatched, and invalid reports", () => {
    const valid = {
      synthetic: true,
      lab: "Architecture",
      inputs: initialValues(architectureSpec),
    };
    const invalid = [
      "not json",
      "null",
      "[]",
      " ".repeat(maxLabReportBytes + 1),
      JSON.stringify({ ...valid, synthetic: false }),
      JSON.stringify({ ...valid, lab: "Automation" }),
      JSON.stringify({ ...valid, inputs: {} }),
      JSON.stringify({
        ...valid,
        inputs: { ...valid.inputs, extra: "1" },
      }),
      JSON.stringify({
        ...valid,
        inputs: { ...valid.inputs, workers: "0" },
      }),
      JSON.stringify({
        ...valid,
        inputs: { ...valid.inputs, workers: 2 },
      }),
      JSON.stringify({
        ...valid,
        inputs: { ...valid.inputs, mode: "unknown" },
      }),
    ];
    for (const text of invalid) {
      expect(parseLabReport(text, "Architecture", architectureSpec).ok).toBe(
        false,
      );
    }
  });

  it("limits history and clears redo after a new change", () => {
    const initial = initialValues(planningSpec);
    let history = { past: [] as (typeof initial)[], future: [initial] };
    for (let i = 0; i < 60; i += 1) {
      history = recordLabChange(history, {
        ...initial,
        baseline: String(i / 100),
      });
    }
    expect(history.past).toHaveLength(50);
    expect(history.past[0].baseline).toBe("0.1");
    expect(history.future).toEqual([]);
  });

  it("labels CSV as synthetic and protects spreadsheet cells", () => {
    const csv = labCsv(
      "Planning",
      planningSpec,
      { baseline: "0.1", difference: "-0.02" },
      { ok: true, perArm: 10, reason: '=HYPERLINK("x")' },
    );
    expect(csv).toContain("Synthetic educational model");
    expect(csv).toContain('"-0.02"');
    expect(csv).toContain(`"'=HYPERLINK(""x"")"`);
  });
});

describe("capacity sensitivity", () => {
  const base: CapacityInput = {
    arrivalsPerSecond: 10,
    servicePerWorkerPerSecond: 4,
    workers: 1,
    cacheHitRate: 0,
    mode: "queue",
  };

  it("finds the smallest stable worker count", () => {
    expect(minimumWorkers(base)).toBe(3);
    for (const item of capacitySensitivity(base)) {
      expect(item.workers).not.toBeNull();
      const workers = item.workers!;
      const result = runCapacity({ ...item.scenario, workers });
      expect(result.ok && result.stable).toBe(true);
      if (workers > 1) {
        const fewer = runCapacity({ ...item.scenario, workers: workers - 1 });
        expect(fewer.ok && fewer.stable).toBe(false);
      }
    }
  });

  it("handles zero demand, zero service, and invalid input", () => {
    expect(minimumWorkers({ ...base, arrivalsPerSecond: 0 })).toBe(1);
    expect(
      minimumWorkers({ ...base, servicePerWorkerPerSecond: 0 }),
    ).toBeNull();
    expect(minimumWorkers({ ...base, workers: 0 })).toBeNull();
    expect(capacitySensitivity({ ...base, workers: 0 })).toEqual([]);
  });
});

describe("project timeline and collection", () => {
  const graph = buildPortfolioGraph(site);

  it("groups every study and supports a shareable timeline", () => {
    const groups = projectTimeline(graph.studies);
    expect(groups.flatMap((group) => group.studies)).toHaveLength(
      graph.studies.length,
    );
    expect(groups[0].start).toBe("2021-08");
    expect(projectTimeline(graph.studies, "oldest")[0].start).toBe("2012-07");
    const state = parseExploration(
      "?layout=timeline&filter=systems",
      graph,
      "index",
    );
    expect(state.layout).toBe("timeline");
    expect(serializeExploration(state, graph, "", "index")).toContain(
      "layout=timeline",
    );
    expect(parseExploration("?layout=bad", graph, "index").layout).toBe("list");
  });

  it("exports only the selected studies", () => {
    const selected = graph.studies.filter(
      (study) => study.slug === "apparel-erp",
    );
    const text = projectCollection(selected);
    expect(text).toContain("Apparel ERP");
    expect(text).toContain("https://makripon.com/projects/apparel-erp/");
    expect(text).not.toContain("Sazoo shoe store");
  });

  it("suggests removing one filter to recover results", () => {
    const state = {
      ...defaultExploration(graph, "index"),
      filter: "commerce",
      q: "Apparel",
    };
    expect(filterStudies(graph, state)).toHaveLength(0);
    const recovery = filterRecovery(graph, state);
    expect(recovery.length).toBe(2);
    for (const option of recovery) {
      expect(filterStudies(graph, { ...state, ...option.patch }).length).toBe(
        option.count,
      );
    }
  });

  it("offers partial search matches for multiple words", () => {
    expect(
      partialSearch("Apparel nonexistentword").some(
        (entry) => entry.label === "Apparel ERP",
      ),
    ).toBe(true);
    expect(partialSearch("Apparel")).toEqual([]);
  });
});
