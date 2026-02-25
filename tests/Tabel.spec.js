import { test, expect } from "@playwright/test";

// handing the tables in the webpage/pagination table(tables which have more than 1 page (5 recrd on 1 page another 5 on next and so on))
test.skip("handling the tables ", async ({ page }) => {
  await page.goto("https://testautomationpractice.blogspot.com/");
  // at first we need to capture the table

  // fetching table by id of the tbale
  const table = page.locator("#productTable");

  // TOTAL NUMBER OF COLUMNS AND ROWS IN THE TABLE

  // cols
  const cols = page.locator('//*[@id="productTable"]/thead/tr/th');

  // below will not work with the same xpath as above because we are using the table locator and not page locator, for table we don't need entire path, after table is req only
  //   const col = table.locator('//*[@id="productTable"]/thead/tr/th');
  console.log("number of columns in the table is " + (await cols.count()));

  // rows

  // const rows = page.locator('//*[@id="productTable"]/tbody/tr')
  // if using table than we can directly use tbody and tr without entire path
  const row = table.locator("tbody tr");
  console.log("number of rows in the table is " + (await row.count()));

  // now if we want to selet the checkbox of any product like p1, p2

  //   SELECT CHECKBOX OF P4
  // we have all the rows but no we need to filter using name of the product

  // using filer fucntion to filter the row which has the text "Product 4" and then we can select the checkbox of that row
  const matchedRow = row.filter({
    // has locater as td
    // hasText as "Product 4"
    // it will return the row which contains td and Smartwatch"
    has: page.locator("td"),
    hasText: "Smartwatch",
  });
  await matchedRow.locator("input").check();

  // now what if we want to select multiple checkboxes like smartwatch and headphones or any other
  // what we can do is either use same code or name a reusable function and csll the funciton each time we want
  await selectProduct(row, page, "Smartwatch");
  await selectProduct(row, page, "Tablet");

  // function to select the checkbox of any product by passing the name of the product as parameter
  async function selectProduct(row, page, name) {
    const matchedRow = row.filter({
      has: page.locator("td"),
      hasText: name,
    });
    await matchedRow.locator("input").check();
  }

  await page.waitForTimeout(3000);
});

test("reading table data ", async ({ page }) => {
  await page.goto("https://testautomationpractice.blogspot.com/");

  const table = page.locator("#productTable");

  const row = table.locator("tbody tr");
  const col = table.locator("tbody td");

  // we'll extract data from table
  // at first from page 1

  // for (let i = 0; i < (await row.count()); i++) {
  //   // get nth row
  //   const r = row.nth(i);
  //   //num of columns in the nth row
  //   const tds = r.locator("td");

  //   for (let j = 0; j < (await tds.count()) - 1; j++) {
  //     // print the text content of columns of the nth row
  //     console.log(await tds.nth(j).textContent());
  //   }
  // }


  // for all the pages
  // get the number of pages in the pagination

  const pagination = page.locator(".pagination li a").count();

  for (let p = 0; p < (await pagination); p++) {
    // click on the page number in the pagination
    await page.locator(".pagination li a").nth(p).click();
    for (let i = 0; i < (await row.count()); i++) {
      // get nth row
      const r = row.nth(i);
      //num of columns in the nth row
      const tds = r.locator("td");

      for (let j = 0; j < (await tds.count()) - 1; j++) {
        // print the text content of columns of the nth row
        console.log(await tds.nth(j).textContent());
      }
    }
  }

  await page.waitForTimeout(3000);
});
