import { test, expect } from "@playwright/test";

test("page screenshot", async ({ page }) => {
  await page.goto("https://demoblaze.com/index.html");
  await page.screenshot({ path: "tests/screenshots/"+Date.now()+ "Homepage.png" });
});
test("full page screenshot", async ({ page }) => {
  await page.goto("https://demoblaze.com/index.html");
  await page.screenshot({
    path: "tests/screenshots/"+"FullHomepage.png",
    fullPage: true,
  });
});
test("element screenshot", async ({ page }) => {
  await page.goto("https://demoblaze.com/index.html");
  await page
    .locator("//div[3]//div[1]//a[1]//img[1]")
    .screenshot({ path: "tests/screenshots/" + "Element.png" });
});
