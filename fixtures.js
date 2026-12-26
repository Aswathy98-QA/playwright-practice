const { test: base, expect } = require("@playwright/test");
const { LoginPage } = require("./pages/LoginPage");
const { ProductsPage } = require("./pages/ProductsPage");

const test = base.extend({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  productsPage: async ({ page }, use) => {
    await use(new ProductsPage(page));
  },

  loggedInPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login("standard_user", "secret_sauce");

    await use(page);
  },
});

module.exports = { test, expect };