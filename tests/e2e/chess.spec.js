import { test, expect } from "@playwright/test";

test("plays an opening move and restarts", async ({ page }) => {
  await page.goto("/games/006-chess/");
  await page.selectOption("#mode", "local");
  await page.locator('[data-index="52"]').click();
  await page.locator('[data-index="36"]').click();
  await expect(page.locator("#status")).toHaveText("Black's turn");
  await page.click("#restart");
  await expect(page.locator("#status")).toHaveText("White's turn");
});

test("supports Hebrew and mobile layout", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 667 });
  await page.goto("/games/006-chess/");
  await page.selectOption("#language-select", "he");
  await expect(page.locator("html")).toHaveAttribute("lang", "he");
  await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
  await expect(page.locator(".board")).toBeVisible();
});
