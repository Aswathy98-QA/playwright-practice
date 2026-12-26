const { test, expect } = require("../fixtures");
const { LoginPage } = require("../pages/LoginPage");

test("two contexts do not share login", async ({ browser }) => {
  const contextA = await browser.newContext();
  const pageA = await contextA.newPage();
  const loginA = new LoginPage(pageA);

  await loginA.goto();
  await loginA.login("standard_user", "secret_sauce");
  await expect(pageA.getByText("Products")).toBeVisible();

  const contextB = await browser.newContext();
  const pageB = await contextB.newPage();

  await pageB.goto("https://www.saucedemo.com/inventory.html");

  await expect(
    pageB.getByRole("button", { name: "Login" })
  ).toBeVisible();

  await contextA.close();
  await contextB.close();
});

test("reuse login state and take screenshot", async ({ browser }) => {
  const authPath = "test-results/auth.json";

  const loginContext = await browser.newContext();
  const loginPageObject = new LoginPage(await loginContext.newPage());

  await loginPageObject.goto();
  await loginPageObject.login("standard_user", "secret_sauce");

  await loginContext.storageState({ path: authPath });
  await loginContext.close();

  const savedContext = await browser.newContext({
    storageState: authPath,
  });
  const page = await savedContext.newPage();

  await page.goto("https://www.saucedemo.com/inventory.html");
  await expect(page.getByText("Products")).toBeVisible();

  await page.screenshot({
    path: "test-results/products-page.png",
    fullPage: true,
  });

  await savedContext.close();
});

test("record a trace for debugging", async ({ browser }) => {
  const context = await browser.newContext();

  await context.tracing.start({
    screenshots: true,
    snapshots: true,
    sources: true,
  });

  const page = await context.newPage();
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.login("standard_user", "secret_sauce");

  await expect(page.getByText("Products")).toBeVisible();

  await context.tracing.stop({
    path: "test-results/day10-trace.zip",
  });

  await context.close();
});