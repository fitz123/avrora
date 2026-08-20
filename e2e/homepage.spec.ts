import { expect, test, type Page } from "@playwright/test";

async function expectPageFitsViewport(page: Page) {
  const fitsViewport = await page.evaluate(
    () => document.documentElement.scrollWidth <= window.innerWidth,
  );

  expect(fitsViewport).toBe(true);
}

test("renders the desktop editorial composition", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/");

  await expect(page).toHaveTitle(/Аврора/);
  await expect(
    page.getByRole("heading", { level: 1, name: "Аврора" }),
  ).toBeVisible();
  await expect(
    page.getByRole("navigation", { name: "Основные разделы" }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { level: 2, name: "Последние эфиры" }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { level: 2, name: "Восемь целей развития" }),
  ).toBeVisible();

  const leadBox = await page.locator('[data-story="lead"]').boundingBox();
  const supportingBox = await page
    .locator('[data-story="supporting"]')
    .first()
    .boundingBox();

  expect(leadBox).not.toBeNull();
  expect(supportingBox).not.toBeNull();
  expect(supportingBox!.x).toBeGreaterThan(leadBox!.x);
  await expectPageFitsViewport(page);
});

test("keeps the mobile masthead, sections and editorial order in view", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");

  await expect(
    page.getByRole("heading", { level: 1, name: "Аврора" }),
  ).toBeVisible();

  const primaryNavigation = page.getByRole("navigation", {
    name: "Основные разделы",
  });
  await expect(primaryNavigation.getByRole("link")).toHaveCount(3);
  await expect(
    page.getByRole("heading", { level: 2, name: "Последние эфиры" }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { level: 2, name: "Друзья и партнёры" }),
  ).toBeVisible();

  const leadBox = await page.locator('[data-story="lead"]').boundingBox();
  const supportingBox = await page
    .locator('[data-story="supporting"]')
    .first()
    .boundingBox();

  expect(leadBox).not.toBeNull();
  expect(supportingBox).not.toBeNull();
  expect(supportingBox!.y).toBeGreaterThan(leadBox!.y);
  await expectPageFitsViewport(page);
});
