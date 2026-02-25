const { test, expect } = require("@playwright/test");

// bootstrap dropdown test means in a drop there are 2 or 3 or more sections with options and from those we need to select one option and then we need to verify that the option is selected or not.
test("bootstap dropdown", async ({ page }) => {
  await page.goto("https://www.jquery-az.com/boots/demo.php?ex=63.0_2");

  await page.locator(".multiselect").click(); // click on dropdow

  // here we are getting all the options in the dropdown and then we are verifying that there are 11 options in the dropdown.
  // css path is inside ui there is li and inside that there is label and inside that there is input with type checkbox so we are using that css path to get all the options in the dropdown.
  const options = await page.locator('ui>li>label>input[type="checkbox"]');
  await expect(options).toHaveCount(11);

  // if we want i the form of array ($$ will return all the elements in the form of array) then we can use $$ instead of locator and then we can use length property to get the count of options in the dropdown.
  const optionsss = page.$$('ui>li>label>input[type="checkbox"]');
  expect((await optionsss).length).toBe(11);

  // now how we can seleect an option from the dropdown and then verify that the option is selected or not.
  //first we're printng the values
  const optns = page.$$('ui>li>label>input[type="checkbox"]');
  for (let op of optns) {
    // const value = await op.textContent();
    const value = await op.innerText();
    console.log(value);

    // now we need to select the option which has value as "Angular" or "java" other than this no value will be selected.
    if (value.includes("Angular") || value.includes("Java")) {
      // if the value includes Angular or Java then we will click on that option to select it.
      // whichever option you want to select you can write that condition here and then click on that option to select it.
      await op.click();
    }
  }


  // the elements are already selected and we need to deselect those options so we can use the same code to deselect those options by clicking on them again.
  

  await page.waitForTimeout(5000);
});
