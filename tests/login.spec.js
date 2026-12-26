const{ test, expect}=require('@playwright/test');
test('Successful login page', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.fill('#user-name', 'visual_user');
  await page.fill('#password', 'secret_sauce');
  await page.click('#login-button');
  await expect(page).toHaveURL(/inventory/);
  await expect(page.getByText("Products")).toBeVisible();
});
test('Invalid password login page', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.fill('#user-name', 'visual_user');
  await page.fill('#password', 'password');
  await page.click('#login-button');
  await expect(page.getByText(/Username and password do not match any user in this service/)).toBeVisible();
  await expect(page).toHaveURL(/www.saucedemo.com/);
  await expect(page.getByRole("button", { name: "Login" })).toBeVisible();

})
test('Invalid user login page', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.fill('#user-name', 'admin_user');
  await page.fill('#password', 'secret_sauce');
  await page.click('#login-button');
  await expect(page.getByText(/Username and password do not match any user in this service/)).toBeVisible();
  await expect(page).toHaveURL(/www.saucedemo.com/);
  await expect(page.getByRole("button", { name: "Login" })).toBeVisible();

})
test('Invalid user and password  login page', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.fill('#user-name', 'admin_user');
  await page.fill('#password', 'Password');
  await page.click('#login-button');
  await expect(page.getByText(/Username and password do not match any user in this service/)).toBeVisible();
  await expect(page).toHaveURL(/www.saucedemo.com/);
  await expect(page.getByRole("button", { name: "Login" })).toBeVisible();

})
test("empty username shows required error", async ({ page }) => {
  await page.goto("https://www.saucedemo.com/");
  await page.getByPlaceholder("Password").fill("secret_sauce");
  await page.getByRole("button", { name: "Login" }).click();
  await expect(page.getByText(/Username is required/)).toBeVisible();
  await expect(page.getByRole("button", { name: "Login" })).toBeVisible();
});

test("locked out user cannot login", async ({ page }) => {
  await page.goto("https://www.saucedemo.com/");
  await page.getByPlaceholder("Username").fill("locked_out_user");
  await page.getByPlaceholder("Password").fill("secret_sauce");
  await page.getByRole("button", { name: "Login" }).click();
  await expect(page.getByText(/Sorry, this user has been locked out/)).toBeVisible();
});

test("logout returns to login page", async ({ page }) => {
  await page.goto("https://www.saucedemo.com/");
  await page.getByPlaceholder("Username").fill("standard_user");
  await page.getByPlaceholder("Password").fill("secret_sauce");
  await page.getByRole("button", { name: "Login" }).click();
  await expect(page.getByText("Products")).toBeVisible();
  await page.locator("#react-burger-menu-btn").click();
  await page.locator("#logout_sidebar_link").click();
  await expect(page.getByRole("button", { name: "Login" })).toBeVisible();
});