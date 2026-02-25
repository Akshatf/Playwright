import {test, expect} from '@playwright/test';  


test('Mouse Hover', async ({page}) => { 

    await page.goto('https://www.amazon.in/');

    const hind = await page.locator("//span[contains(@class,'icp-nav-link-inner')]")
    const hindi = await page.locator("//div[@id='nav-flyout-icp']//span[@dir='ltr'][contains(text(),'हिन्दी')]")

    const marathi = await page.locator("//div[@id='nav-flyout-icp']//span[contains(@dir,'ltr')][contains(text(),'मराठी')]")

    await hind.hover();
    await hindi.hover();
    await marathi.hover();

    await page.waitForTimeout(3000);
})