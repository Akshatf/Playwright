const {test,expect} = require('@playwright/test')

test('hangleinputbox',async({page})=>{
    await page.goto('https://itera-qa.azurewebsites.net/home/automation');
    

    //input box - firstname

    await expect(await page.locator("//input[@id='name']")).toBeVisible();
    await expect(await page.locator("//input[@id='name']")).toBeEmpty();
    await expect(await page.locator("//input[@id='name']")).toBeEnabled();
    await expect(await page.locator("//input[@id='name']")).toBeEditable();


    // first check about the field then fill the data 

    await page.locator("//input[@id='name']").fill('John');
    // await page.fill("//input[@id='name']",'John')

    //pause the exectuion for 5000ms so that it will not go faster and we can notice the things
    await page.waitForTimeout(5000);
})