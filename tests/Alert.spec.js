const { test, expect } = require("@playwright/test");

test.skip("alert with ok ", async ({ page }) => {
  await page.goto("https://testautomationpractice.blogspot.com/");

  // before handling dialog/alerts, we first need to enable the dialog handler, as in playwright dialoogs/alert are disabled by default, so we need to enable it first, and then we can handle the dialog/alert

  page.on("dialog", async (dialog) => {
    // to know what type dialog it is
    expect(dialog.type()).toContain("alert");
    // to know the message of the dialog/alert
    expect(dialog.message()).toContain("I am an alert box!");
    // to accept the dialog/alert
    await dialog.accept();
  });

  await page.click('//button[@id="alertBtn"]');

  await page.waitForTimeout(3000);
});

test("confirmation (okay and cancel) ", async ({ page }) => {
  await page.goto("https://testautomationpractice.blogspot.com/");

  page.on("dialog", async (dialog) => {
    // to know what type dialog it is
    expect(dialog.type()).toContain("confirm");
    // to know the message of the dialog/alert
    expect(dialog.message()).toContain("Press a button!");
    // to accept the dialog/alert

    // await dialog.accept(); // close by selecting okay button 
    await dialog.dismiss(); // close by selecting cancel button 
  });
  await page.click('//button[@id="confirmBtn"]');

  //validating right button is selected by the user

  await expect(page.locator("//p[@id='demo']")).toHaveText("You pressed Cancel!");

  await page.waitForTimeout(3000);
});


test.skip("prompt", async ({ page }) => {
  await page.goto("https://testautomationpractice.blogspot.com/");

  page.on("dialog", async (dialog) => {
    // to know what type dialog it is
    expect(dialog.type()).toContain("prompt");
    // to know the message of the dialog/alert
    expect(dialog.message()).toContain("Please enter your name: ");
    // to accept the dialog/alert
    await dialog.accept("Harry Poter");
  });
  await page.click('//button[@id="promptBtn"]');

  await page.waitForTimeout(3000);
});
