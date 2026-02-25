import { test, expect } from "@playwright/test";

test("taking ss of every test which we run", async ({ page }) => {
  await page.goto("https://www.demoblaze.com/index.html");

  await page.locator("//a[@id='login2']").click()
  await page.locator("#loginusername").fill('pavanol')
  await page.locator("#loginpassword").fill('test@123')
  await page.locator('//*[@id="logInModal"]/div/div/div[3]/button[2]').click()
});
