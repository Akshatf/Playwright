import {test,expect} from "@playwright/test";

test('handleinnerframe',async({page})=>{
    await page.goto("https://ui.vision/demo/webtest/frames/");

    const frame3 = await page.frame({url: "https://ui.vision/demo/webtest/frames/frame_3.html"});

    await frame3.locator('//input[@name="mytext3"]').fill("Akshat");

    //nested frame 

    // we can access all the child frames of frame3 using childFrames() method and store it in a array
    // childfrmaes() returns the array of all the child frames of frame3
    const childframes = await frame3.childFrames();
    // access the frames
    // by using locator we can access the element inside the child frame and perform the action
    //checking the checkbox inside the child frame
    await childframes[0].locator('//*[@id="i6"]/div[3]/div').check()


    await page.waitForTimeout(3000);
})