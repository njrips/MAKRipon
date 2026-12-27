import { expect, test, type Page } from "@playwright/test";

test("recruiter can read the public shell without invented history", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "M.A.K. Ripon",
  );
  await expect(
    page.getByRole("img", { name: "Portrait of M.A.K. Ripon" }),
  ).toBeVisible();
  await expect(page.getByText("Software Engineer").first()).toBeVisible();
  await expect(
    page.getByText("I engineer complex ideas into practical digital systems."),
  ).toBeVisible();
  await expect(
    page
      .getByRole("banner")
      .getByRole("link", { name: "M.A.K. Ripon", exact: true }),
  ).toHaveAttribute("aria-current", "page");
  await expect(
    page.getByRole("heading", { name: "My Career Journey" }),
  ).toBeVisible();
  await expect(page.getByText("EchoLogyx LTD", { exact: true })).toBeVisible();
  await expect(page.getByText("Working copy")).toHaveCount(0);
  await expect(page.getByText("November 2022")).toHaveCount(0);
  await expect(page.getByText("Case studies 0")).toHaveCount(0);
  await page.getByRole("link", { name: "Explore my work" }).click();
  await expect(page).toHaveURL(/\/projects\/?$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Engineering work",
  );
  await expect(page.getByRole("link", { name: "Apparel ERP" })).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "What a published study contains" }),
  ).toBeVisible();

  await page
    .getByRole("navigation", { name: "Primary" })
    .getByRole("link", { name: "About" })
    .click();
  await expect(page).toHaveURL(/\/about\/?$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "M.A.K. Ripon",
  );
  await expect(page.getByText("Software Engineer").first()).toBeVisible();
  await page.getByRole("link", { name: "Open the career record" }).click();
  await expect(page).toHaveURL(/\/experience\/?$/);
  await expect(
    page.getByRole("heading", { name: "Software Engineer" }),
  ).toBeVisible();
  await expect(
    page.locator("#echologyx").getByText("2021-08 — Open"),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "What a published role contains" }),
  ).toHaveCount(0);

  await page
    .getByRole("navigation", { name: "Footer" })
    .getByRole("link", { name: "Capabilities", exact: true })
    .click();
  await expect(page).toHaveURL(/\/capabilities\/?$/);
  await expect(
    page.getByRole("heading", { name: "Engineering Core" }),
  ).toBeVisible();
  await expect(
    page
      .getByRole("listbox", { name: "Districts" })
      .getByRole("option", { name: "Systems Architecture" }),
  ).toBeVisible();

  await page
    .getByRole("navigation", { name: "Primary" })
    .getByRole("link", { name: "Contact" })
    .click();
  await expect(page).toHaveURL(/\/contact\/?$/);
  await expect(
    page.getByRole("main").getByRole("link", { name: "njrips@gmail.com" }),
  ).toHaveAttribute("href", "mailto:njrips@gmail.com");
});

test("the CV repeats the published roles and leaves private facts off", async ({
  page,
}) => {
  await page.goto("/");
  const cv = page
    .getByRole("navigation", { name: "Footer" })
    .getByRole("link", { name: "CV", exact: true });
  await cv.focus();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/cv\/?$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("CV");
  await expect(
    page.locator("main").getByText("EchoLogyx LTD", { exact: true }),
  ).toBeVisible();
  await expect(page.getByText("2021-08 — Open")).toBeVisible();
  const text = await page.locator("main").innerText();
  expect(text).not.toContain("1911");
  expect(text).not.toContain("Uttara");
  expect(text).not.toMatch(/1\s+December\s+1991|1991-12-01|December 1, 1991/i);
});

test("a narrow CV page stays on the screen", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto("/cv/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("CV");
  const measure = await page.evaluate(() => {
    const header = document.querySelector("body > header");
    return {
      overflow:
        document.documentElement.scrollWidth -
        document.documentElement.clientWidth,
      header: header?.getBoundingClientRect().height ?? 0,
      padding: Number.parseFloat(
        getComputedStyle(document.documentElement).scrollPaddingTop,
      ),
    };
  });
  expect(measure.overflow).toBeLessThanOrEqual(1);
  expect(measure.padding).toBeGreaterThanOrEqual(measure.header);
});

