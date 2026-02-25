import {test,expect} from '@playwright/test';

test('Double  Click',async ({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/');    
    const button = page.locator("//button[normalize-space()='Copy Text']");

    //double click button 
    await button.dblclick();

    await page.waitForTimeout(2000);    

})