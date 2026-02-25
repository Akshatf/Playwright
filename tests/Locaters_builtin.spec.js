import {test , expect} from '@playwright/test';

test('Builtin',async({page})=>{
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')

    const logo = await page.getByAltText('company-branding');
    await expect(logo).toBeVisible();

    await page.getByPlaceholder('Username').fill('Admin');
    await page.getByPlaceholder('password').fill('admin123');
     
    await page.getByRole('button',{type:'submit'}).click();

    await expect(await page.getByText('Rosa Biffoli')).toBeVisible()

    // name can change so use xpath
    const name = await page.locator('//*[@id="app"]/div[1]/div[1]/header/div[1]/div[3]/ul/li/span/p').textContent();
    console.log(name);
    await expect(await page.getByText(name)).toBeVisible()

    await expect( await page.getByTitle('Issues count').toHaveText('25'));
    
})