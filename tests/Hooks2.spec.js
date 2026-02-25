import { expect, test } from "@playwright/test";

// playwright have parallel excution by default but in this we need to stop that so
// in config file fullparaell should be false and workers will be only 1
let page;
test.beforeEach(async ({ browser }) => {
  // made a instance of page and we'll use this in whole file so no need to define page now in function
  page = await browser.newPage();
  await page.goto("https://www.demoblaze.com/index.html");

  // Login

  await page.locator("#login2").click();
  await page.locator("#loginusername").fill("pavanol");
  await page.locator("#loginpassword").fill("test@123");
  await page.locator('//button[normalize-space()="Log in"]').click();
});

// we'll not browser and page here beccauese we have used in beforeeach and we'll reuse them here
test.afterEach(async () => {
  await page.locator("#logout2").click(); 
});

test("Home Page Test", async () => {
  // Home page
  //capture all the products
  const prodcuts = await page.$$(".hrefch");
  await expect(prodcuts).toHaveLength(9);
});

test("Add product to cart Test", async () => {
  // add product to cart

  await page.locator('//a[normalize-space()="Samsung galaxy s6"]').click();
  await page.locator('//a[normalize-space()="Add to cart"]').click();

  page.on("dialog", async (dialog) => {
    expect(dialog.message()).toContain("Product added");
    await dialog.accept();
  });
});
