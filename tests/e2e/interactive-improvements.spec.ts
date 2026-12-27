import { readFile } from "node:fs/promises";
import { expect, test } from "@playwright/test";

test("architecture lab validates, compares, shares, downloads, and resets", async ({
  page,
  context,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/labs/architecture/");
  const lab = page.locator("#interactive-architecture");
  const arrivals = lab.getByLabel("Arrivals per second");
  await expect(arrivals).toHaveValue("10");
  await lab.getByRole("button", { name: "Save as comparison" }).click();
  await lab.getByRole("button", { name: "Queue falls behind" }).click();
  await expect(lab.getByText("Overloaded.")).toBeVisible();
  await expect(
    lab.getByRole("table", { name: /Saved scenario/ }),
  ).toBeVisible();

  await arrivals.fill("");
  await expect(arrivals).toHaveValue("");
  await expect(arrivals).toHaveAttribute("aria-invalid", "true");
  await expect(
    lab.getByRole("button", { name: "Download report" }),
  ).toBeDisabled();
  await arrivals.fill("20");
  await expect(arrivals).not.toHaveAttribute("aria-invalid", "true");

  await lab.getByRole("button", { name: "Copy scenario link" }).click();
  await expect(lab.getByText("Scenario link copied.")).toBeVisible();
  const copied = await page.evaluate(() => navigator.clipboard.readText());
  expect(copied).toContain("architecture.arrivals=20");

  const downloadPromise = page.waitForEvent("download");
  await lab.getByRole("button", { name: "Download report" }).click();
  const download = await downloadPromise;
  const path = await download.path();
  const report = JSON.parse(await readFile(path!, "utf8"));
  expect(report.synthetic).toBe(true);
  expect(report.inputs.arrivals).toBe("20");
  expect(report.result.backlogGrowthPerSecond).toBe(16);

  await page.goto(copied);
  await expect(arrivals).toHaveValue("20");
  await lab.getByRole("button", { name: "Reset scenario" }).click();
  await expect(arrivals).toHaveValue("10");
  await expect(page).toHaveURL(/\/labs\/architecture\/(#.*)?$/);
});

test("experiment and automation labs preserve independent scenarios", async ({
  page,
}) => {
  await page.goto("/labs/experimentation/");
  const planning = page.locator("#interactive-planning");
  const experiment = page.locator("#interactive-experiment");
  await expect(
    experiment.getByRole("heading", { name: "Planned size reached" }),
  ).toBeVisible();
  await planning.getByRole("button", { name: "Smaller difference" }).click();
  await experiment.getByLabel("Result was read before the planned end").check();
  await expect(
    experiment.getByRole("heading", { name: "Withheld" }),
  ).toBeVisible();
  await page.reload();
  await expect(planning.getByLabel("Detectable difference")).toHaveValue(
    "0.01",
  );
  await expect(
    experiment.getByRole("heading", { name: "Withheld" }),
  ).toBeVisible();

  await experiment.getByRole("button", { name: "Uneven assignment" }).click();
  await expect(
    experiment.getByRole("heading", { name: "Sample ratio mismatch" }),
  ).toBeVisible();
  await experiment.getByLabel("Control conversions").fill("1001");
  await expect(
    experiment.getByText(/conversions cannot exceed visitors/),
  ).toBeVisible();

  await page.goto("/labs/automation/");
  const automation = page.locator("#interactive-automation");
  await automation
    .getByRole("button", { name: "Unsafe action is not replayed" })
    .click();
  await expect(
    automation.locator("dl").getByText("Not replayed"),
  ).toBeVisible();
  await automation.getByRole("button", { name: "Next step" }).click();
  await expect(automation.getByText(/Step 2 of/)).toBeVisible();
  await automation.getByLabel("Retry bound").fill("999999");
  await expect(automation.getByLabel("Retry bound")).toHaveAttribute(
    "aria-invalid",
    "true",
  );
});

test("catalog connects entries to published work and reveals deep links", async ({
  page,
}) => {
  await page.goto("/capabilities/");
  const catalog = page.locator("#catalog");
  await catalog.getByLabel("Search the catalog").fill("Node.js");
  await expect(page).toHaveURL(/catalog=Node/);
  const node = catalog.locator("#node-js");
  await expect(
    node.getByRole("link", { name: "JCL Group", exact: true }),
  ).toHaveAttribute("href", "/experience/#jcl-group");
  await expect(node.getByText("Recorded for the wider role")).toBeVisible();

  await catalog.getByLabel("Search the catalog").fill("zzzz-no-match");
  await expect(
    catalog.getByText("No catalog entries match these filters."),
  ).toBeVisible();
  await page.evaluate(() => {
    window.location.hash = "shopify";
  });
  await expect(catalog.locator("#shopify")).toBeVisible();
  await catalog.getByRole("button", { name: /^Principles/ }).click();
  await expect(catalog.locator("#understand")).toBeVisible();
  await expect(catalog.locator("#shopify")).toHaveCount(0);
  await page.reload();
  await expect(
    catalog.getByRole("button", { name: /^Principles/ }),
  ).toHaveAttribute("aria-pressed", "true");
});

test("universe switches to a 2D map and navigates districts", async ({
  page,
}) => {
  await page.goto("/universe/?view=2d#systems");
  await expect(page.getByText("District map", { exact: true })).toBeVisible();
  await expect(page.locator(".district-stage canvas")).toHaveCount(0);
  await page.getByRole("button", { name: "Next district" }).click();
  await expect(page).toHaveURL(/view=2d#product$/);
  await expect(
    page
      .getByRole("region", { name: "District record" })
      .getByRole("heading", { name: "Product Engineering" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "3D scene" }).click();
  await expect(page).not.toHaveURL(/view=2d/);
  await page.goBack();
  await expect(page).toHaveURL(/view=2d#product$/);
  await expect(
    page.getByRole("button", { name: "2D map", exact: true }),
  ).toHaveAttribute("aria-pressed", "true");

  await page.getByRole("button", { name: "Read the districts" }).click();
  await expect(page).toHaveURL(/#systems$/, { timeout: 10000 });
  await page.getByRole("button", { name: "Stop" }).click();
});

test("portraits use responsive WebP images on every profile page", async ({
  page,
}) => {
  for (const path of ["/", "/about/", "/experience/", "/cv/"]) {
    await page.goto(path);
    const portrait = page.getByRole("img", {
      name: "Portrait of M.A.K. Ripon",
    });
    await portrait.scrollIntoViewIfNeeded();
    await expect
      .poll(() =>
        portrait.evaluate((image: HTMLImageElement) =>
          image.complete && image.naturalWidth > 0 ? image.currentSrc : "",
        ),
      )
      .toMatch(/\/portraits\/hero-\d+\.webp$/);
  }
});

test("a case study can be downloaded and its link copied", async ({
  page,
  context,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/projects/apparel-erp/");
  await page.getByRole("button", { name: "Copy case study link" }).click();
  await expect(page.getByText("Case study link copied.")).toBeVisible();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toMatch(
    /\/projects\/apparel-erp\/$/,
  );
  const pending = page.waitForEvent("download");
  await page.getByRole("button", { name: "Download case study" }).click();
  const download = await pending;
  expect(download.suggestedFilename()).toBe("apparel-erp.txt");
  const text = await readFile((await download.path())!, "utf8");
  expect(text).toContain("Apparel ERP");
  expect(text).toContain("CONTRIBUTION");
});

test("new interactive pages fit a narrow screen", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  for (const path of [
    "/labs/",
    "/labs/architecture/",
    "/labs/experimentation/",
    "/labs/automation/",
    "/capabilities/",
    "/universe/?view=2d",
    "/projects/apparel-erp/",
  ]) {
    await page.goto(path);
    await expect(page.locator("h1")).toBeVisible();
    const overflow = await page.evaluate(
      () =>
        document.documentElement.scrollWidth -
        document.documentElement.clientWidth,
    );
    expect(overflow, path).toBeLessThanOrEqual(1);
  }
});

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });
  test("catalog and worked examples remain readable", async ({ page }) => {
    await page.goto("/capabilities/");
    await expect(page.locator("#shopify")).toBeVisible();
    await expect(page.getByLabel("Search the catalog")).toBeHidden();
    await page.goto("/labs/architecture/");
    await expect(page.locator("#examples")).toBeVisible();
    await expect(
      page
        .locator("#interactive-architecture")
        .getByText(/Interactive controls need JavaScript/),
    ).toBeVisible();
  });
});
