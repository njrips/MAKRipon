import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { site } from "@/content/site";
import { contactCard } from "@/lib/content/contact-card";
import { buildCv, cvOptions, cvText, parseCvVersion } from "@/lib/content/cv";
import { renderCvPdf } from "@/lib/content/cv-pdf";
import {
  careerTechnologies,
  matchRecords,
  parseRecordFilter,
} from "@/lib/content/record-filter";
import { filterCatalog } from "@/lib/search/catalog";
import { recoverPath } from "@/lib/search/recovery";
import { parseSearch, searchHref } from "@/lib/search/state";

describe("canonical CV documents", () => {
  it("keeps every generated PDF in sync with published content", () => {
    for (const option of cvOptions(site)) {
      const actual = readFileSync(`public${option.href}`, "utf8");
      expect(actual).toBe(renderCvPdf(buildCv(site, option.id)));
    }
  });

  it("includes all published contributions in the full CV", () => {
    const cv = buildCv(site, "full");
    expect(cv.sections[0].entries).toHaveLength(site.experience.length);
    site.experience.forEach((role, index) => {
      expect(cv.sections[0].entries[index].bullets).toEqual(role.contribution);
    });
    expect(cv.sections[1].entries).toHaveLength(site.projects.length);
    expect(cv.role).toBe(site.profile.role);
  });

  it("limits focused case studies to the selected district", () => {
    const cv = buildCv(site, "commerce");
    expect(cv.sections[0].entries).toHaveLength(site.experience.length);
    expect(cv.sections[1].entries.map((entry) => entry.title)).toEqual(
      site.projects
        .filter((project) => project.districtIds.includes("commerce"))
        .map((project) => project.title),
    );
    expect(cvOptions(site).map((option) => option.id)).not.toContain(
      "automation",
    );
  });

  it("excludes private records from every version", () => {
    const content = structuredClone(site);
    content.projects[0].visibility = "private";
    content.projects[0].title = "Private project fixture";
    content.experience[0].visibility = "private";
    content.experience[0].organization = "Private organization fixture";
    for (const option of cvOptions(content)) {
      const cv = buildCv(content, option.id);
      for (const output of [cvText(cv), renderCvPdf(cv)]) {
        expect(output).not.toContain("Private project fixture");
        expect(output).not.toContain("Private organization fixture");
      }
    }
    expect(
      careerTechnologies(content).some(
        (entry) => entry.id === content.experience[0].id,
      ),
    ).toBe(false);
  });

  it("writes valid PDF offsets, links, and bookmarks", () => {
    const pdf = renderCvPdf(buildCv(site, "full"));
    expect(pdf.startsWith("%PDF-1.4")).toBe(true);
    const start = Number(pdf.match(/startxref\n(\d+)/)?.[1]);
    expect(pdf.slice(start, start + 4)).toBe("xref");
    const entries = [...pdf.slice(start).matchAll(/^(\d{10}) 00000 n $/gm)];
    expect(entries.length).toBeGreaterThan(5);
    entries.forEach((entry, index) => {
      expect(pdf.slice(Number(entry[1]))).toMatch(
        new RegExp(`^${index + 1} 0 obj`),
      );
    });
    expect(pdf).toContain("/URI (mailto:njrips@gmail.com)");
    expect(pdf).toContain("/URI (https://makripon.com/projects/apparel-erp/)");
    expect(pdf).toContain("/Outlines");
  });

  it("escapes PDF syntax and rejects unsupported characters", () => {
    const cv = buildCv(site);
    cv.promise = "Text (with) \\ symbols";
    expect(renderCvPdf(cv)).toContain("Text \\(with\\) \\\\ symbols");
    cv.promise = "Unsupported 漢字";
    expect(() => renderCvPdf(cv)).toThrow(/unsupported character/);
  });

  it("validates shared CV versions", () => {
    const ids = cvOptions(site).map((option) => option.id);
    expect(parseCvVersion("?version=full", ids)).toBe("full");
    expect(parseCvVersion("?version=unknown", ids)).toBe("concise");
    expect(parseCvVersion("?version=full&version=commerce", ids)).toBe(
      "concise",
    );
    expect(() => buildCv(site, "unknown")).toThrow();
  });
});

describe("record filters and recovery", () => {
  const records = [
    {
      id: "a",
      text: "Programmed in C. Built a planning board.",
      category: "A",
    },
    { id: "b", text: "Built a résumé catalog.", category: "B" },
  ];

  it("matches words, phrases, accents, and categories", () => {
    expect(matchRecords(records, { q: "c", category: "" })).toEqual(["a"]);
    expect(matchRecords(records, { q: "resume", category: "" })).toEqual(["b"]);
    expect(
      matchRecords(records, { q: '"planning board"', category: "A" }),
    ).toEqual(["a"]);
    expect(
      matchRecords(records, { q: '"board planning"', category: "" }),
    ).toEqual([]);
    expect(matchRecords(records, { q: "built", category: "B" })).toEqual(["b"]);
  });

  it("rejects invalid filter parameters", () => {
    expect(
      parseRecordFilter("?career=a&career=b&careerType=X", "career", ["A"]),
    ).toEqual({ q: "", category: "" });
    expect(
      parseRecordFilter(`?career=${"x".repeat(121)}`, "career", []).q,
    ).toBe("");
  });

  it("derives chronological technology exposure", () => {
    const timeline = careerTechnologies(site);
    expect(timeline[0].id).toBe("egen-solutions");
    expect(
      timeline
        .find((entry) => entry.id === "soltechbd")
        ?.technologies.map((item) => item.name),
    ).toContain("C");
    expect(
      timeline
        .find((entry) => entry.id === "echologyx")
        ?.technologies.map((item) => item.name),
    ).toContain("JavaScript");
  });

  it("finds common search aliases", () => {
    expect(
      filterCatalog("ecommerce").some(
        (entry) => entry.href === "/projects/splitbase-client-experiments/",
      ),
    ).toBe(true);
    expect(
      filterCatalog("GTM").some(
        (entry) => entry.href === "/capabilities/#google-tag-manager",
      ),
    ).toBe(true);
    expect(filterCatalog("full CV")[0].href).toBe("/cv/?version=full");
  });

  it("suggests pages for unmatched addresses", () => {
    expect(recoverPath("/projects/apparel-erp-old/")[0].href).toBe(
      "/projects/apparel-erp/",
    );
    expect(
      recoverPath("/projects/shopfy/").some(
        (entry) => entry.href === "/projects/splitbase-client-experiments/",
      ),
    ).toBe(true);
    expect(recoverPath("/%E0%A4%A")).toEqual([]);
    expect(recoverPath("/zzzzzzzz/")).toEqual([]);
  });

  it("stores valid search sorting in the URL", () => {
    const state = parseSearch("?q=Laravel&sort=title");
    expect(state.sort).toBe("title");
    expect(searchHref(state)).toBe("/search/?sort=title&q=Laravel");
    expect(parseSearch("?sort=invalid")).toEqual({ q: "", type: "all" });
  });

  it("creates a contact card with only approved public fields", () => {
    const card = contactCard(site.profile);
    expect(card).toContain("FN:M.A.K. Ripon\r\n");
    expect(card).toContain("EMAIL;TYPE=INTERNET:njrips@gmail.com\r\n");
    expect(card).not.toMatch(/TEL|ADR|BDAY/);
    expect(contactCard({ ...site.profile, contact: null })).toBeNull();
    const injected = contactCard({
      ...site.profile,
      name: "Name\r\nTEL:123",
    });
    expect(injected).not.toContain("\r\nTEL:123");
  });
});
