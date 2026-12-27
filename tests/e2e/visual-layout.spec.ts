import { expect, test } from "@playwright/test";

for (const width of [320, 768, 1440]) {
  test(`profile introductions keep portraits contained at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 900 });
    for (const route of ["/about/", "/experience/", "/cv/"]) {
      await page.goto(route);
      const intro = page.locator(".page-mast");
      const portrait = intro.locator(".page-mast-portrait img");
      await expect(portrait).toBeVisible();
      const image = await portrait.boundingBox();
      const header = await intro.boundingBox();
      const title = await intro.locator("h1").boundingBox();
      expect(image).not.toBeNull();
      expect(header).not.toBeNull();
      expect(title).not.toBeNull();
      expect(image!.width).toBeLessThanOrEqual(208);
      expect(image!.y + image!.height).toBeLessThanOrEqual(
        header!.y + header!.height,
      );
      if (width >= 768) {
        expect(image!.x).toBeGreaterThan(title!.x + title!.width - 1);
      }
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= window.innerWidth,
        ),
      ).toBe(true);
    }
  });
}

test("laboratory illustrations lead to the corresponding interactive lab", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.locator("#labs .lab-illustration")).toHaveCount(3);
  await page
    .locator("#labs")
    .getByRole("link", { name: "Architecture" })
    .click();
  await expect(page).toHaveURL(/\/labs\/architecture\/$/);

  await page.goto("/labs/");
  await expect(page.locator("main .lab-illustration")).toHaveCount(3);
  await page
    .getByRole("heading", { name: "Automation", exact: true })
    .getByRole("link")
    .click();
  await expect(page).toHaveURL(/\/labs\/automation\/$/);

  await page.goto("/");
  await page
    .locator("#universe")
    .getByRole("link", { name: "Explore the 2D map" })
    .click();
  await expect(page).toHaveURL(/\/universe\/\?view=2d$/);
  await expect(
    page.getByRole("option", { name: "Engineering Core" }),
  ).toBeVisible();
});

test("reading progress follows scrolling and respects motion preferences", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/experience/");
  const progress = page.locator(".reading-progress");
  await expect(progress).toHaveAttribute("aria-hidden", "true");
  await expect(progress).toHaveCSS("display", "block");
  await page.evaluate(async () => {
    await document.fonts.ready;
    await new Promise<void>((resolve) =>
      requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
    );
  });
  await expect
    .poll(async () => {
      await page.evaluate(() =>
        window.scrollTo({
          top: document.documentElement.scrollHeight,
          behavior: "instant",
        }),
      );
      return progress.isVisible();
    })
    .toBe(true);
  await expect(progress).toBeVisible();
  await expect
    .poll(() =>
      progress.evaluate((node) => {
        const transform = getComputedStyle(node).transform;
        return transform === "none" ? 1 : new DOMMatrixReadOnly(transform).a;
      }),
    )
    .toBeGreaterThan(0.95);

  await page.getByRole("button", { name: "Pause motion" }).click();
  await expect(progress).toBeHidden();
  await page.getByRole("button", { name: "Play motion" }).click();
  await expect(progress).toBeVisible();

  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(progress).toBeHidden();
  await expect(page.locator(".career-role").first()).toBeVisible();
});

test("decorative page artwork is omitted from print", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/labs/");
  await expect(page.locator(".page-mast-art")).toBeVisible();
  await expect(page.locator(".page-mast-art")).toHaveAttribute(
    "aria-hidden",
    "true",
  );
  await page.emulateMedia({ media: "print" });
  await expect(page.locator(".page-mast-art")).toBeHidden();
  await expect(page.locator(".lab-illustration").first()).toBeHidden();
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
});
