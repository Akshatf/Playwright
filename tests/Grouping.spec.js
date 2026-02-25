import { test, expect } from "@playwright/test";

// to see proper execution run this cmd, as by default is parallel execution
//  npx playwright test Grouping.spec.js  --project=chromium --workers=1

// we can also use hooks here

test.beforeEach(async () => {
  console.log("Before each");
});
test.beforeAll(async () => {
  console.log("Before all");
});
test.afterEach(async () => {
  console.log("after each");
});
test.afterAll(async () => {
  console.log("after all");
});

/*
test.describe.skip("Group name", async () => {
  // test will run in parallel so it will br printed in random order
  // if you want in sequrntiall mode than in config file fullparallel:false
  test("Test 1", async ({ page }) => {
    console.log("test 1");
  });
  test("Test 2", async ({ page }) => {
    console.log("test 2");
  });
  test("Test 3", async ({ page }) => {
    console.log("test 3");
  });
  test("Test 4", async ({ page }) => {
    console.log("test 4");
  });
  test("Test 5", async ({ page }) => {
    console.log("test 5");
  });
  test("Test 6", async ({ page }) => {
    console.log("test 6");
  });

});
*/

test.describe("Group 1", () => {
  test("Test 1", async ({ page }) => {
    console.log("test 1");
  });
  test("Test 2", async ({ page }) => {
    console.log("test 2");
  });
  test("Test 3", async ({ page }) => {
    console.log("test 3");
  });
});

test.describe("Group 2", () => {
  test("Test 4", async ({ page }) => {
    console.log("test 4");
  });
  test("Test 5", async ({ page }) => {
    console.log("test 5");
  });
  test("Test 6", async ({ page }) => {
    console.log("test 6");
  });
});
