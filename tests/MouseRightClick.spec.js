import {test,expect} from '@playwright/test';

test('Mouse Right Click',async ({page})=>{
    await page.goto('https://swisnl.github.io/jQuery-contextMenu/demo.html');

    const button = page.locator("//span[normalize-space()='right click me']");

    //right click button 
    // same we can click left 
    await button.click({button:'right'});

    await page.waitForTimeout(2000);


})