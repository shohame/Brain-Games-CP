import { test, expect } from "@playwright/test";

test("populated catalog homepage loads with playable game links", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Choose a brain workout" })).toBeVisible();
  await expect(page.getByText("21 completed games", { exact: false }).first()).toBeVisible();
  await expect(page.locator('a.game-card-link[href="./games/001-tic-tac-toe/index.html"]')).toBeVisible();
  const connectFourLink = page.locator('a.game-card-link[href="./games/002-connect-four/index.html"]');
  await expect(connectFourLink).toBeVisible();
  await expect(page.locator('a.game-card-link[href="./games/003-tower-of-hanoi/index.html"]')).toBeVisible();
  await expect(page.locator('a.game-card-link[href="./games/004-river-crossing/index.html"]')).toBeVisible();
  await expect(page.locator('a.game-card-link[href="./games/005-checkers/index.html"]')).toBeVisible();
  await expect(page.locator('a.game-card-link[href="./games/006-chess/index.html"]')).toBeVisible();
  await expect(page.locator('a.game-card-link[href="./games/007-reversi/index.html"]')).toBeVisible();
  await expect(page.locator('a.game-card-link[href="./games/008-gomoku/index.html"]')).toBeVisible();
  await expect(page.locator('a.game-card-link[href="./games/009-nine-mens-morris/index.html"]')).toBeVisible();
  await expect(page.locator('a.game-card-link[href="./games/010-three-mens-morris/index.html"]')).toBeVisible();
  await expect(page.locator('a.game-card-link[href="./games/011-hex/index.html"]')).toBeVisible();
  await expect(page.locator('a.game-card-link[href="./games/012-dots-and-boxes/index.html"]')).toBeVisible();
  await expect(page.locator('a.game-card-link[href="./games/013-maze-race/index.html"]')).toBeVisible();
  await expect(page.locator('a.game-card-link[href="./games/014-oware/index.html"]')).toBeVisible();
  await expect(page.locator('a.game-card-link[href="./games/015-kalah/index.html"]')).toBeVisible();
  await expect(page.locator('a.game-card-link[href="./games/016-fanorona/index.html"]')).toBeVisible();
  await expect(page.locator('a.game-card-link[href="./games/017-alquerque/index.html"]')).toBeVisible();
  await expect(page.locator('a.game-card-link[href="./games/018-fox-and-geese/index.html"]')).toBeVisible();
  await expect(page.locator('a.game-card-link[href="./games/019-hare-and-hounds/index.html"]')).toBeVisible();
  await expect(page.locator('a.game-card-link[href="./games/020-konane/index.html"]')).toBeVisible();
  await expect(page.locator('a.game-card-link[href="./games/021-sudoku/index.html"]')).toBeVisible();
  await page.locator('a.game-card-link[href="./games/003-tower-of-hanoi/index.html"]').click();
  await expect(page).toHaveURL(/games\/003-tower-of-hanoi\/index\.html$/);
  await expect(page.getByRole("heading", { name: "Tower of Hanoi" })).toBeVisible();
  await page.goto("/");
  await page.locator('a.game-card-link[href="./games/002-connect-four/index.html"]').click();
  await expect(page).toHaveURL(/games\/002-connect-four\/index\.html$/);
  await expect(page.getByRole("heading", { name: "Four in a Row" })).toBeVisible();
  await page.goto("/");
  await page.locator('a.game-card-link[href="./games/001-tic-tac-toe/index.html"]').click();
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
