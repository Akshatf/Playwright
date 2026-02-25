// const  {test , expect } = require('@playwright/test');  
import {test , expect } from '@playwright/test';

test('Locators', async ({page})=>{
   await page.goto('https://demoblaze.com/index.html');

   // click on login button - using property
   // await page.locator('id=lo gin2').click();

   // OR - both are same
    await page.click('id=login2');

    // provide username - CSS
    // await page.locator('#loginusername').fill('pavanol');
    // OR
    
    await page.fill('#loginusername','pavanol');
    // .type was also there but it was deprecated
    // await page.type('#loginusername','pavanol');

    //provide password - CSS 

    await page.fill("input[id='loginpassword']",'test@123')

    // click on login button  - XPATH 
    await page.click('//*[@id="logInModal"]/div/div/div[3]/button[2]')

    //verify logout link presence  
    const logoutlink = page.locator("(//a[normalize-space()='Log out'])[1]");
    // const logoutlink = page.getByText('Log out');

    // expecting logout value to be visible
    await expect(logoutlink).toBeVisible(); 

    await page.close();
})

