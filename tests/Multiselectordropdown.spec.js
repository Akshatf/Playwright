//NA


const { test, expect } = require("@playwright/test");

test("multiselection dropdown", async ({ page }) => {
  await page.goto("https://testautomationpractice.blogspot.com/");

  // select multiselect option from multi select dropdown
  // if any of option is not present than test will fail
    await page.selectOption("#colors", ["Blue", "Red", "yellow"]);

  //Assersationn

  // 1 check num of options in dropdown

  const options = await page.$$("#colors option");
  //   console.log(options.length);
  await expect(options.length).toBe(7);

  //const options = await page.locator('#colors option')
  //await expect(options).toHaveCount(7)

  // check presence of value
  const contain = await page.locator("#colors").textContent();
  await expect(contain.includes("Red")).toBeTruthy();

  await page.waitForTimeout(5000);
});
