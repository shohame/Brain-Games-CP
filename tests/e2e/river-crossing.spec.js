import { test, expect } from "@playwright/test";

test("solves the classic crossing and restarts", async ({ page }) => {
  await page.goto("/games/004-river-crossing/");
  for (const cargo of ["sheep", "", "wolf", "sheep", "carrot", "", "sheep"]) {
    await page.selectOption("#cargo", cargo);
    await page.click("#cross");
  }
  await expect(page.locator("#status")).toContainText("Everyone is across!");
  await page.click("#restart");
  await expect(page.locator("#status")).toContainText("Boat");
  await expect(page.locator("#undo")).toBeDisabled();
});

test("supports illegal feedback, hint, Hebrew and mobile", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 667 });
  await page.goto("/games/004-river-crossing/");
  await page.selectOption("#cargo", "wolf");
  await page.click("#cross");
  await expect(page.locator("#status")).toContainText("Unsafe");
  await page.click("#hint");
  await expect(page.locator("#status")).toContainText("Hint");
  await page.selectOption("#language-select", "he");
  await expect(page.locator("html")).toHaveAttribute("lang", "he");
  await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
  await expect(page.locator(".river")).toBeVisible();
});
