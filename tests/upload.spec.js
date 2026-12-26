const { test, expect } = require("@playwright/test");
test("upload a file", async ({ page }) => {
  await page.goto("https://the-internet.herokuapp.com/upload");
  await page.locator("#file-upload").setInputFiles({name: "aswathy-upload.txt",mimeType: "text/plain",buffer: Buffer.from("Hello from Aswathy"),});
  await page.locator("#file-submit").click();
  await expect(page.getByText("File Uploaded!")).toBeVisible();
  await expect(page.locator("#uploaded-files")).toHaveText("aswathy-upload.txt");
});

test("upload and download the same file", async ({ page }) => {
  const fileName = `aswathy-${Date.now()}.txt`;
  await page.goto("https://the-internet.herokuapp.com/upload");
  await page.locator("#file-upload").setInputFiles({name: fileName,mimeType: "text/plain",buffer: Buffer.from("Download test"),});
  await page.locator("#file-submit").click();
  await expect(page.locator("#uploaded-files")).toHaveText(fileName);
  await page.goto("https://the-internet.herokuapp.com/download");
  const downloadPromise = page.waitForEvent("download");
  await page.getByRole("link", { name: fileName }).click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe(fileName);
  await download.saveAs(`test-results/${fileName}`);
});

test("read rows from a table", async ({ page }) => {
  await page.goto("https://the-internet.herokuapp.com/tables");
  const rows = page.locator("#table1 tbody tr");
  await expect(rows).toHaveCount(4);
  const doeRow = rows.filter({ hasText: "Doe" });
  await expect(doeRow).toContainText("jdoe@hotmail.com");
  await expect(doeRow).toContainText("$100.00");
});

test("auto-wait for dynamic content", async ({ page }) => {
  await page.goto("https://the-internet.herokuapp.com/dynamic_loading/1");
  await page.getByRole("button", { name: "Start" }).click();
  await expect(page.locator("#finish")).toHaveText("Hello World!");
});