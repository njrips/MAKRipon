import { expect, test } from "@playwright/test";

test("homepage filters studies and restores shared URL state", async ({
  page,
}) => {
  await page.goto("/");
  const work = page.locator("#work");
  const cards = work.locator("[data-study]");
  await expect(cards).toHaveCount(3);
  expect(
    await cards.evaluateAll((nodes) =>
      nodes.map((node) => node.getAttribute("data-study")),
    ),
  ).toEqual([
    "splitbase-client-experiments",
    "wubbleyou-experiments",
    "apparel-erp",
  ]);

  await work.getByRole("button", { name: "All studies (7)" }).click();
  await expect(cards).toHaveCount(7);
  await work.getByLabel("Filter by district").selectOption("commerce");
  await expect(cards).toHaveCount(2);
  await expect(page).toHaveURL(/filter=commerce/);

  await work.getByRole("button", { name: "Search and sort" }).click();
  await work.getByLabel("Search case studies").fill("Wubbleyou");
  await expect(cards).toHaveCount(1);
  await page.reload();
  await expect(cards).toHaveCount(1);
  await expect(work.getByLabel("Search case studies")).toHaveValue("Wubbleyou");

  await work.getByLabel("Search case studies").fill("no-such-study");
  await expect(
    work.getByText("No published study matches these filters."),
  ).toBeVisible();
  await work.getByRole("button", { name: "Reset filters" }).click();
  await expect(cards).toHaveCount(3);

  await page.goto("/?district=missing&filter=unknown&layer=bad");
  await expect(cards).toHaveCount(3);
  await expect(
    page.locator("#universe-district-panel").getByRole("heading", {
      name: "Engineering Core",
    }),
  ).toBeVisible();
});

test("case studies and the Universe map connect in both directions", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/?work=all");
  const work = page.locator("#work");
  const map = page.locator("#universe-map");
  const panel = page.locator("#universe-district-panel");

  await work
    .getByRole("button", {
      name: "Show in Product Engineering: Doctor registration and certification",
    })
    .click();
  await expect(panel).toBeFocused();
  await expect(
    panel.getByRole("heading", { name: "Product Engineering" }),
  ).toBeVisible();
  await expect(map.getByText(/Highlighting/)).toContainText(
    "Doctor registration and certification",
  );
  await expect(panel.locator('[data-highlighted="true"]')).toContainText(
    "Doctor registration and certification",
  );

  await panel.getByRole("button", { name: "Show these studies above" }).click();
  await expect(page.locator("#work-heading")).toBeFocused();
  await expect(work.locator("[data-study]")).toHaveCount(3);

  const commerce = map.getByRole("button", {
    name: /^Commerce & Experimentation/,
  });
  await commerce.click();
  await map.getByRole("button", { name: /^Systems Architecture/ }).hover();
  await expect(commerce).toHaveAttribute("aria-pressed", "true");
  await expect(
    panel.getByRole("heading", { name: "Commerce & Experimentation" }),
  ).toBeVisible();

  await commerce.focus();
  await page.keyboard.press("ArrowRight");
  await expect(
    map.getByRole("button", { name: /^Automation & Intelligence/ }),
  ).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(panel.getByText(/Lab only\./)).toBeVisible();

  await map.getByRole("button", { name: "Capabilities", exact: true }).click();
  await expect(panel.getByText("Technologies in the record")).toBeVisible();
  await map.getByRole("button", { name: "Labs and records" }).click();
  await expect(panel.getByText(/This lab uses synthetic data/)).toBeVisible();

  await map.getByRole("button", { name: "List", exact: true }).click();
  await expect(map.getByRole("listitem").getByRole("heading")).toHaveCount(6);
  await map.getByRole("button", { name: "Map", exact: true }).click();

  await map.getByRole("button", { name: "Start district tour" }).click();
  await expect(map.getByText(/Tour stop 1 of 6/)).toBeVisible();
  await map.getByRole("button", { name: "Next stop" }).click();
  await expect(map.getByText(/Tour stop 2 of 6/)).toBeVisible();
  await map.getByRole("button", { name: "End tour" }).click();

  await expect(
    panel.getByRole("link", { name: "Enter the Universe here" }),
  ).toHaveAttribute("href", "/universe/#systems");
  await panel.getByRole("link", { name: "Enter the Universe here" }).click();
  const record = page.getByRole("region", { name: "District record" });
  await expect(
    record.getByRole("heading", { name: "Systems Architecture" }),
  ).toBeVisible();
  await expect(
    record.getByRole("link", { name: "Apparel ERP", exact: true }),
  ).toHaveAttribute("href", "/projects/apparel-erp/");
  await record
    .getByRole("link", { name: "Return to the homepage map" })
    .click();
  await expect(page).toHaveURL(/\/\?district=systems#universe-map$/);
  await expect(
    page.locator("#universe-district-panel").getByRole("heading", {
      name: "Systems Architecture",
    }),
  ).toBeVisible();
});

