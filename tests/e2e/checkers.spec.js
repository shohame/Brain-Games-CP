import { test, expect } from "@playwright/test";

test("plays a local move and restarts", async ({ page }) => {
  await page.goto("/games/005-checkers/");
  await page.selectOption("#mode", "local");
  await page.locator('[data-index="17"]').click();
  await page.locator('[data-index="26"]').click();
  await expect(page.locator("#status")).toHaveText("Red's turn");
  await page.click("#restart");
  await expect(page.locator("#status")).toHaveText("Black's turn");
});

test("supports Hebrew and mobile layout", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 667 });
  await page.goto("/games/005-checkers/");
  await page.selectOption("#language-select", "he");
  await expect(page.locator("html")).toHaveAttribute("lang", "he");
  await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
  await expect(page.locator(".board")).toBeVisible();
});
