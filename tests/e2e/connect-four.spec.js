import { test, expect } from "@playwright/test";

test("plays a local win and restarts", async ({ page }) => {
  await page.goto("/games/002-connect-four/");
  await page.selectOption("#mode", "local");
  for (const column of [0, 6, 1, 6, 2, 6, 3]) {
    await page.locator(`.cell[data-column="${column}"]:not([disabled])`).first().click();
  }
  await expect(page.locator("#status")).toHaveText("Red wins!");
  await expect(page.locator(".cell").first()).toBeDisabled();
  await page.click("#restart");
  await expect(page.locator("#status")).toHaveText("Red's turn");
  await expect(page.locator('.cell[data-symbol=""]')).toHaveCount(42);
});

test("supports Hebrew and mobile layout", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 667 });
  await page.goto("/games/002-connect-four/");
  await page.selectOption("#language-select", "he");
  await expect(page.locator("html")).toHaveAttribute("lang", "he");
  await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
  await expect(page.locator("#status")).toBeVisible();
  await expect(page.locator(".board")).toBeVisible();
});
