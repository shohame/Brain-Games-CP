import{test,expect}from"@playwright/test";test("loads row",async({page})=>{await page.goto("/games/119-toads-and-frogs/");await expect(page.locator("#row button")).toHaveCount(5)});
