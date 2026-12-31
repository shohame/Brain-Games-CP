import { test, expect } from "@playwright/test";

test("populated catalog homepage loads with a playable game link", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Choose a brain workout" })).toBeVisible();
  await expect(page.getByText("1 completed games", { exact: false }).first()).toBeVisible();
  const gameLink = page.locator('a.game-card-link[href="./games/001-tic-tac-toe/index.html"]');
  await expect(gameLink).toBeVisible();
  await gameLink.click();
  await expect(page).toHaveURL(/games\/001-tic-tac-toe\/index\.html$/);
  await expect(page.getByRole("heading", { name: "Tic Tac Toe" })).toBeVisible();
});

test("language and theme controls update the page", async ({ page }) => {
  await page.goto("/");
  await page.selectOption("#language-select", "he");
  await expect(page.locator("html")).toHaveAttribute("lang", "he");
  await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
  await page.selectOption("#theme-select", "dark");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
});
