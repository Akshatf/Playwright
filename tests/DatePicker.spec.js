import { test, expect } from "@playwright/test";

test("handling date picker ", async ({ page }) => {
  await page.goto("https://testautomationpractice.blogspot.com/");

  // directly lcoate the input field of the date picker and fill the date in the required format
  //   await page.locator('//input[@id="datepicker"]').fill("10/10/2024");

  // date picker
  const month = "October";
  const year = "2024";
  const date = "10";

  await page.locator('//input[@id="datepicker"]').click();
  // now we/ve opened the calender window to pick the date
  // now we'll compare our month and year with the current one present in the picker
  // if found move out of the loop otherwise keep on clicking the next button until we get the required month and year

  while (true) {
    const currentYear = await page.locator(".ui-datepicker-year").textContent();
    const currentMonth = await page
      .locator(".ui-datepicker-month")
      .textContent();

    if (currentYear === year && currentMonth === month) {
      break;
    }
    // await page.locator('.ui-datepicker-next').click();
    await page.locator(".ui-datepicker-prev").click();
  }

  //after selecting the month and year we need to select the date from the calender
  const alldates = await page.$$('//a[@class="ui-state-default"]');

  /*
  for(const dt of alldates){
    if(date == dt ){
        await dt.click();
        break;
    }
  }
    */

  //   instead of using for loop we can directly locate the date and click on it
  await page
    .locator(`//a[@class="ui-state-default" and text()="${date}"]`)
    .click(); 

  await page.waitForTimeout(3000);
});

