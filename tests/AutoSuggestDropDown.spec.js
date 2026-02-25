const { test, expect } = require("@playwright/test");

test("AutoSuggestDropDown", async ({ page }) => {
  await page.goto("https://www.redbus.in");

  await page.locator('//*[@id="srcinput"]').fill("Delhi");
  await page.waitForSelector('div[class="listHeader___556f50"]');
  const options = await page.$$('div[class="listHeader___556f50"]');
  for (let op of options) {
    const text = await op.innerText();
    console.log(text);
    if (text.includes("Delhi")) {
      console.log("Clicked on Delhi");
      await op.click();

      break;
    }
  }

  await page.waitForTimeout(8000);
});
