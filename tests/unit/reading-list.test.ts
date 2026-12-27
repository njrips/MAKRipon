import { describe, expect, it } from "vitest";
import { site } from "@/content/site";
import { buildPortfolioGraph } from "@/lib/content/portfolio-graph";
import {
  encodeReadingList,
  matrixKinds,
  moveReadingItem,
  parseReadingList,
  readingListHref,
  readingListMarkdown,
  readingStudyHref,
  studyMatrix,
} from "@/lib/content/reading-list";
import {
  filterCatalog,
  highlightParts,
  searchCatalog,
} from "@/lib/search/catalog";
import {
  experimentInterval,
  planningDuration,
  retrySchedule,
  simulateBurst,
} from "@/features/simulations/extensions";
import { automationExamples } from "@/features/simulations/automation/trace";
import {
  compareProportions,
  proportionDesign,
} from "@/features/simulations/experimentation/proportions";

const graph = buildPortfolioGraph(site);
const parse = (search: string) => parseReadingList(search, graph);

describe("reading lists", () => {
  it("starts with featured studies and preserves an explicitly empty list", () => {
    expect(parse("").slugs).toEqual(graph.featured);
    expect(parse("?studies=_empty")).toEqual({ slugs: [], invalid: false });
    expect(parseReadingList("", graph, "collection").slugs).toEqual([]);
  });

  it("round trips an ordered selection", () => {
    const slugs = ["sazoo", "apparel-erp"];
    const href = readingListHref(slugs);
    expect(parse(href.slice(href.indexOf("?")))).toEqual({
      slugs,
      invalid: false,
    });
    const study = graph.studies.find((item) => item.slug === "sazoo")!;
    const next = readingStudyHref(study, slugs);
    expect(
      parseReadingList(next.slice(next.indexOf("?")), graph, "collection")
        .slugs,
    ).toEqual(slugs);
    expect(encodeReadingList(["sazoo", "sazoo"])).toBe("sazoo");
  });

  it("rejects malformed, repeated, oversized, and unpublished selections", () => {
    expect(parse("?studies=sazoo,private-study")).toEqual({
      slugs: ["sazoo"],
      invalid: true,
    });
    for (const search of [
      "?studies=",
      "?studies=sazoo&studies=apparel-erp",
      "?studies=<script>",
      `?studies=${"a".repeat(2001)}`,
    ]) {
      expect(parse(search)).toEqual({ slugs: [], invalid: true });
    }
    expect(parse("?studies=sazoo,sazoo").slugs).toEqual(["sazoo"]);
  });

  it("moves items within bounds without changing the original", () => {
    const original = ["a", "b", "c"];
    expect(moveReadingItem(original, "b", -1)).toEqual(["b", "a", "c"]);
    expect(moveReadingItem(original, "a", -1)).toEqual(original);
    expect(moveReadingItem(original, "c", 1)).toEqual(original);
    expect(original).toEqual(["a", "b", "c"]);
  });

  it("exports published content and escapes Markdown", () => {
    const study = graph.studies[0]!;
    const text = readingListMarkdown([
      { ...study, title: "[Example](javascript:alert(1)) <script>" },
    ]);
    expect(text).toContain("\\[Example\\]");
    expect(text).toContain("&lt;script&gt;");
    expect(text).toContain(`https://makripon.com${study.href}`);
    expect(text).not.toContain("<script>");
  });

  it("builds matrix rows only from published studies", () => {
    const published = new Set(graph.studies.map((study) => study.slug));
    for (const kind of matrixKinds) {
      const rows = studyMatrix(graph, kind);
      expect(rows.length).toBeGreaterThan(0);
      for (const row of rows) {
        expect(row.cells.length).toBeGreaterThan(0);
        expect(row.cells.every((slug) => published.has(slug))).toBe(true);
      }
      expect(studyMatrix({ studies: [] }, kind)).toEqual([]);
    }
  });
});