test("decision archive stays empty until a record is approved", async ({
  page,
}) => {
  await page.goto("/");
  await page
    .locator("#approach")
    .getByRole("link", { name: "Open the decision archive" })
    .click();
  await expect(page).toHaveURL(/\/decisions\/?$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Decisions");
  await expect(
    page.getByText("No decision records are approved yet."),
  ).toBeVisible();
});

test("capability names link to a stable section", async ({ page }) => {
  await page.goto("/");
  await page
    .locator("#capabilities")
    .getByRole("link", { name: "Systems Architecture", exact: true })
    .click();
  await expect(page).toHaveURL(/\/capabilities\/#systems$/);
  await expect(page.locator("#systems")).toBeVisible();
  await expect(
    page.locator("#systems").getByRole("link", {
      name: "Open the architecture lab",
    }),
  ).toHaveAttribute("href", /\/labs\/architecture\/?$/);
});

test("the empty case-study path explains that the page is missing", async ({
  page,
}) => {
  await page.goto("/projects/_placeholder/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "This page is not on the site",
  );
});

test("architecture lab shows synthetic worked examples", async ({ page }) => {
  await page.goto("/");
  await page
    .getByRole("link", { name: "Open the synthetic architecture lab" })
    .click();
  await expect(page).toHaveURL(/\/labs\/architecture\/?$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Architecture lab",
  );
  await expect(
    page.getByRole("navigation", { name: "Breadcrumb" }).getByRole("link", {
      name: "Labs",
    }),
  ).toBeVisible();
  await expect(
    page.locator("#examples").getByText("Synthetic data."),
  ).toBeVisible();
  await expect(
    page.getByRole("row", { name: /Queue falls behind/ }),
  ).toContainText("No");
});

test("experimentation lab withholds an early read", async ({ page }) => {
  await page.goto("/labs/experimentation/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Experimentation lab",
  );
  await expect(
    page.locator("#examples").getByText("Synthetic data."),
  ).toBeVisible();
  await expect(
    page.getByRole("row", { name: /Same counts, read early/ }),
  ).toContainText("Withheld");
  await expect(
    page.getByRole("row", { name: /Short run, read at the end/ }),
  ).toContainText("Below the plan");
  await expect(page.getByText("includes no difference")).toBeVisible();
  await expect(
    page.getByRole("row", { name: /Uneven assignment/ }),
  ).toContainText("Sample ratio");
});

test("automation lab keeps a bounded trace", async ({ page }) => {
  await page.goto("/labs/automation/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Automation lab",
  );
  await expect(
    page.getByRole("row", { name: /Unsafe action is not replayed/ }),
  ).toContainText("Not replayed");
  await expect(
    page.getByRole("row", { name: /Retries run out/ }),
  ).toContainText("Dead letter");
  await expect(
    page.getByRole("row", { name: /Condition filters the event/ }),
  ).toContainText("Filtered");
  await expect(
    page.locator("#trace").getByText("The condition matches."),
  ).toBeVisible();
});

async function openMissingPage(page: Page) {
  for (let attempt = 0; attempt < 2; attempt += 1) {
    try {
      await page.goto("/missing-page/", { waitUntil: "domcontentloaded" });
      return;
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      if (attempt === 1 || !message.includes("net::ERR_ABORTED")) throw error;
    }
  }
}

test("unknown addresses explain where to go", async ({ page }) => {
  await openMissingPage(page);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "This page is not on the site",
  );
  const robots = await page
    .locator('meta[name="robots"]')
    .evaluateAll((nodes) =>
      nodes.map((node) => node.getAttribute("content") ?? ""),
    );
  expect(robots.some((value) => value.includes("noindex"))).toBe(true);
  expect(robots.some((value) => value === "index, follow")).toBe(false);
  await expect(page.locator('link[rel="canonical"]')).toHaveCount(0);
  await page
    .getByRole("navigation", { name: "Primary" })
    .getByRole("link", { name: "Home" })
    .click();
  await expect(page).toHaveURL(/\/$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "M.A.K. Ripon",
  );
  await openMissingPage(page);
  const labs = page
    .getByRole("main")
    .getByRole("link", { name: "Labs", exact: true });
  const box = await labs.boundingBox();
  expect(box?.height ?? 0).toBeGreaterThanOrEqual(44);
  await labs.click();
  await expect(page).toHaveURL(/\/labs\/?$/);
});

test("a narrow capability anchor clears the sticky header", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto("/capabilities/#systems");
  await expect(page.locator("#systems")).toBeVisible();
  await expect
    .poll(async () =>
      page.evaluate(() => {
        const header = document.querySelector("body > header");
        const target = document.getElementById("systems");
        if (!header || !target) return -1;
        return (
          target.getBoundingClientRect().top -
          header.getBoundingClientRect().bottom
        );
      }),
    )
    .toBeGreaterThanOrEqual(0);
});

