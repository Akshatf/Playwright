import { test, expect } from "@playwright/test";

test("handleframe", async ({ page }) => {
  await page.goto("https://ui.vision/demo/webtest/frames/");

  // total number of frames
  // storre all the frmaes in a array and get the length of the array
  const frame = await page.frames();

  const frameCount = frame.length;
  console.log("Total number of frames: " + frameCount);


  // approach 1
  // access the frame by url
  const framebyurl = await page.frame({url: "https://ui.vision/demo/webtest/frames/frame_3.html"});

  // accessing the input box inside the frame and type some text
  framebyurl.fill('//input[@name="mytext3"]', "Akshat");
  //   await framebyurl.locator('//input[@name="mytext3"]').fill("Akshat");

  // access the frame by name
  //   const frameByName = page.frame({ name: "frame-name" });


  //appraoch 2
  const username = await page.frameLocator('frame[src="frame_1.html"]').locator('//input[@name="mytext1"]').fill("Akst");
  // username.fill('akf');

  await page.waitForTimeout(3000);
});
