import { test, expect } from "../utils/baseTest";
import testData from "../data/loginData.json";

test.beforeEach(async ({ loginPage,page }) => {
  await loginPage.goto("/login");
  expect(page).toHaveURL("https://practice.expandtesting.com/login");
});

for (const data of testData) {
  test(`Login : ${data.testCaseName}`, async ({ loginPage, page }) => {
    await loginPage.fillInputByUser(data.user);
    await loginPage.fillInputByPassword(data.password);

    await loginPage.clickButton();

    await expect(page.locator("#flash")).toHaveText(data.expected);
  });
}