test("the district map selects a record before the lab", async ({ page }) => {
  await page.goto("/capabilities/");
  await expect(page.getByText("District map", { exact: true })).toBeVisible();
  const systems = page.getByRole("link", {
    name: "Systems Architecture. Show this record",
  });
  await systems.focus();
  await expect(systems).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/capabilities\/#systems$/);
  const lab = page.locator("#systems").getByRole("link", {
    name: "Open the architecture lab",
  });
  await expect(lab).toBeVisible();
  await lab.focus();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/labs\/architecture\/?$/);
});

test("district actions keep the trailing-slash canonical form", async ({
  page,
}) => {
  await page.goto("/universe/");
  const record = page.getByRole("region", { name: "District record" });
  await expect(
    record.getByRole("link", { name: "Open the career record" }),
  ).toHaveAttribute("href", "/experience/");
  await page.goto("/capabilities/");
  await expect(
    page.locator("#core").getByRole("link", { name: "Open the career record" }),
  ).toHaveAttribute("href", "/experience/");
});

test("the capability list selects a record from the keyboard", async ({
  page,
}) => {
  await page.goto("/capabilities/");
  const list = page.getByRole("listbox", { name: "Districts" });
  await list.getByRole("option", { name: "Engineering Core" }).focus();
  await page.keyboard.press("ArrowDown");
  await expect(page).toHaveURL(/\/capabilities\/#systems$/);
  await expect(page.locator("#systems")).toBeVisible();
  const lab = page.locator("#systems").getByRole("link", {
    name: "Open the architecture lab",
  });
  await lab.focus();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/labs\/architecture\/?$/);
});

test("reduced motion still shows the next page", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page
    .getByRole("navigation", { name: "Primary" })
    .getByRole("link", { name: "About" })
    .click();
  await expect(page).toHaveURL(/\/about\/?$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "M.A.K. Ripon",
  );
  await expect(page.getByText("Software Engineer").first()).toBeVisible();
});

test("a narrow experience page and architecture lab stay on the screen", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 800 });
  for (const path of ["/experience/", "/labs/architecture/"]) {
    await page.goto(path);
    const overflow = await page.evaluate(
      () =>
        document.documentElement.scrollWidth -
        document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(1);
  }
});

test("a narrow district map keeps labels on the screen", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto("/capabilities/");
  await expect(page.getByText("District map")).toBeVisible();
  const overflow = await page.evaluate(
    () =>
      document.documentElement.scrollWidth -
      document.documentElement.clientWidth,
  );
  expect(overflow).toBeLessThanOrEqual(1);
});

test("reduced motion leaves district labels fully visible", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/capabilities/");
  const opacity = await page.evaluate(() => {
    const node = document.querySelector(".district-map-node");
    if (!node) return -1;
    return Number.parseFloat(getComputedStyle(node).opacity);
  });
  expect(opacity).toBe(1);
});

test("menus name the current page", async ({ page }) => {
  await page.goto("/projects/");
  await expect(
    page.getByRole("banner").getByRole("link", { name: "CV", exact: true }),
  ).toBeVisible();
  await expect(
    page
      .getByRole("navigation", { name: "Primary" })
      .getByRole("link", { name: "Experience" }),
  ).toBeVisible();
  const projects = page
    .getByRole("navigation", { name: "Primary" })
    .getByRole("link", { name: "Projects" });
  await expect(projects).toHaveAttribute("aria-current", "page");
  await expect(projects).toHaveCSS("text-decoration-line", "underline");

  await page.goto("/labs/architecture/");
  await expect(
    page
      .getByRole("navigation", { name: "Footer" })
      .getByRole("link", { name: "Labs" }),
  ).toHaveAttribute("aria-current", "true");
});

