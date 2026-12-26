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