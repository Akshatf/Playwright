import { test, expect } from "@playwright/test";

test("Extract", async ({ page }) => {
  await page.goto("https://demoblaze.com/index.html");

  const names = await page.$$("//*[@id='tbodyid']/div//h4/a");

  for (const name of names) {
    const nameof = await name.textContent();
    console.log(nameof);
  }
});
