const { test, expect } = require("../fixtures");

test.describe("SauceDemo cart", () => {
  test("adds Sauce Labs Backpack to the cart", async ({
    loggedInPage,
    productsPage,
  }) => {
    await expect(productsPage.title).toBeVisible();

    await loggedInPage
      .locator('[data-test="add-to-cart-sauce-labs-backpack"]')
      .click();
    await expect(
      loggedInPage.locator('[data-test="shopping-cart-badge"]')
    ).toHaveText("1");

    await loggedInPage.locator(".shopping_cart_link").click();

    await expect(loggedInPage.getByText("Your Cart")).toBeVisible();
    await expect(
      loggedInPage.getByText("Sauce Labs Backpack", { exact: true })
    ).toBeVisible();
  });

  test("removes Sauce Labs Backpack from the cart", async ({
    loggedInPage,
    productsPage,
  }) => {
    const backpack = loggedInPage.getByText("Sauce Labs Backpack", {
      exact: true,
    });

    await expect(productsPage.title).toBeVisible();

    await loggedInPage
      .locator('[data-test="add-to-cart-sauce-labs-backpack"]')
      .click();
    await loggedInPage.locator(".shopping_cart_link").click();
    // Confirm the item is in the cart first, so the removal check means something.
    await expect(backpack).toBeVisible();

    await loggedInPage
      .locator('[data-test="remove-sauce-labs-backpack"]')
      .click();

    await expect(backpack).toBeHidden();
    await expect(
      loggedInPage.locator('[data-test="shopping-cart-badge"]')
    ).toHaveCount(0);

    await loggedInPage
      .getByRole("button", { name: "Continue Shopping" })
      .click();
    await expect(productsPage.title).toBeVisible();
  });
});
