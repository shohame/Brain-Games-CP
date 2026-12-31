import { test, expect } from "@playwright/test";

test("empty catalog homepage loads without external resources", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Choose a brain workout" })).toBeVisible();
  await expect(page.getByText("0 completed games", { exact: false }).first()).toBeVisible();
  await expect(page.getByText("No games published yet")).toBeVisible();
});

test("language and theme controls update the page", async ({ page }) => {
  await page.goto("/");
  await page.selectOption("#language-select", "he");
  await expect(page.locator("html")).toHaveAttribute("lang", "he");
  await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
  await page.selectOption("#theme-select", "dark");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
});
