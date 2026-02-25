import { test, expect } from "@playwright/test";

test.skip("Single File", async ({ page }) => {
  await page.goto("https://davidwalsh.name/demo/multiple-file-upload.php");

  await page
    .locator("//input[@id='filesToUpload']")
    .setInputFiles("tests/Akshat_Farkya_Resume.pdf");
  await page.waitForTimeout(3000);
});

test("Multiple File", async ({ page }) => {
  await page.goto("https://davidwalsh.name/demo/multiple-file-upload.php");

  // can pass multiple files in a array
  await page
    .locator("//input[@id='filesToUpload']")
    .setInputFiles([
      "tests/Akshat_Farkya_Resume.pdf",
      "tests/Case Study 1 Account Details.pdf",
    ]);

  // to verigfy files are uplaoded or not
  // either verify the files names

  // await expect(page.locator('#fileList li:nth-child(1)')).toHaveText('Akshat_Farkya_Resume.pdf');
  // await expect(page.locator('#fileList li:nth-child(2)')).toHaveText('Case Study 1 Account Details.pdf');

  //  verify the number of files upload
  await expect(page.locator("#fileList li")).toHaveCount(2);

  // to remove the uploaded files we can pass the empty array
  // await page.locator("//input[@id='filesToUpload']").setInputFiles([]);

  await expect(page.locator("#fileList li")).toHaveCount(0);

  await page.waitForTimeout(3000);
});
