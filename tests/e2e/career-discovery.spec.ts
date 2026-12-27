import { readFile } from "node:fs/promises";
import { expect, test } from "@playwright/test";

test("CV versions are shareable and downloadable", async ({
  page,
  context,
  request,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/cv/");
  const main = page.getByRole("main");
  const versions = main.getByRole("group", { name: "Choose a CV version" });
  await versions.getByRole("button", { name: "Full CV", exact: true }).click();
  await expect(page).toHaveURL(/\/cv\/\?version=full$/);
  await expect(main.locator("#egen-solutions")).toContainText(
    "Customized an MLM site",
  );
  await expect(
    main.getByRole("link", { name: "Download CV (PDF)" }),
  ).toHaveAttribute("href", "/cv-full.pdf");

  await versions
    .getByRole("button", { name: "Commerce & Experimentation" })
    .click();
  await expect(
    main.getByRole("heading", {
      name: "Case studies: Commerce & Experimentation",
    }),
  ).toBeVisible();
  await expect(
    main.getByRole("link", { name: "Apparel ERP", exact: true }),
  ).toHaveCount(0);

  await main.getByRole("button", { name: "Copy CV link" }).click();
  await expect(main.getByText("CV link copied.")).toBeVisible();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain(
    "/cv/?version=commerce",
  );

  const pending = page.waitForEvent("download");
  await main.getByRole("button", { name: "Download CV text" }).click();
  const file = await (await pending).path();
  const text = await readFile(file!, "utf8");
  expect(text).toContain("A/B tests for Wubbleyou");
  expect(text).not.toContain("Apparel ERP");

  await page.goBack();
  await expect(
    versions.getByRole("button", { name: "Full CV", exact: true }),
  ).toHaveAttribute("aria-pressed", "true");
  await page.reload();
  await expect(
    versions.getByRole("button", { name: "Full CV", exact: true }),
  ).toHaveAttribute("aria-pressed", "true");

  await main.getByText("All CV downloads").click();
  const links = main.locator("details a[href$='.pdf']");
  await expect(links).toHaveCount(6);
  for (const href of await links.evaluateAll((nodes) =>
    nodes.map((node) => node.getAttribute("href") ?? ""),
  )) {
    const response = await request.get(href);
    expect(response.ok()).toBe(true);
    expect((await response.body()).subarray(0, 5).toString()).toBe("%PDF-");
  }

  await page.goto("/cv/?version=invalid");
  await expect(
    versions.getByRole("button", { name: "Concise CV" }),
  ).toHaveAttribute("aria-pressed", "true");
});

test("career search filters roles and reveals linked roles", async ({
  page,
}) => {
  await page.goto("/experience/");
  const search = page.getByRole("searchbox", { name: "Search career history" });
  await search.fill("WordPress");
  await expect(page.locator("#egen-solutions")).toBeVisible();
  await expect(page.locator("#echologyx")).toBeHidden();
  await expect(page).toHaveURL(/career=WordPress/);

  await page.reload();
  await expect(search).toHaveValue("WordPress");
  await expect(page.locator("#echologyx")).toBeHidden();

  await page
    .getByRole("navigation", { name: "Career timeline" })
    .getByRole("link", { name: /EchoLogyx/ })
    .click();
  await expect(page.locator("#echologyx")).toBeVisible();
  await expect(search).toHaveValue("");

  await page.getByLabel("Filter by technology").selectOption("Ruby on Rails");
  await expect(page.locator("#soltechbd")).toBeVisible();
  await expect(page.locator("#jcl-group")).toBeHidden();

  await search.fill("zzzzzzzz");
  await expect(page.getByText(/No matching roles/)).toBeVisible();
  await page.getByRole("button", { name: "Clear filters" }).click();
  await expect(page.locator("#jcl-group")).toBeVisible();
});

test("insights filter evidence by status and text", async ({ page }) => {
  await page.goto("/insights/");
  const group = page.getByRole("group", {
    name: "Filter evidence lines by status",
  });
  await group.getByRole("button", { name: /Synthetic/ }).click();
  await expect(page.locator("#evidence-9")).toBeVisible();
  await expect(page.locator("#evidence-1")).toBeHidden();
  await page
    .getByRole("searchbox", { name: "Search evidence" })
    .fill("Shopify");
  await expect(page.getByText(/No matching evidence lines/)).toBeVisible();
  await group.getByRole("button", { name: /Self-reported/ }).click();
  await expect(page.locator("#evidence-5")).toBeVisible();
  await page.reload();
  await expect(
    page.getByRole("searchbox", { name: "Search evidence" }),
  ).toHaveValue("Shopify");
  await expect(page.locator("#evidence-5")).toBeVisible();
});

test("districts connect to other districts and focused CVs", async ({
  page,
}) => {
  await page.goto("/capabilities/systems/");
  const nav = page.getByRole("navigation", { name: "All districts" });
  await expect(nav.getByRole("link")).toHaveCount(6);
  await expect(
    nav.getByRole("link", { name: "Systems Architecture" }),
  ).toHaveAttribute("aria-current", "page");
  await nav.getByRole("link", { name: "Commerce & Experimentation" }).click();
  await expect(page).toHaveURL(/\/capabilities\/commerce\/$/);
  await expect(
    page.getByRole("region", { name: "Related career roles" }),
  ).toContainText("EchoLogyx LTD");
  await page.getByRole("link", { name: "Open the focused CV" }).click();
  await expect(page).toHaveURL(/\/cv\/\?version=commerce$/);
  await expect(
    page.getByRole("button", { name: "Commerce & Experimentation" }),
  ).toHaveAttribute("aria-pressed", "true");

  await page.goto("/capabilities/automation/");
  await expect(
    page.getByRole("link", { name: "Open the focused CV" }),
  ).toHaveCount(0);
  await page.getByRole("link", { name: "Open the 2D map here" }).click();
  await expect(page).toHaveURL(/\/universe\/\?view=2d#automation$/);
  await expect(page.getByRole("button", { name: "2D map" })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
});

test("search categories, sorting, and missing-page recovery work", async ({
  page,
}) => {
  await page.goto("/projects/apparel-erp-old/");
  await expect(
    page
      .getByRole("region", { name: "Pages you may be looking for" })
      .getByRole("link", { name: "Apparel ERP", exact: true }),
  ).toBeVisible();
  await page.getByLabel("Search the site").fill("Shopify");
  await page
    .getByRole("main")
    .getByRole("button", { name: "Search", exact: true })
    .click();
  await expect(page).toHaveURL(/\/search\/\?q=Shopify$/);

  await expect(page.getByLabel("Filter the published catalog")).toHaveValue(
    "Shopify",
  );
  await page.getByLabel("Sort results").selectOption("title");
  await expect(page).toHaveURL(/sort=title/);
  await page.reload();
  await expect(page.getByLabel("Sort results")).toHaveValue("title");

  await page.keyboard.press("Control+k");
  const dialog = page.getByRole("dialog");
  await dialog.getByRole("combobox", { name: "Filter pages" }).fill("Shopify");
  await dialog.getByLabel("Category").selectOption("Work");
  const results = dialog
    .getByRole("listbox", { name: "Matching pages" })
    .getByRole("option");
  await expect(results.first()).toContainText("Work");
  for (const option of await results.all()) {
    await expect(option).toContainText("Work");
  }
  await dialog.getByRole("link", { name: "Open full search" }).click();
  await expect(page).toHaveURL(/type=Work/);
});

test("contact card downloads public contact information", async ({ page }) => {
  await page.goto("/contact/");
  const pending = page.waitForEvent("download");
  await page.getByRole("button", { name: "Save contact card" }).click();
  const file = await (await pending).path();
  const card = await readFile(file!, "utf8");
  expect(card).toContain("BEGIN:VCARD");
  expect(card).toContain("njrips@gmail.com");
  expect(card).not.toContain("TEL:");
});

test("site motion pause holds the Universe camera", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/universe/?view=2d");
  const hold = page.getByRole("button", { name: "Hold the camera still" });
  await expect(hold).toHaveAttribute("aria-pressed", "false");
  await page.getByRole("button", { name: "Pause motion" }).click();
  await expect(hold).toHaveAttribute("aria-pressed", "true");
  await page.getByRole("button", { name: "Read the districts" }).click();
  await expect(page).toHaveURL(/#systems$/);
  await page.getByRole("button", { name: "Play motion" }).click();
  await expect(hold).toHaveAttribute("aria-pressed", "false");
});

test.describe("career pages without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("all CV downloads and published records remain available", async ({
    page,
  }) => {
    await page.goto("/cv/");
    await page.getByText("All CV downloads").click();
    await expect(
      page.getByRole("link", { name: "Full CV (PDF)" }),
    ).toHaveAttribute("href", "/cv-full.pdf");
    await page.goto("/experience/?career=Shopify");
    await expect(page.locator("#jcl-group")).toBeVisible();
    await page.goto("/insights/");
    await expect(page.locator("#evidence-1")).toBeVisible();
  });
});

test("optimized images load with responsive sources", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  for (const path of ["/", "/about/"]) {
    await page.goto(path);
    const images = page.locator('picture img[src^="/portraits/"]');
    expect(await images.count()).toBeGreaterThan(0);
    for (const image of await images.all()) {
      if (!(await image.isVisible())) continue;
      await image.scrollIntoViewIfNeeded();
      await expect
        .poll(() =>
          image.evaluate(
            (node: HTMLImageElement) =>
              node.complete && node.naturalWidth > 0 && node.currentSrc,
          ),
        )
        .toMatch(/\.webp$/);
    }
  }
});
