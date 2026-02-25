import { test, expect } from "@playwright/test";

test("keyboard actions", async ({ page }) => {
  await page.goto('https://gotranscript.com/text-compare');

  await page.locator("//textarea[@placeholder='Paste one version of the text here.']").fill("Hello");

  // we are requiefd to copy this text and paste into another input field

  // nrml wht we do is cntrl A, cntrl C, TAB, cntrl V

  await page.keyboard.press('Control+A')
  await page.keyboard.press('Control+C')
  await page.keyboard.down('Tab')
  await page.keyboard.up('Tab')
  await page.keyboard.press('Control+V')


  await page.waitForTimeout(2000);

});
