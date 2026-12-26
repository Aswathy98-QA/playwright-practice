const { test, expect } = require("../fixtures");

test("mock fruit API response", async ({ page }) => {
  await page.route("*/**/api/v1/fruits", async (route) => {
    await route.fulfill({
      json: [{ name: "Strawberry", id: 21 }],
    });
  });

  await page.goto("https://demo.playwright.dev/api-mocking");

  await expect(page.getByText("Strawberry")).toBeVisible();
});

test("modify real API response", async ({ page }) => {
  await page.route("*/**/api/v1/fruits", async (route) => {
    const response = await route.fetch();
    const json = await response.json();

    json.push({ name: "Loquat", id: 100 });

await route.fulfill({ json });  });

  await page.goto("https://demo.playwright.dev/api-mocking");

await expect(page.getByText("Loquat", { exact: true })).toBeVisible({
  timeout: 10000,
});});

test("simple API GET check", async ({ request }) => {
  const response = await request.get(
    "https://jsonplaceholder.typicode.com/users/1"
  );

  expect(response.status()).toBe(200);
  expect(response.ok()).toBeTruthy();

  const user = await response.json();

  expect(user.id).toBe(1);
  expect(user.name).toBeTruthy();
  expect(user.email).toContain("@");
});

test("simple API POST check", async ({ request }) => {
  const response = await request.post(
    "https://jsonplaceholder.typicode.com/posts",
    {
      data: {
        title: "Aswathy Playwright practice",
        body: "Learning API testing",
        userId: 1,
      },
    }
  );

  expect(response.status()).toBe(201);

  const post = await response.json();

  expect(post.title).toBe("Aswathy Playwright practice");
  expect(post.userId).toBe(1);
});