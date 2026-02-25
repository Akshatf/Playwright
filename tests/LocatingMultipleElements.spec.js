import {test, expect} from '@playwright/test';

test('Locating multiple elements', async ({page})=>{
    await page.goto('https://demoblaze.com/index.html');
    const links = await page.$$('a');

    // we want to print every link so
    for(const link of links){
       const linktext =  await link.textContent();
       console.log(linktext); 
    } 
})