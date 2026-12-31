import { test, expect } from "@playwright/test";

test("solves three disks and restarts", async ({ page }) => {
  await page.goto("/games/003-tower-of-hanoi/");
  for (const [from, to] of [[0,2],[0,1],[2,1],[0,2],[1,0],[1,2],[0,2]]) {
    await page.locator(`[data-peg="${from}"]`).click();
    await page.locator(`[data-peg="${to}"]`).click();
  }
  await expect(page.locator("#status")).toContainText("Solved!");
  await expect(page.locator("#status")).toContainText("7");
  await page.click("#restart");
  await expect(page.locator("#status")).toContainText("0 / 7");
});

test("supports hint, Hebrew and mobile layout", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 667 });
  await page.goto("/games/003-tower-of-hanoi/");
  await page.click("#hint");
  await expect(page.locator("#status")).toContainText("Hint");
  await page.selectOption("#language-select", "he");
  await expect(page.locator("html")).toHaveAttribute("lang", "he");
  await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
  await expect(page.locator(".board")).toBeVisible();
});
