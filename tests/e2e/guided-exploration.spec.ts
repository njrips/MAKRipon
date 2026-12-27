import { readFile } from "node:fs/promises";
import { expect, test } from "@playwright/test";

test("guided tours move through pages and can be exited", async ({ page }) => {
  await page.goto("/guide/");
  await page
    .getByRole("link", { name: "Start tour: Quick career overview" })
    .click();
  await expect(page).toHaveURL(/\/about\/\?guide=recruiter\.1$/);
  const tour = page.getByRole("navigation", {
    name: "Guided tour",
    exact: true,
  });
  await expect(tour).toContainText("Stop 1 of 5");
  await tour.getByRole("link", { name: "Next: Career history" }).click();
  await expect(page).toHaveURL(/\/experience\/\?guide=recruiter\.2$/);
  await expect(tour).toContainText("Stop 2 of 5");

  await page
    .getByRole("searchbox", { name: "Search career history" })
    .fill("EchoLogyx");
  await expect(page).toHaveURL(/guide=recruiter\.2/);
  await expect(tour).toBeVisible();

  await tour.getByText("All stops in this tour").click();
  await tour.getByRole("link", { name: /Contact/ }).click();
  await expect(tour).toContainText("Stop 5 of 5");
  await tour.getByRole("link", { name: "Finish tour" }).click();
  await expect(page).toHaveURL(/\/guide\/#recruiter$/);

  await page.goto("/about/?guide=recruiter.1");
  await tour.getByText("All stops in this tour").click();
  await tour.getByRole("button", { name: "Exit tour" }).click();
  await expect(tour).toHaveCount(0);
  await expect(page).toHaveURL(/\/about\/$/);

  await page.goto("/contact/?guide=recruiter.1");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(tour).toHaveCount(0);
});

test("every guided stop resolves to its page and section", async ({ page }) => {
  await page.goto("/guide/");
  const hrefs = await page
    .locator('main ol a[href*="guide="]')
    .evaluateAll((links) =>
      links.map((link) => link.getAttribute("href") ?? ""),
    );
  expect(hrefs.length).toBeGreaterThan(15);
  for (const href of hrefs) {
    const response = await page.goto(href);
    expect(response?.ok(), href).toBe(true);
    await expect(
      page.getByRole("navigation", { name: "Guided tour", exact: true }),
    ).toBeVisible();
    const hash = new URL(href, "https://makripon.com").hash.slice(1);
    if (hash) await expect(page.locator(`[id="${hash}"]`)).toHaveCount(1);
  }
});

test("project timeline and export follow the active filters", async ({
  page,
}) => {
  await page.goto("/projects/?filter=systems");
  const layout = page.getByRole("group", { name: "Project layout" });
  await layout.getByRole("button", { name: "Timeline" }).click();
  await expect(page).toHaveURL(/layout=timeline/);
  await expect(
    page.getByRole("heading", { name: "2015-09 — 2021-07" }),
  ).toBeVisible();
  await expect(page.locator("[data-study]")).toHaveCount(3);

  const pending = page.waitForEvent("download");
  await page
    .getByRole("button", { name: "Download displayed studies" })
    .click();
  const path = await (await pending).path();
  const text = await readFile(path!, "utf8");
  expect(text).toContain("Apparel ERP");
  expect(text).not.toContain("Sazoo shoe store");

  await page.reload();
  await expect(
    layout.getByRole("button", { name: "Timeline" }),
  ).toHaveAttribute("aria-pressed", "true");

  await page.goto("/projects/?filter=commerce&q=Apparel");
  await page
    .getByRole("button", { name: /Remove district filter \(1 study\)/ })
    .click();
  await expect(page.locator('[data-study="apparel-erp"]')).toBeVisible();
});

test("labs import reports, export CSV, and undo changes", async ({ page }) => {
  await page.goto("/labs/architecture/?guide=technical.5");
  const lab = page.locator("#interactive-architecture");
  const workers = lab.getByLabel("Workers", { exact: true });
  await lab.getByRole("button", { name: "Queue falls behind" }).click();
  await expect(lab.getByLabel("Service per worker")).toHaveValue("4");

  const pending = page.waitForEvent("download");
  await lab.getByRole("button", { name: "Download report" }).click();
  const report = await readFile((await (await pending).path())!);

  await lab.getByRole("button", { name: "Reset scenario" }).click();
  await expect(lab.getByLabel("Service per worker")).toHaveValue("12");
  await lab.getByRole("button", { name: "Undo", exact: true }).click();
  await expect(lab.getByLabel("Service per worker")).toHaveValue("4");
  await lab.getByRole("button", { name: "Redo", exact: true }).click();
  await expect(lab.getByLabel("Service per worker")).toHaveValue("12");

  await lab.getByText("Import a report or export a spreadsheet").click();
  const input = lab.locator('input[type="file"]');
  await input.setInputFiles({
    name: "report.json",
    mimeType: "application/json",
    buffer: report,
  });
  await expect(lab.getByLabel("Service per worker")).toHaveValue("4");
  await expect(page).toHaveURL(/guide=technical\.5/);

  await input.setInputFiles({
    name: "bad.json",
    mimeType: "application/json",
    buffer: Buffer.from("{bad"),
  });
  await expect(lab.getByRole("alert")).toContainText(
    "The current scenario is unchanged.",
  );
  await expect(lab.getByLabel("Service per worker")).toHaveValue("4");

  const csvDownload = page.waitForEvent("download");
  await lab.getByRole("button", { name: "Download CSV" }).click();
  const csv = await readFile((await (await csvDownload).path())!, "utf8");
  expect(csv).toContain("Synthetic educational model");

  await lab.getByText("Explore changes in traffic").click();
  await lab.getByRole("button", { name: "Use minimum workers" }).click();
  await expect(workers).toHaveValue("3");
});

test("other labs keep and compare synthetic scenarios", async ({ page }) => {
  await page.goto("/labs/automation/");
  const lab = page.locator("#interactive-automation");
  await lab.getByText("Compare synthetic scenarios").click();
  await lab.getByRole("button", { name: "Keep current scenario" }).click();
  const approval = lab.getByLabel("Requires approval");
  await approval.uncheck();
  const table = lab.getByRole("table", {
    name: "Synthetic scenario comparison",
  });
  await expect(
    table.getByRole("row", { name: /Requires approval/ }),
  ).toContainText("changed");
  await lab.getByRole("button", { name: "Restore kept scenario" }).click();
  await expect(approval).toBeChecked();
});

test("search, contact, and decisions offer further paths", async ({ page }) => {
  await page.goto("/search/?q=Apparel%20nonexistentword");
  await expect(
    page.getByRole("heading", {
      name: "Entries matching some of your words",
    }),
  ).toBeVisible();

  await page.goto("/contact/");
  await expect(
    page.getByRole("link", {
      name: "Write an email about a role or interview",
    }),
  ).toHaveAttribute(
    "href",
    "mailto:njrips@gmail.com?subject=Role%20or%20interview",
  );

  await page.goto("/decisions/");
  await expect(
    page.getByText("No decision records are approved yet."),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Apparel ERP", exact: true }),
  ).toHaveAttribute("href", "/projects/apparel-erp/#study-implementation");
});

test.describe("guided tours without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("lists tours and the site directory", async ({ page }) => {
    await page.goto("/guide/");
    await expect(
      page.getByRole("heading", { name: "Guided tours", level: 1 }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Site directory" }),
    ).toBeVisible();
    await page
      .getByRole("link", { name: "Start tour: Quick career overview" })
      .click();
    await expect(page).toHaveURL(/\/about\/\?guide=recruiter\.1$/);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  });
});