test("homepage contents open a named section", async ({ page }) => {
  await page.goto("/");
  const contentsLink = page
    .getByRole("navigation", { name: "On this page" })
    .getByRole("link", { name: "Technical Capabilities" });
  const box = await contentsLink.boundingBox();
  expect(box?.height ?? 0).toBeGreaterThanOrEqual(44);
  await contentsLink.click();
  await expect(page).toHaveURL(/#capabilities$/);
  await expect(page.locator("#capabilities")).toBeVisible();
  await expect(page.locator("#capabilities-heading")).toHaveCSS(
    "outline-style",
    "solid",
  );
  await expect(contentsLink).toHaveAttribute("aria-current", "true");
  await expect(
    page.locator('link[rel="icon"][href*="favicon.ico"]'),
  ).toHaveCount(1);
});

test("a printed page leaves the sticky header off the paper", async ({
  page,
}) => {
  await page.goto("/");
  await page.emulateMedia({ media: "print" });
  await expect(page.locator("body > header")).toBeHidden();
  await expect(
    page.getByRole("heading", { name: "M.A.K. Ripon" }),
  ).toBeVisible();
  await expect(page.getByRole("link", { name: "Explore my work" })).toHaveCSS(
    "color",
    "rgb(26, 25, 22)",
  );
});

test("a lab page lists its sections", async ({ page }) => {
  await page.goto("/labs/architecture/");
  const assumptions = page
    .getByRole("navigation", { name: "On this page" })
    .getByRole("link", { name: "Assumptions" });
  const box = await assumptions.boundingBox();
  expect(box?.height ?? 0).toBeGreaterThanOrEqual(44);
  await assumptions.click();
  await expect(page).toHaveURL(/#assumptions$/);
  await expect(page.locator("#assumptions-heading")).toHaveCSS(
    "outline-style",
    "solid",
  );
  await expect(assumptions).toHaveAttribute("aria-current", "true");
});

test("the footer keeps the published email on every page", async ({ page }) => {
  await page.goto("/experience/");
  const footer = page.locator("footer");
  await expect(page.locator("footer")).toHaveCount(1);
  await expect(footer.getByText("M.A.K. Ripon", { exact: true })).toBeVisible();
  await expect(
    footer.getByRole("link", { name: "M.A.K. Ripon", exact: true }),
  ).toHaveAttribute("href", "/");
  await expect(
    footer.getByRole("link", { name: "njrips@gmail.com" }),
  ).toHaveAttribute("href", "mailto:njrips@gmail.com");
  await expect(
    footer.getByRole("navigation", { name: "Footer" }).getByRole("link", {
      name: "Universe",
      exact: true,
    }),
  ).toHaveAttribute("href", "/universe/");
  await expect(
    footer.getByRole("navigation", { name: "Footer" }).getByRole("link", {
      name: "Experience",
      exact: true,
    }),
  ).toHaveAttribute("aria-current", "page");
  await expect(
    footer.getByRole("link", { name: "Download CV", exact: true }),
  ).toHaveAttribute("href", "/cv.pdf");
  await expect(
    footer.locator(
      'a[href*="linkedin"], a[href*="github"], a[href*="youtube"], a[href*="twitter"], a[href*="x.com"]',
    ),
  ).toHaveCount(0);
  await page.setViewportSize({ width: 320, height: 800 });
  const overflow = await page.evaluate(
    () =>
      document.documentElement.scrollWidth -
      document.documentElement.clientWidth,
  );
  expect(overflow).toBeLessThanOrEqual(1);
  const footerHeight = await footer.evaluate(
    (node) => node.getBoundingClientRect().height,
  );
  expect(footerHeight).toBeLessThan(900);
});

test("an empty contact page points at the published record", async ({
  page,
}) => {
  await page.goto("/contact/");
  const work = page
    .getByRole("main")
    .getByRole("link", { name: "Work", exact: true });
  const box = await work.boundingBox();
  expect(box?.height ?? 0).toBeGreaterThanOrEqual(44);
  await work.click();
  await expect(page).toHaveURL(/\/projects\/?$/);
});

test("a section link meets the enhanced target size", async ({ page }) => {
  await page.goto("/");
  const link = page
    .locator("#work")
    .getByRole("link", { name: "View All Projects" });
  const box = await link.boundingBox();
  expect(box?.height ?? 0).toBeGreaterThanOrEqual(44);
});

test("a narrow lab keeps the decision on the screen", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto("/labs/experimentation/");
  await expect(
    page.getByRole("definition").filter({ hasText: "Below the plan" }),
  ).toBeVisible();
  const overflow = await page.evaluate(
    () =>
      document.documentElement.scrollWidth -
      document.documentElement.clientWidth,
  );
  expect(overflow).toBeLessThanOrEqual(1);
});

const districtNames = [
  "Engineering Core",
  "Systems Architecture",
  "Product Engineering",
  "Commerce & Experimentation",
  "Automation & Intelligence",
  "Engineering Leadership",
];

async function disableWebgl(page: Page) {
  await page.addInitScript(() => {
    const prototype = HTMLCanvasElement.prototype as unknown as {
      getContext: (type: string, attributes?: unknown) => unknown;
    };
    const original = prototype.getContext;
    prototype.getContext = function (type: string, attributes?: unknown) {
      if (String(type).includes("webgl")) return null;
      return original.call(this, type, attributes);
    };
  });
}

test("the universe fallback keeps every district on the keyboard path", async ({
  page,
}) => {
  await disableWebgl(page);
  await page.goto("/universe/");
  await expect(page.getByText("District map", { exact: true })).toBeVisible();
  for (const name of districtNames) {
    await expect(page.getByRole("option", { name, exact: true })).toBeVisible();
  }
  const record = page.getByRole("region", { name: "District record" });
  await record.getByRole("option", { name: "Systems Architecture" }).focus();
  await page.keyboard.press("Enter");
  const lab = record.getByRole("link", { name: "Open the architecture lab" });
  await lab.focus();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/labs\/architecture\/?$/);
});

