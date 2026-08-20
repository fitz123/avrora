import { expect, test } from "@playwright/test";

test("serves the Aurora homepage shell", async ({ page }) => {
  await page.goto("/");

  await expect(page).toHaveTitle(/Аврора/);
  await expect(page.getByRole("main")).toBeVisible();
  await expect(
    page.getByRole("heading", { level: 1, name: "Аврора" }),
  ).toBeVisible();
});
