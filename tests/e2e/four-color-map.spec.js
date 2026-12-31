import{test,expect}from"@playwright/test";test("loads map",async({page})=>{await page.goto("/games/115-four-color-map/");await expect(page.locator("#map button")).toHaveCount(6)});
