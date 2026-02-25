import {test, expect} from '@playwright/test';

test('Drag and Drop', async ({page}) => {

    await page.goto('http://www/dhtmlgoodies.com/scripts/drag-drop-custom/demo-drag-drop-3.html');
    // before drag and drop we need to know the source element and target element
    const sourceElement = await page.locator('#box6');
    const targetElement = await page.locator('#box106');


    //apprach 1
    await sourceElement.dragTo(targetElement);

    // confirmation
    const targetText = await targetElement.textContent();
    expect(targetText).toBe('Oslo');


    //appraoch 2
    await sourceElement.hover();
    await page.mouse.down();
    await targetElement.hover();
    await page.mouse.up();




    await page.waitForTimeout(3000);


})