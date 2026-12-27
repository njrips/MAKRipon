import { describe, expect, it } from "vitest";
import {
  filterCatalog,
  highlightParts,
  searchCatalog,
  searchExcerpt,
  suggestSearch,
} from "@/lib/search/catalog";
import { parseSearch, searchHref } from "@/lib/search/state";

describe("ranked catalog search", () => {
  it("preserves the original order for an empty query", () => {
    const catalog = searchCatalog();
    expect(filterCatalog("   ", catalog)).toEqual(catalog);
  });

  it("ranks an exact title before incidental matches", () => {
    expect(filterCatalog("Laravel")[0]).toMatchObject({
      label: "Laravel",
      group: "Technologies",
    });
    expect(filterCatalog("Apparel ERP")[0].label).toBe("Apparel ERP");
  });

  it("matches several words across fields in any order", () => {
    const matches = filterCatalog("cart Shopify");
    expect(
      matches.some(
        (entry) => entry.href === "/projects/splitbase-client-experiments/",
      ),
    ).toBe(true);
    expect(filterCatalog("Shopify Zend")).toEqual([]);
  });

  it("supports quoted phrases", () => {
    expect(
      filterCatalog('"planning board"').some(
        (entry) => entry.href === "/projects/apparel-erp/",
      ),
    ).toBe(true);
    expect(filterCatalog('"board planning"')).toEqual([]);
  });

  it("recognizes common page names and punctuation variants", () => {
    expect(filterCatalog("résumé").some((entry) => entry.href === "/cv/")).toBe(
      true,
    );
    expect(
      filterCatalog("MAK Ripon").some((entry) => entry.href === "/about/"),
    ).toBe(true);
    expect(
      filterCatalog("nodejs").some((entry) => entry.label === "Node.js"),
    ).toBe(true);
  });

  it("suggests corrections without silently changing results", () => {
    expect(filterCatalog("Laravle")).toEqual([]);
    expect(suggestSearch("Laravle")).toBe("laravel");
    expect(suggestSearch("zzzzzzzzzzzz")).toBeNull();
  });

  it("highlights original text and preserves its content", () => {
    const text = "Résumé and Laravel";
    const parts = highlightParts(text, "resume laravel");
    expect(parts.map((part) => part.text).join("")).toBe(text);
    expect(parts.filter((part) => part.match).map((part) => part.text)).toEqual(
      ["Résumé", "Laravel"],
    );
  });

  it("shows the passage that explains a match", () => {
    const entry = searchCatalog().find(
      (item) => item.href === "/experience/#echologyx",
    );
    expect(entry).toBeDefined();
    if (entry) {
      expect(searchExcerpt(entry, "interviewed")).toContain("interviewed");
    }
  });
});

describe("search URL state", () => {
  it("round trips a query and category", () => {
    const state = { q: "Shopify & cart", type: "Work" } as const;
    const href = searchHref(state);
    expect(parseSearch(href.slice(href.indexOf("?")))).toEqual(state);
  });

  it("rejects unknown, repeated, and oversized values", () => {
    expect(parseSearch("?type=Private")).toEqual({ q: "", type: "all" });
    expect(parseSearch("?q=a&q=b&type=Work&type=Labs")).toEqual({
      q: "",
      type: "all",
    });
    expect(parseSearch(`?q=${"a".repeat(121)}`).q).toBe("");
  });

  it("preserves unrelated parameters", () => {
    expect(searchHref({ q: "", type: "all" }, "?ref=cv&q=old")).toBe(
      "/search/?ref=cv",
    );
  });
});
