import { describe, expect, it } from "vitest";
import { districtActions } from "@/content/districtActions";
import { breadcrumbJsonLd } from "@/lib/seo/breadcrumb";
import { canonicalPath } from "@/lib/seo/canonical";
import { pageMetadata } from "@/lib/seo/page-metadata";
import { filterCatalog, searchCatalog } from "@/lib/search/catalog";

describe("canonicalPath", () => {
  it("keeps the homepage and adds a trailing slash elsewhere", () => {
    expect(canonicalPath("/")).toBe("/");
    expect(canonicalPath("/about")).toBe("/about/");
    expect(canonicalPath("/about/")).toBe("/about/");
  });
});

describe("districtActions", () => {
  it("opens the same trailing-slash routes as the sitemap", () => {
    for (const action of Object.values(districtActions)) {
      expect(action.href.endsWith("/")).toBe(true);
    }
  });
});

describe("searchCatalog", () => {
  it("includes the new html routes and published studies", () => {
    const catalog = searchCatalog();
    expect(catalog.some((entry) => entry.href === "/about/")).toBe(true);
    expect(catalog.some((entry) => entry.href === "/insights/")).toBe(true);
    expect(catalog.some((entry) => entry.href === "/search/")).toBe(true);
    expect(
      catalog.some((entry) => entry.href === "/capabilities/systems/"),
    ).toBe(true);
    expect(
      catalog.some((entry) => entry.href === "/projects/apparel-erp/"),
    ).toBe(true);
  });

  it("filters by label or group", () => {
    const matches = filterCatalog("apparel");
    expect(matches.some((entry) => entry.label === "Apparel ERP")).toBe(true);
  });

  it("filters published study and role text that is not in the title", () => {
    const matches = filterCatalog("Shopify");
    expect(
      matches.some(
        (entry) => entry.label === "Experiments for SplitBase clients",
      ),
    ).toBe(true);
    expect(
      matches.some(
        (entry) => entry.label === "Software Engineer, EchoLogyx LTD",
      ),
    ).toBe(true);
  });

  it("indexes published capabilities, technologies, and principles", () => {
    expect(
      filterCatalog("Laravel").some(
        (entry) =>
          entry.label === "Laravel" && entry.href === "/capabilities/#laravel",
      ),
    ).toBe(true);
    expect(
      filterCatalog("Understand").some(
        (entry) =>
          entry.label === "Understand" &&
          entry.href === "/capabilities/#understand",
      ),
    ).toBe(true);
    expect(
      filterCatalog("Apparel ERP").some(
        (entry) => entry.href === "/capabilities/#apparel-erp",
      ),
    ).toBe(true);
  });

  it("indexes the published evidence ledger and approach", () => {
    expect(
      filterCatalog("Green Grade").some(
        (entry) =>
          entry.group === "Evidence" && entry.href === "/insights/#ledger",
      ),
    ).toBe(true);
    expect(
      filterCatalog("Clarify the problem").some(
        (entry) =>
          entry.label === "Understand" && entry.href === "/insights/#approach",
      ),
    ).toBe(true);
  });
});

describe("pageMetadata", () => {
  it("sets a page-specific canonical and social card", () => {
    const metadata = pageMetadata(
      "/about",
      "About",
      "M.A.K. Ripon, Software Engineer.",
    );
    expect(metadata.alternates?.canonical).toBe("/about/");
    expect(metadata.openGraph).toMatchObject({
      title: "About · M.A.K. Ripon",
      url: "https://makripon.com/about/",
      description: "M.A.K. Ripon, Software Engineer.",
    });
    expect(metadata.twitter).toMatchObject({
      title: "About · M.A.K. Ripon",
      description: "M.A.K. Ripon, Software Engineer.",
    });
  });
});

describe("breadcrumbJsonLd", () => {
  it("matches the visible Home trail and omits the current page URL", () => {
    const data = breadcrumbJsonLd("Apparel ERP", [
      { href: "/projects", label: "Work" },
    ]);
    expect(data.itemListElement).toEqual([
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://makripon.com/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Work",
        item: "https://makripon.com/projects/",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "Apparel ERP",
      },
    ]);
  });
});