test("a district hash opens that record", async ({ page }) => {
  await page.goto("/universe/#systems");
  const record = page.getByRole("region", { name: "District record" });
  await expect(
    record.getByRole("heading", { name: "Systems Architecture" }),
  ).toBeVisible();
  await expect(
    record.getByRole("link", { name: "Open this district" }),
  ).toHaveAttribute("href", /\/capabilities\/systems\/?$/);
  await page.goto("/universe/#missing");
  await expect(
    record.getByRole("heading", { name: "Engineering Core" }),
  ).toBeVisible();
});

test("the district reading waits to be started", async ({ page }) => {
  await page.goto("/universe/");
  await expect(
    page.getByRole("button", { name: "Read the districts" }),
  ).toBeVisible();
  await expect(page).not.toHaveURL(/#/);
});

test("reduced motion steps one district", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/universe/");
  await page.getByRole("button", { name: "Read the districts" }).click();
  await expect(page).toHaveURL(/#systems$/);
  const record = page.getByRole("region", { name: "District record" });
  await expect(
    record.getByRole("heading", { name: "Systems Architecture" }),
  ).toBeVisible();
  await expect(page.getByRole("button", { name: "Stop" })).toHaveCount(0);
});

test("reduced motion leaves the universe record readable", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/universe/");
  const record = page.getByRole("region", { name: "District record" });
  await expect(
    record.getByRole("heading", { name: "Engineering Core" }),
  ).toBeVisible();
  await expect(
    record.getByRole("button", { name: "Hold the camera still" }),
  ).toHaveAttribute("aria-pressed", "true");
});

test("a narrow universe page stays on the screen", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto("/universe/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Universe");
  const overflow = await page.evaluate(
    () =>
      document.documentElement.scrollWidth -
      document.documentElement.clientWidth,
  );
  expect(overflow).toBeLessThanOrEqual(1);
});

test("the homepage does not load the universe canvas", async ({ page }) => {
  await page.goto("/");
  const sources = await page
    .locator("script[src]")
    .evaluateAll((nodes) =>
      nodes.map((node) => node.getAttribute("src") ?? ""),
    );
  for (const source of sources) {
    const response = await page.request.get(source);
    const body = await response.text();
    expect(body).not.toContain("WebGLRenderer");
    expect(body).not.toContain("WebGPURenderer");
  }
});

