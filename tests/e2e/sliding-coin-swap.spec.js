import{test,expect}from"@playwright/test";test("loads row",async({page})=>{await page.goto("/games/118-sliding-coin-swap/");await expect(page.locator("#row button")).toHaveCount(5)});
