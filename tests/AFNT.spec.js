import{test, expect} from '@playwright/test';
test('alert test', async ({page})=> {
 await page. goto("https://the-internet.herokuapp.com/javascript_alerts");
let alertMessage = "";
page.once("dialog", async (dialog) => {alertMessage = dialog.message();await dialog.accept();});
await page.getByRole("button", { name: "Click for JS Alert" }).click();
expect(alertMessage).toBe("I am a JS Alert");await expect(page.locator("#result")).toHaveText("You successfully clicked an alert");
})
test("cancel JavaScript confirm", async ({ page }) => {
  await page.goto("https://the-internet.herokuapp.com/javascript_alerts");
  page.once("dialog", async (dialog) => {await dialog.dismiss();});
  await page.getByRole("button", { name: "Click for JS Confirm" }).click();
  await expect(page.locator("#result")).toHaveText("You clicked: Cancel");
});

test("enter text in JavaScript prompt", async ({ page }) => {
  await page.goto("https://the-internet.herokuapp.com/javascript_alerts");
  page.once("dialog", async (dialog) => {await dialog.accept("Aswathy");});
  await page.getByRole("button", { name: "Click for JS Prompt" }).click();
  await expect(page.locator("#result")).toHaveText("You entered: Aswathy");
});

test("read text inside nested frames", async ({ page }) => {
  await page.goto("https://the-internet.herokuapp.com/nested_frames");
  const middleFrame = page.frameLocator('frame[name="frame-top"]').frameLocator('frame[name="frame-middle"]');
  await expect(middleFrame.locator("#content")).toHaveText("MIDDLE");
});

test("open and check new tab", async ({ page }) => {
  await page.goto("https://the-internet.herokuapp.com/windows");
  const newTabPromise = page.waitForEvent("popup");
  await page.getByRole("link", { name: "Click Here" }).click();
  const newTab = await newTabPromise;
  await newTab.waitForLoadState();
  await expect(newTab.locator("h3")).toHaveText("New Window");
  await expect(page.locator("h3")).toHaveText("Opening a new window");
});