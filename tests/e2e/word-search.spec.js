import{test,expect}from"@playwright/test";test("loads grid",async({page})=>{await page.goto("/games/099-word-search/");await expect(page.locator("#grid button")).toHaveCount(10)});
