import {test,expect} from '@playwright/test'

test('Soft assersations',async({page})=>{
  await page.goto("https://demoblaze.com/index.html");

  //hard asserations

//   await expect(page).toHaveTitle('STORE')

//   await expect(page).toHaveURL("https://demoblaze.com/index.html")

  //soft asserations
  // instead of 1st 2nd nad 3rd will run
  // even i havn't marked them soft
  // 2st is maskrf soft so even it fails other will execute
  await expect.soft(page).toHaveTitle('Store')

  await expect(page).toHaveURL("https://demoblaze.com/index.html")

  await expect(page.locator('.navbar-brand')).toBeVisible();


})