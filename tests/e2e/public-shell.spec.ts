import { expect, test } from "@playwright/test";

test("recruiter can read the public shell without invented history", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Name pending verification",
  );
  await expect(
    page.getByText("I engineer complex ideas into practical digital systems."),
  ).toBeVisible();
  await page.getByRole("link", { name: "View engineering work" }).click();
  await expect(page).toHaveURL(/\/projects\/?$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Engineering work",
  );
  await expect(page.getByText("No approved case studies yet.")).toBeVisible();

  await page
    .getByRole("navigation", { name: "Primary" })
    .getByRole("link", { name: "Experience" })
    .click();
  await expect(page).toHaveURL(/\/experience\/?$/);
  await expect(page.getByText("No verified roles yet.")).toBeVisible();

  await page
    .getByRole("navigation", { name: "Primary" })
    .getByRole("link", { name: "Capabilities" })
    .click();
  await expect(page).toHaveURL(/\/capabilities\/?$/);
  await expect(
    page.getByRole("heading", { name: "Systems Architecture" }),
  ).toBeVisible();

  await page
    .getByRole("navigation", { name: "Primary" })
    .getByRole("link", { name: "Contact" })
    .click();
  await expect(page).toHaveURL(/\/contact\/?$/);
  await expect(
    page.getByText("No public contact address is approved yet."),
  ).toBeVisible();
});

test("decision archive stays empty until a record is approved", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Open the decision archive" }).click();
  await expect(page).toHaveURL(/\/decisions\/?$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Decisions");
  await expect(
    page.getByText("No decision records are approved yet."),
  ).toBeVisible();
});

test("capability names link to a stable section", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Systems Architecture" }).click();
  await expect(page).toHaveURL(/\/capabilities\/#systems$/);
  await expect(page.locator("#systems")).toBeVisible();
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
  await expect(page.getByText("Synthetic data.")).toBeVisible();
  await expect(
    page.getByRole("row", { name: /Queue falls behind/ }),
  ).toContainText("No");
});

test("unknown addresses explain where to go", async ({ page }) => {
  await page.goto("/missing-page/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "This page is not on the site",
  );
  await page.getByRole("link", { name: "Home" }).click();
  await expect(page).toHaveURL(/\/$/);
});

test("skip link targets the main content", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  const skip = page.getByRole("link", { name: "Skip to content" });
  await expect(skip).toBeFocused();
  await skip.press("Enter");
  await expect(page.locator("#content")).toBeFocused();
});