test("preview and comparison dialogs support keyboard dismissal", async ({
  page,
}) => {
  await page.goto("/");
  const work = page.locator("#work");
  const preview = work.getByRole("button", { name: "Preview Apparel ERP" });
  await preview.click();
  const dialog = page.getByRole("dialog", { name: "Apparel ERP" });
  await expect(dialog).toBeVisible();
  await expect(
    dialog.getByRole("heading", { name: "Individual contribution" }),
  ).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(preview).toBeFocused();

  await work.getByRole("button", { name: "Compare Apparel ERP" }).click();
  const tray = work.getByRole("region", { name: "Comparison selection" });
  await expect(
    tray.getByRole("button", { name: "Compare selected" }),
  ).toBeDisabled();
  await work
    .getByRole("button", { name: "Compare A/B tests for Wubbleyou" })
    .click();
  await tray.getByRole("button", { name: "Compare selected" }).click();
  const comparison = page.getByRole("dialog", { name: "Compare case studies" });
  await expect(comparison).toBeVisible();
  await expect(comparison.getByRole("table")).toContainText("Apparel ERP");
  await comparison
    .getByLabel("Add a study to compare")
    .selectOption("splitbase-client-experiments");
  await expect(comparison.getByRole("columnheader")).toHaveCount(4);
  await comparison.getByRole("button", { name: "Close" }).click();
  await expect(comparison).toBeHidden();

  await page.setViewportSize({ width: 320, height: 800 });
  await tray.getByRole("button", { name: "Compare selected" }).click();
  await expect(comparison.getByRole("table")).toBeHidden();
  await expect(
    comparison.getByRole("heading", { name: "Apparel ERP" }),
  ).toBeVisible();
  const overflow = await comparison.evaluate(
    (node) => node.scrollWidth - node.clientWidth,
  );
  expect(overflow).toBeLessThanOrEqual(1);
  await comparison.getByRole("button", { name: "Close" }).click();
  await tray.getByRole("button", { name: "Clear comparison" }).click();
  await expect(tray).toBeHidden();
});

test("project index searches, sorts, and switches layouts", async ({
  page,
}) => {
  await page.goto("/projects/?filter=systems&tool=zend");
  const main = page.getByRole("main");
  await expect(main.locator("[data-study]")).toHaveCount(1);
  await expect(main.locator("[data-study]")).toHaveAttribute(
    "data-study",
    "doctor-registration",
  );
  await main.getByRole("button", { name: "Reset filters" }).click();
  await expect(main.locator("[data-study]")).toHaveCount(7);
  await main.getByLabel("Sort by").selectOption("oldest");
  await expect(main.locator("[data-study]").first()).toHaveAttribute(
    "data-study",
    "doctor-registration",
  );
  await main.getByRole("button", { name: "Cards", exact: true }).click();
  await expect(main.locator(".portfolio-card")).toHaveCount(7);
  const art = await main
    .locator("[data-project-art]")
    .evaluateAll((nodes) =>
      nodes.map((node) => node.querySelector("svg")?.innerHTML ?? ""),
    );
  expect(new Set(art).size).toBe(7);
});

test("case study presents published details and groups missing ones", async ({
  page,
}) => {
  await page.goto("/projects/splitbase-client-experiments/");
  await expect(
    page.getByRole("heading", { name: "At a glance" }),
  ).toBeVisible();
  await expect(
    page.locator("#study-unpublished").getByRole("heading", {
      name: "Constraints",
    }),
  ).toBeVisible();
  await expect(
    page.getByText("The published record does not contain that detail."),
  ).toHaveCount(0);
  await expect(
    page.getByRole("heading", { name: "Separate demonstration" }),
  ).toBeVisible();
  await page.getByRole("link", { name: /Show on homepage map/ }).click();
  await expect(page).toHaveURL(
    /district=commerce&study=splitbase-client-experiments#universe-map$/,
  );
});

test("connected portfolio sections fit narrow and wide screens", async ({
  page,
}) => {
  for (const width of [320, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    for (const path of [
      "/",
      "/projects/",
      "/projects/doctor-registration/",
      "/capabilities/automation/",
    ]) {
      await page.goto(path);
      const overflow = await page.evaluate(
        () =>
          document.documentElement.scrollWidth -
          document.documentElement.clientWidth,
      );
      expect(overflow, `${path} at ${width}px`).toBeLessThanOrEqual(1);
    }
  }
  await page.setViewportSize({ width: 320, height: 900 });
  await page.goto("/");
  const height = await page
    .locator("#work")
    .evaluate((node) => node.getBoundingClientRect().height);
  expect(height).toBeLessThan(2018);
});

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("keeps studies, districts, and contents reachable", async ({ page }) => {
    await page.goto("/");
    await expect(
      page
        .locator("#work")
        .getByRole("link", {
          name: "Apparel ERP",
          exact: true,
        })
        .first(),
    ).toBeVisible();
    await expect(
      page.locator("#universe-map").getByRole("link", {
        name: "Open district",
      }),
    ).toBeVisible();
    await page.setViewportSize({ width: 390, height: 844 });
    const summary = page
      .getByRole("navigation", { name: "On this page" })
      .locator("summary");
    await summary.click();
    await expect(
      page
        .getByRole("navigation", { name: "On this page" })
        .getByRole("link", { name: "Explore the Engineering Universe" }),
    ).toBeVisible();
    await page.goto("/projects/");
    await expect(
      page.getByRole("main").getByRole("link", {
        name: "Apparel ERP",
        exact: true,
      }),
    ).toBeVisible();
  });
});
