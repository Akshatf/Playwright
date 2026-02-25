import { expect, test } from "@playwright/test";

// in this code duplicacy is there, so we'll use hook as login and logout functionality are used multiple time 



test("Home Page Test", async ({ page }) => {
  await page.goto("https://www.demoblaze.com/index.html");

  // Login

  await page.locator("#login2").click();
  await page.locator("#loginusername").fill("pavanol");
  await page.locator("#loginpassword").fill("test@123");
  await page.locator('//button[normalize-space()="Log in"]').click();

  // Home page
  //capture all the products
  const prodcuts = await page.$$(".hrefch");
  await expect(prodcuts).toHaveLength(9);

  // Logout

  await page.locator("#logout2").click();
});

test("Add product to cart Test", async ({ page }) => {
  await page.goto("https://www.demoblaze.com/index.html");

  // Login

  await page.locator("#login2").click();
  await page.locator("#loginusername").fill("pavanol");
  await page.locator("#loginpassword").fill("test@123");
  await page.locator('//button[normalize-space()="Log in"]').click();

  // add product to cart

  await page.locator('//a[normalize-space()="Samsung galaxy s6"]').click();
  await page.locator('//a[normalize-space()="Add to cart"]').click();

  page.on("dialog", async (dialog) => {
    expect(dialog.message()).toContain("Product added");
    await dialog.accept();
  });

  // Logout

  await page.locator("#logout2").click();
});
