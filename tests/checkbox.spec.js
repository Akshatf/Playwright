const { test, expect } = require("@playwright/test");

test("checkbox", async ({ page }) => {
  await page.goto("https://itera-qa.azurewebsites.net/home/automation");

  //single checkbox

  // checked monday
  await page.locator("//input[@id='monday' and @type='checkbox'] ").check();
  // await page.check("//input[@id='monday' and @type='checkbox'] ")

  //checked or not
  expect(await page.locator("//input[@id='monday' and @type='checkbox'] ").isChecked()).toBeTruthy();

  //sunday is not checked
  expect(await page.locator("//input[@id='sunday' and @type='checkbox'] ").isChecked()).toBeFalsy();

  // multiple checkbox
  //at first we need to check the locaters of that checkbox
  //create an array and store those in this '

  const checkboxeLocators = [
    "//input[@id='monday' and @type='checkbox'] ",
    "//input[@id='saturday' and @type='checkbox'] ",
    "//input[@id='sunday' and @type='checkbox'] ",
  ];

  for (const locators of checkboxeLocators) {
    //checked them
    await page.locator(locators).check();
  }

  //unchecking all
  for (const locators of checkboxeLocators) {
    //unchecked which are checked
    if (await page.locator(locators).isChecked) {
      await page.locator(locators).uncheck();
    } 
  }

  await page.waitForTimeout(5000);
});
