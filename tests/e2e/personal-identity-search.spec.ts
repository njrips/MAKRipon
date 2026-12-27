import { expect, test } from "@playwright/test";

test("public pages use the personal name and keep the universe accessible", async ({
  page,
}) => {
  for (const path of [
    "/",
    "/about/",
    "/projects/apparel-erp/",
    "/capabilities/core/",
    "/universe/",
  ]) {
    await page.goto(path);
    await expect(
      page
        .getByRole("banner")
        .getByRole("link", { name: "M.A.K. Ripon", exact: true }),
    ).toHaveAttribute("href", "/");
    await expect(
      page
        .locator("footer")
        .getByRole("link", { name: "M.A.K. Ripon", exact: true }),
    ).toHaveAttribute("href", "/");
    await expect(page.locator("main")).not.toContainText(/nexus/i);
  }
});

test("personal header fits narrow, tablet, and desktop screens", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/about/");
  for (const width of [320, 390, 480, 640, 768, 1024, 1100, 1280, 1440]) {
    await page.setViewportSize({ width, height: 850 });
    await expect
      .poll(async () =>
        page.evaluate(() => {
          const header = document.querySelector("body > header");
          if (!header) return false;
          const controls = [...header.querySelectorAll("a, button")]
            .map((element) => element.getBoundingClientRect())
            .filter((rect) => rect.width > 0 && rect.height > 0);
          const overlaps = controls.some((a, i) =>
            controls
              .slice(i + 1)
              .some(
                (b) =>
                  Math.min(a.right, b.right) - Math.max(a.left, b.left) > 1 &&
                  Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 1,
              ),
          );
          return (
            !overlaps &&
            document.documentElement.scrollWidth <=
              document.documentElement.clientWidth + 1 &&
            header.getBoundingClientRect().height <=
              Number.parseFloat(
                getComputedStyle(document.documentElement).scrollPaddingTop,
              )
          );
        }),
      )
      .toBe(true);
    await expect(
      page
        .getByRole("banner")
        .getByRole("link", { name: "Search", exact: true }),
    ).toBeVisible();
  }
});

test("search filters, suggestions, and history survive sharing", async ({
  page,
  context,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/search/");
  const input = page.getByLabel("Filter the published catalog");
  await input.fill("Shopify cart");
  await expect(page).toHaveURL(/q=Shopify/);
  const categories = page.getByRole("group", {
    name: "Filter search results by category",
  });
  await categories.getByRole("button", { name: /^Work/ }).click();
  await expect(page).toHaveURL(/type=Work/);
  await expect(
    page
      .getByRole("main")
      .getByRole("link", { name: /Experiments for SplitBase clients/ }),
  ).toBeVisible();

  await page.getByRole("button", { name: "Copy search link" }).click();
  await expect(page.getByText("Link copied.")).toBeVisible();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
    page.url(),
  );

  await page.reload();
  await expect(input).toHaveValue("Shopify cart");
  await expect(
    categories.getByRole("button", { name: /^Work/ }),
  ).toHaveAttribute("aria-pressed", "true");

  await page.goBack();
  await expect(
    categories.getByRole("button", { name: /^All/ }),
  ).toHaveAttribute("aria-pressed", "true");

  await input.fill("Laravle");
  await expect(page.getByText("No matching entry.")).toBeVisible();
  await page.getByRole("button", { name: "Search for “laravel”" }).click();
  await expect(input).toHaveValue("laravel");
  await expect(page.locator("main mark").first()).toBeVisible();

  await page.getByRole("button", { name: "Clear search" }).click();
  await expect(input).toHaveValue("");
  await expect(input).toBeFocused();
  await expect(page).toHaveURL(/\/search\/$/);
});

test("header search opens the palette and restores focus", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 850 });
  await page.goto("/about/");
  const trigger = page
    .getByRole("banner")
    .getByRole("link", { name: "Search", exact: true });
  await trigger.click();
  const dialog = page.getByRole("dialog", { name: "Find a page" });
  await expect(dialog).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();

  await trigger.click();
  await dialog.getByRole("combobox", { name: "Filter pages" }).fill("resume");
  await dialog.getByRole("link", { name: "Open full search" }).click();
  await expect(page).toHaveURL(/\/search\/\?q=resume$/);
  await expect(page.getByLabel("Filter the published catalog")).toHaveValue(
    "resume",
  );
});

test("search results open an earlier career role", async ({ page }) => {
  await page.goto("/search/?q=Egen&type=Experience");
  await page
    .getByRole("main")
    .getByRole("link", { name: /SEO Specialist, Egen Solutions/ })
    .click();
  await expect(page).toHaveURL(/\/experience\/#egen-solutions$/);
  await expect(page.locator("#egen-solutions")).toBeVisible();

  await page.goto("/cv/#egen-solutions");
  await expect(page.locator("#egen-solutions")).toBeVisible();
});

test("contact copies the published email and CV prepares for printing", async ({
  page,
  context,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/contact/");
  await page.getByRole("button", { name: "Copy email address" }).click();
  await expect(page.getByText("Email address copied.")).toBeVisible();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
    "njrips@gmail.com",
  );

  await page.goto("/cv/");
  await expect(page.getByRole("button", { name: "Print CV" })).toBeVisible();
  await page.evaluate(() => window.dispatchEvent(new Event("beforeprint")));
  await expect(page.locator("details.earlier-career")).toHaveAttribute(
    "open",
    "",
  );
  await page.evaluate(() => window.dispatchEvent(new Event("afterprint")));
  await expect(page.locator("details.earlier-career")).not.toHaveAttribute(
    "open",
    "",
  );
});

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("search remains reachable and lists published content", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 850 });
    await page.goto("/about/");
    await page
      .getByRole("banner")
      .getByRole("link", { name: "Search", exact: true })
      .click();
    await expect(page).toHaveURL(/\/search\/$/);
    await expect(
      page.getByRole("link", { name: /Apparel ERP Work/ }),
    ).toBeVisible();
  });
});