describe("advanced search", () => {
  it("limits results by category and title", () => {
    const labs = filterCatalog("type:labs");
    expect(labs.length).toBeGreaterThan(0);
    expect(labs.every((entry) => entry.group === "Labs")).toBe(true);
    const titles = filterCatalog('title:"apparel erp"');
    expect(titles.length).toBeGreaterThan(0);
    expect(
      titles.every((entry) =>
        entry.label.toLowerCase().includes("apparel erp"),
      ),
    ).toBe(true);
    expect(filterCatalog("type:unknown")).toEqual([]);
  });

  it("supports alternatives and exclusions", () => {
    const either = filterCatalog("Laravel OR Zend");
    expect(either.some((entry) => entry.label === "Laravel")).toBe(true);
    expect(either.some((entry) => entry.label === "Zend")).toBe(true);
    expect(new Set(either).size).toBe(either.length);

    const excluded = filterCatalog('type:work -"apparel erp"');
    expect(excluded.length).toBeGreaterThan(0);
    expect(
      excluded.some((entry) => entry.href === "/projects/apparel-erp/"),
    ).toBe(false);
    expect(filterCatalog("-shopify").some((e) => e.label === "Shopify")).toBe(
      false,
    );
  });

  it("keeps quoted operators literal and highlights only included terms", () => {
    const catalog = searchCatalog();
    expect(filterCatalog('"type:labs"', catalog)).toEqual([]);
    const parts = highlightParts("Laravel and Zend", "Laravel -Zend");
    expect(parts.filter((part) => part.match).map((part) => part.text)).toEqual(
      ["Laravel"],
    );
  });
});

describe("additional synthetic lab views", () => {
  const input = {
    arrivalsPerSecond: 10,
    servicePerWorkerPerSecond: 12,
    workers: 1,
    cacheHitRate: 0,
    mode: "queue" as const,
  };

  it("accumulates a burst and drains the queue afterwards", () => {
    const result = simulateBurst(input, 2, 10)!;
    expect(result.synthetic).toBe(true);
    expect(result.peak).toBe(80);
    expect(result.recovery).toBe(40);
    expect(result.at(10).queue).toBe(80);
    expect(result.at(30).queue).toBe(40);
    expect(result.at(50).queue).toBe(0);
    expect(result.burstCached + result.burstProcessed + result.peak).toBe(
      result.burstArrivals,
    );
  });

  it("handles synchronous rejection, persistent queues, and invalid bursts", () => {
    const sync = simulateBurst({ ...input, mode: "sync" }, 2, 10)!;
    expect(sync.peak).toBe(0);
    expect(sync.at(10).rejected).toBe(80);
    expect(sync.at(30).rejected).toBe(80);
    expect(
      simulateBurst({ ...input, servicePerWorkerPerSecond: 5 }, 2, 10)!
        .recovery,
    ).toBeNull();
    expect(simulateBurst(input, 0, 10)).toBeNull();
    expect(simulateBurst(input, 2, 1.5)).toBeNull();
    expect(simulateBurst(input, Number.NaN, 10)).toBeNull();
  });

  it("withholds intervals for early reads and mismatched assignment", () => {
    const counts = {
      controlVisitors: 4000,
      controlConversions: 400,
      variantVisitors: 4000,
      variantConversions: 500,
      peeked: false,
    };
    const run = (patch: Partial<typeof counts>) => {
      const result = compareProportions(
        { ...counts, ...patch },
        proportionDesign,
      );
      if (!result.ok) throw new Error(result.reason);
      return experimentInterval(result);
    };
    const visible = run({})!;
    expect(visible).not.toBeNull();
    for (const value of Object.values(visible.positions)) {
      expect(value).toBeGreaterThanOrEqual(0);
      expect(value).toBeLessThanOrEqual(100);
    }
    expect(run({ peeked: true })).toBeNull();
    expect(run({ variantVisitors: 8000 })).toBeNull();
  });

  it("estimates duration and omits impossible alternative rates", () => {
    const rows = planningDuration(proportionDesign, 1000, 0.5)!;
    const current = rows.find((row) => row.factor === 1)!;
    expect(current.enrolled).toBe(500);
    expect(current.days).toBe(Math.ceil(current.total / 500));
    expect(
      planningDuration(
        { controlRate: 0.8, detectableDifference: 0.15 },
        1000,
        1,
      )!.map((row) => row.factor),
    ).toEqual([0.5, 1]);
    expect(planningDuration(proportionDesign, 0, 1)).toBeNull();
  });

  it("caps retry delays and respects non-idempotent actions", () => {
    const base = automationExamples[0]!.input;
    const input = {
      ...base,
      valid: true,
      conditionPasses: true,
      idempotent: true,
      apiFailuresBeforeSuccess: 5,
      maxRetries: 5,
    };
    const result = retrySchedule(input, 1, 4)!;
    expect(result.rows.map((row) => row.delay)).toEqual([1, 2, 4, 4, 4]);
    expect(result.total).toBe(15);
    expect(retrySchedule({ ...input, idempotent: false }, 1, 4)!.rows).toEqual(
      [],
    );
    expect(retrySchedule({ ...input, valid: false }, 1, 4)!.rows).toEqual([]);
    expect(retrySchedule(input, 0, 4)).toBeNull();
  });
});
