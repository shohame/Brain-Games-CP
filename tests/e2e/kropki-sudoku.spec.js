import{test,expect}from"@playwright/test";test("loads grid",async({page})=>{await page.goto("/games/114-kropki-sudoku/");await expect(page.locator("#grid button")).toHaveCount(9)});
