const { test, expect } = require("@playwright/test");
test("dropdown test" , async({page}) => {
    await page.goto("https://www.saucedemo.com/");
    await page.getByPlaceholder("Username").fill("standard_user");
    await page.getByPlaceholder("Password").fill("secret_sauce");
    await page.getByRole("button", { name: "Login" }).click();
    const sortDropdown = page.locator('[data-test="product-sort-container"]');
    await sortDropdown.selectOption("lohi");
    await expect(sortDropdown).toHaveValue("lohi");
    const priceTexts = await page.locator(".inventory_item_price").allTextContents();
    const prices = priceTexts.map((price) =>Number(price.replace("$", "")));
    const sortedPrices = [...prices].sort((a, b) => a - b);
    expect(prices).toEqual(sortedPrices);

})