const { test, expect } = require("../fixtures");

test.describe("Login with Page Object Model", () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test("valid login using LoginPage", async ({
    page,
    loginPage,
    productsPage,
  }) => {
    await loginPage.login("standard_user", "secret_sauce");

    await expect(page).toHaveURL(/inventory/);
    await expect(productsPage.title).toBeVisible();
  });

  test("wrong password using LoginPage", async ({ loginPage }) => {
    await loginPage.login("standard_user", "wrong_password");

    await expect(loginPage.errorMessage).toContainText(
      "Username and password do not match"
    );
  });
});

test("sorting using logged-in fixture", async ({
  loggedInPage,
  productsPage,
}) => {
  await expect(productsPage.title).toBeVisible();

  await productsPage.sortByPriceLowToHigh();

  const prices = await productsPage.getPrices();
  const sortedPrices = [...prices].sort((a, b) => a - b);

  expect(prices).toEqual(sortedPrices);
});