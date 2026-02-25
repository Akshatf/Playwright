//NA



const {test,expect} = require('@playwright/test')

test('radiobutton',async({page})=>{
    await page.goto('https://itera-qa.azurewebsites.net/home/automation');


    // checked the radiobutton 
    await page.locator("//input[@value='option2']").check();
    // await page.check("//input[@value='option2']")


    // check if it is checked or not
    await expect(await page.locator("//input[@value='option2']")).toBeChecked();

    //isChecked is a function which will either return true or false, if found true than it eill be a truthy value and match will be make  
    await expect(await page.locator("//input[@value='option2']").isChecked()).toBeTruthy();

    // as we havn't checked option 1 so it should return false 
    await expect(await page.locator("//input[@value='option1']").isChecked()).toBeFalsy();



    await page.waitForTimeout(5000);
})