test("skip link targets the main content", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  const skip = page.getByRole("link", { name: "Skip to content" });
  await expect(skip).toBeFocused();
  await skip.press("Enter");
  const content = page.locator("#content");
  await expect(content).toBeFocused();
  await expect(content).toHaveCSS("outline-style", "solid");
});

test("new html routes open with trailing slashes", async ({ page }) => {
  for (const path of [
    "/about/",
    "/insights/",
    "/search/",
    "/capabilities/systems/",
  ]) {
    await page.goto(path);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      new RegExp(`${path.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`),
    );
    await expect(page.locator('meta[property="og:url"]')).toHaveAttribute(
      "content",
      new RegExp(`${path.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`),
    );
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  }
  await page.goto("/insights/");
  await expect(
    page.getByRole("heading", { name: "Evidence ledger" }),
  ).toBeVisible();
  await page.goto("/search/");
  await page.getByLabel("Filter the published catalog").fill("no-such-entry");
  await expect(page.getByText("No matching entry.")).toBeVisible();
  await expect(page.getByText("0 matching entries.")).toHaveCount(0);
  await page.getByLabel("Filter the published catalog").fill("Apparel ERP");
  await expect(
    page.getByRole("link", { name: "Apparel ERP Work" }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Apparel ERP Capabilities" }),
  ).toBeVisible();
  await page.getByLabel("Filter the published catalog").fill("Laravel");
  await expect(
    page.getByRole("link", { name: "Laravel Technologies" }),
  ).toBeVisible();
  await page.getByLabel("Filter the published catalog").fill("Green Grade");
  await expect(
    page.getByRole("link", { name: "Compliance exam Evidence" }),
  ).toBeVisible();
  await page.getByRole("link", { name: "Compliance exam Evidence" }).click();
  await expect(page).toHaveURL(/\/insights\/#ledger$/);
  await expect(page.locator("#ledger")).toBeVisible();
  await page.goto("/search/");
  await page
    .getByLabel("Filter the published catalog")
    .fill("Clarify the problem");
  await page.getByRole("link", { name: "Understand Approach" }).click();
  await expect(page).toHaveURL(/\/insights\/#approach$/);
  await expect(page.locator("#approach")).toBeVisible();
  await page.goto("/capabilities/systems/");
  await expect(
    page.getByRole("link", { name: "Open the architecture lab" }),
  ).toBeVisible();
  await page.goto("/about/");
  const breadcrumb = await page
    .locator('.page-mast script[type="application/ld+json"]')
    .evaluate((node) => node.textContent ?? "");
  expect(breadcrumb).toContain("BreadcrumbList");
  await page.goto("/");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    "https://makripon.com/",
  );
});

async function systemScheme(page: Page) {
  return page.evaluate(() =>
    window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light",
  );
}

test("an explicit theme choice survives reload", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("header .theme-control button")).toHaveCount(1);
  await expect(page.locator("footer .theme-control")).toHaveCount(0);
  const system = await systemScheme(page);
  const opposite = system === "dark" ? "light" : "dark";
  const theme = page.getByRole("button", {
    name:
      opposite === "dark" ? "Switch to dark theme" : "Switch to light theme",
  });
  const box = await theme.boundingBox();
  expect(box?.height ?? 0).toBeGreaterThanOrEqual(44);
  expect(box?.width ?? 0).toBeGreaterThanOrEqual(44);
  await theme.hover();
  const tip = page.locator(".theme-control").getByRole("tooltip");
  await expect(tip).toHaveCSS("opacity", "1");
  await theme.focus();
  await page.keyboard.press("Escape");
  await expect(tip).toHaveCSS("opacity", "0");
  await theme.click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", opposite);
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", opposite);
  await page.getByRole("button", { name: "Follow the system theme" }).click();
  await expect(page.locator("html")).not.toHaveAttribute("data-theme", "light");
  await expect(page.locator("html")).not.toHaveAttribute("data-theme", "dark");
});

