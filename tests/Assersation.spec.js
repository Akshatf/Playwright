import { test, expect } from "@playwright/test";
import { text } from "node:stream/consumers";

test("Assersations", async ({ page }) => {
  await page.goto("https://demo.nopcommerce.com/register");
  await expect(page).toHaveURL("https://demo.nopcommerce.com/register");

  await expect(page).toHaveTitle("nopCommerce demo store. Register ");

  const logoName = await page.locator(".header-logo");
  await expect(logoName).toBeVisible();

  const searchBox = await page.locator("#small-searchterms");
  await expect(searchBox).toBeEnabled();

  // const seaarchBox = await page.locator('#small-searchterms')
  // await expect(seaarchBox).toBeDisabled();

  //5 expect(locator).tobechecked() radio/checkbox is checked
  // radio button
  const radiobutton = await page.locator("#gender-male");
  await radiobutton.click(); // click on the radio button
  await expect(radiobutton).toBeChecked();

  const checkbox = await page.locator(
    '//*[@id="NewsLetterSubscriptions_0__IsActive"]',
  );
  await expect(checkbox).toBeChecked();

  // register buttom have type attribute or not with the value submit
  const attribute = await page.locator('//*[@id="register-button"]');

  await expect(attribute).toHaveAttribute("type", "submit");

  const textmatch = await page.locator('//*[@id="main"]/div/section/div/div[1]/h1')
  await expect(textmatch).toHaveText('Register');

  const textcontain = await page.locator('//*[@id="main"]/div/section/div/div[1]/h1')
  await expect(textcontain).toContainText('Reg');
  const textcontainot = await page.locator('//*[@id="main"]/div/section/div/div[1]/h1')
  await expect(textcontainot).not.toContainText('ger');

  await expect(await page.locator('//*[@id="main"]/div/section/div/div[1]/h1')).toContainText('Reg')

  const value = await page.locator('#Email')
  value.fill('test123@gmail.com')
  await expect(value).toHaveValue('test123@gmail.com' )

  // not available on page so 
  // count total number of options present and match
  const options = await page.locator('select[name="DateOfBirthMonth"] option' )
  await expect(options).toHaveCount(13); 

});
