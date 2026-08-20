import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

async function expectPageFitsViewport(page: Page) {
  const fitsViewport = await page.evaluate(
    () => document.documentElement.scrollWidth <= window.innerWidth,
  );

  expect(fitsViewport).toBe(true);
}

async function expectMastheadClearsTagline(page: Page) {
  const titleBox = await page.locator("header h1 a").boundingBox();
  const taglineBox = await page.locator("header h1 + p").boundingBox();

  expect(titleBox).not.toBeNull();
  expect(taglineBox).not.toBeNull();
  expect(taglineBox!.y).toBeGreaterThanOrEqual(titleBox!.y + titleBox!.height);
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
  await expectMastheadClearsTagline(page);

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
  await expectMastheadClearsTagline(page);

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

test("passes WCAG checks and supports keyboard and reduced-motion use", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");

  const accessibilityScan = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze();

  expect(accessibilityScan.violations).toEqual([]);

  const headingLevels = await page
    .locator("h1, h2, h3, h4, h5, h6")
    .evaluateAll((headings) =>
      headings.map((heading) => Number(heading.tagName.slice(1))),
    );

  expect(headingLevels[0]).toBe(1);
  expect(headingLevels.filter((level) => level === 1)).toHaveLength(1);
  headingLevels.slice(1).forEach((level, index) => {
    expect(level - headingLevels[index]).toBeLessThanOrEqual(1);
  });

  const imagesWithoutAltText = await page
    .locator("img")
    .evaluateAll(
      (images) =>
        images.filter((image) => !image.getAttribute("alt")?.trim()).length,
    );
  expect(imagesWithoutAltText).toBe(0);

  await page.keyboard.press("Tab");
  const skipLink = page.getByRole("link", {
    name: "Перейти к основному содержанию",
  });
  await expect(skipLink).toBeFocused();
  await expect(skipLink).toBeVisible();
  await page.keyboard.press("Enter");
  await expect(page.locator("#main-content")).toBeFocused();

  const reducedMotionDurations = await skipLink.evaluate((link) => {
    const styles = getComputedStyle(link);
    const toMilliseconds = (duration: string) => {
      const value = Number.parseFloat(duration);

      return duration.endsWith("ms") ? value : value * 1_000;
    };

    return [
      toMilliseconds(styles.animationDuration),
      toMilliseconds(styles.transitionDuration),
    ];
  });

  reducedMotionDurations.forEach((duration) => {
    expect(duration).toBeLessThanOrEqual(0.01);
  });
});