test("reduced motion skips the theme sky animation", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const system = await systemScheme(page);
  const opposite = system === "dark" ? "light" : "dark";
  await page
    .getByRole("button", {
      name:
        opposite === "dark" ? "Switch to dark theme" : "Switch to light theme",
    })
    .click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", opposite);
  await expect(page.locator(".theme-sky")).toHaveCount(0);
});

test("a case study links published technology names", async ({ page }) => {
  await page.goto("/projects/apparel-erp/");
  await expect(page.getByRole("heading", { name: "Role" })).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Constraints" }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Alternatives" }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Implementation" }),
  ).toBeVisible();
  const laravel = page
    .getByRole("main")
    .getByRole("link", { name: "Laravel", exact: true });
  await expect(laravel).toHaveAttribute("href", /\/capabilities\/#laravel$/);
  await laravel.click();
  await expect(page).toHaveURL(/\/capabilities\/#laravel$/);
  await expect(page.locator("#laravel")).toBeVisible();
});

test("a case study stack chip opens the named technology", async ({ page }) => {
  await page.goto("/projects/sazoo/");
  const chip = page
    .locator("article > ul")
    .first()
    .getByRole("link", { name: "CodeIgniter", exact: true });
  await expect(chip).toHaveAttribute("href", /\/capabilities\/#codeigniter$/);
  const box = await chip.boundingBox();
  expect(box?.height ?? 0).toBeGreaterThanOrEqual(44);
});

test("a district room lists published capabilities and honest gaps", async ({
  page,
}) => {
  await page.goto("/capabilities/systems/");
  await expect(
    page.getByRole("heading", { name: "Related capabilities" }),
  ).toBeVisible();
  await expect(
    page.getByRole("main").getByRole("link", { name: "Apparel ERP" }),
  ).toHaveCount(2);
  await expect(
    page.getByRole("link", { name: "Laravel", exact: true }),
  ).toHaveAttribute("href", /\/capabilities\/#laravel$/);
  await expect(
    page.getByText(
      "The published record does not assign a principle to this district.",
    ),
  ).toBeVisible();
  await page.goto("/capabilities/core/");
  await expect(
    page.getByRole("link", { name: "Understand", exact: true }),
  ).toHaveAttribute("href", /\/capabilities\/#understand$/);
  await page.goto("/about/");
  const profile = await page
    .locator('script[type="application/ld+json"]')
    .evaluateAll((nodes) =>
      nodes
        .map((node) => node.textContent ?? "")
        .find((text) => text.includes("ProfilePage")),
    );
  expect(profile).toContain("Software Engineer");
  expect(profile).not.toContain("knowsAbout");
  expect(profile).not.toContain("sameAs");
});

test("the command palette opens a filtered page", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Find a page" }).click();
  const filter = page.getByRole("combobox", { name: "Filter pages" });
  await expect(filter).toBeFocused();
  await expect(filter).toHaveAttribute("aria-expanded", "true");
  await filter.fill("Laravel");
  const laravel = page.getByRole("option", { name: "Laravel Technologies" });
  await expect(laravel).toBeVisible();
  await laravel.click();
  await expect(page).toHaveURL(/\/capabilities\/#laravel$/);
});

test("the home hero clears the wrapped header", async ({ page }) => {
  for (const width of [320, 502, 640]) {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/");
    await expect(page.locator(".hero-stage p").first()).toBeVisible();
    await expect
      .poll(() =>
        page.evaluate(() => {
          const header = document.querySelector("body > header");
          const hello = document.querySelector(".hero-stage p");
          if (!header || !hello) return -1;
          return (
            hello.getBoundingClientRect().top -
            header.getBoundingClientRect().bottom
          );
        }),
      )
      .toBeGreaterThanOrEqual(8);
  }
});

test("a printed home page hides the theme control", async ({ page }) => {
  await page.goto("/");
  await page.emulateMedia({ media: "print" });
  await expect(page.locator(".theme-control")).toBeHidden();
  await expect(page.locator(".hero-world")).toBeHidden();
  await expect(page.locator(".hero-scrim")).toBeHidden();
  await expect(page.getByRole("heading", { level: 1 })).toHaveCSS(
    "color",
    "rgb(26, 25, 22)",
  );
  await expect(page.locator(".hero-stage")).toHaveCSS(
    "background-color",
    "rgb(255, 255, 255)",
  );
});
