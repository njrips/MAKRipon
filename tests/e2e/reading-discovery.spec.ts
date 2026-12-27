import { readFile } from "node:fs/promises";
import { expect, test } from "@playwright/test";

test("visitors build, reorder, download, and follow a reading list", async ({
  page,
}) => {
  await page.goto("/projects/");
  await page.getByRole("link", { name: "Build a reading list" }).click();
  await expect(page).toHaveURL(/\/collection\/$/);
  const items = page.locator("[data-reading]");
  await expect(items).toHaveCount(3);

  await page.getByRole("button", { name: "Clear", exact: true }).click();
  await expect(page.getByText("No case studies are selected.")).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Download Markdown" }),
  ).toBeDisabled();

  await page.getByRole("checkbox", { name: "Sazoo shoe store" }).check();
  await page
    .getByRole("checkbox", { name: "Apparel ERP", exact: true })
    .check();
  await expect(items).toHaveCount(2);
  await page.getByRole("button", { name: "Move up: Apparel ERP" }).click();
  await expect(items.first()).toHaveAttribute("data-reading", "apparel-erp");
  await expect(
    page.getByRole("button", { name: "Move down: Apparel ERP" }),
  ).toBeFocused();

  await page.reload();
  await expect(items.first()).toHaveAttribute("data-reading", "apparel-erp");

  const downloadPromise = page.waitForEvent("download");
  await page.getByRole("button", { name: "Download Markdown" }).click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe("mak-ripon-reading-list.md");
  const content = await readFile((await download.path())!, "utf8");
  expect(content.indexOf("Apparel ERP")).toBeLessThan(
    content.indexOf("Sazoo shoe store"),
  );

  await items.first().getByRole("link", { name: "Apparel ERP" }).click();
  const nav = page.getByRole("navigation", {
    name: "Reading list",
    exact: true,
  });
  await expect(nav).toContainText("Reading list · 1 of 2");
  await nav.getByRole("link", { name: "Next: Sazoo shoe store" }).click();
  await expect(nav).toContainText("Reading list · 2 of 2");
  await nav.getByRole("link", { name: "Back to reading list" }).click();
  await expect(items).toHaveCount(2);

  await page.getByRole("button", { name: "Remove: Apparel ERP" }).click();
  await expect(items).toHaveCount(1);
  await page.goBack();
  await expect(items).toHaveCount(2);
});

test("reading lists handle invalid links and printing", async ({ page }) => {
  await page.goto("/collection/?studies=sazoo,unpublished-study");
  await expect(page.locator("main").getByRole("alert")).toContainText(
    "invalid or unpublished",
  );
  await expect(page.locator("[data-reading]")).toHaveCount(1);
  await page.evaluate(() => window.dispatchEvent(new Event("beforeprint")));
  await page.emulateMedia({ media: "print" });
  await expect(page.locator("[data-reading] details")).toHaveAttribute(
    "open",
    "",
  );
  await expect(
    page.getByRole("heading", { name: "Choose case studies" }),
  ).toBeHidden();
  await page.evaluate(() => window.dispatchEvent(new Event("afterprint")));
  await page.emulateMedia({ media: "screen" });
});

test("the study matrix filters and opens a matching reading list", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto("/insights/#study-matrix");
  const matrix = page.locator("#study-matrix");
  await matrix
    .getByRole("button", { name: "Technologies", exact: true })
    .click();
  await matrix
    .getByRole("checkbox", { name: "Only rows shared by several studies" })
    .check();
  await expect(matrix.locator("tbody tr")).toHaveCount(2);
  await matrix.getByLabel("Filter matrix rows").fill("nothing-matches");
  await expect(matrix.getByText(/No rows match these filters/)).toBeVisible();
  await matrix.getByRole("button", { name: "Reset matrix" }).click();
  await expect(
    matrix.getByRole("button", { name: "Districts", exact: true }),
  ).toHaveAttribute("aria-pressed", "true");
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
  await matrix
    .getByRole("link", {
      name: "Reading list for Systems Architecture: 3 studies",
    })
    .click();
  await expect(page.locator("[data-reading]")).toHaveCount(3);
});

test("advanced search opens matching studies as a reading list", async ({
  page,
}) => {
  await page.goto("/search/");
  await page.getByText("Advanced search", { exact: true }).click();
  await page.getByRole("button", { name: "type:work shopify" }).click();
  const results = page.locator(".search-result");
  await expect(results.first()).toBeVisible();
  await page.getByRole("link", { name: /Read matching case studies/ }).click();
  await expect(page).toHaveURL(/\/collection\/\?studies=/);
  await expect(page.locator("[data-reading]").first()).toBeVisible();
});

test("labs show additional synthetic views and hide withheld intervals", async ({
  page,
}) => {
  await page.goto("/labs/architecture/");
  await page.getByText("Explore a temporary traffic burst").click();
  await expect(page.getByText(/Peak queue: 80 requests/)).toBeVisible();
  await page.getByLabel("Burst duration in seconds").fill("");
  await expect(
    page.getByText("Enter burst settings within the ranges shown."),
  ).toBeVisible();

  await page.goto("/labs/experimentation/");
  const interval = page.locator("figure").filter({
    hasText: "Synthetic 95% confidence interval",
  });
  await expect(interval).toBeVisible();
  await page.getByLabel("Result was read before the planned end").check();
  await expect(interval).toHaveCount(0);
  await page.getByText("Estimate experiment duration").click();
  await expect(
    page.getByRole("table", {
      name: "Synthetic duration by detectable difference",
    }),
  ).toBeVisible();

  await page.goto("/labs/automation/");
  await page.getByText("Explore retry delays").click();
  await expect(page.getByText(/Total retry delay: 1 seconds/)).toBeVisible();
  await page.getByLabel("Action is idempotent").uncheck();
  await expect(
    page.getByText("This trace makes no retries, so there is no retry delay."),
  ).toBeVisible();
});

test("reading lists remain readable without JavaScript", async ({
  browser,
}) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto("http://127.0.0.1:4173/collection/");
  await expect(page.locator("[data-reading]")).toHaveCount(3);
  await expect(
    page.getByRole("heading", { name: "Choose case studies" }),
  ).toBeHidden();
  await page.goto("http://127.0.0.1:4173/insights/");
  await expect(page.locator("#study-matrix table")).toBeVisible();
  await context.close();
});
