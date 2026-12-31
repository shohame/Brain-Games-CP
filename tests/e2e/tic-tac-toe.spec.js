import { test, expect } from "@playwright/test";

test("plays a local win and restarts", async ({ page }) => {
  await page.goto("/games/001-tic-tac-toe/");
  await page.selectOption("#mode", "local");
  for (const index of [0, 3, 1, 4, 2]) {
    await page.locator(`[data-index="${index}"]`).click();
  }
  await expect(page.locator("#status")).toHaveText("X wins!");
  await expect(page.locator('[data-index="8"]')).toBeDisabled();
  await page.click("#restart");
  await expect(page.locator("#status")).toHaveText("X's turn");
  await expect(page.locator(".cell[data-symbol='']")).toHaveCount(9);
});

test("supports Hebrew and mobile layout", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 667 });
  await page.goto("/games/001-tic-tac-toe/");
  await page.selectOption("#language-select", "he");
  await expect(page.locator("html")).toHaveAttribute("lang", "he");
  await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
  await expect(page.locator("#status")).toBeVisible();
  await expect(page.locator(".board")).toBeVisible();
});
