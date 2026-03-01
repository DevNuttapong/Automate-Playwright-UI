import { test, expect } from "../utils/baseTest";
import testData from "../data/inputsData.json";

test.beforeEach(async ({ inputPage, page }) => {
  await inputPage.goto("/inputs");
  await expect(page).toHaveURL("https://practice.expandtesting.com/inputs");
});

for (const data of testData) {
  test(`Web inputs: ${data.testCaseName}`, async ({ inputPage, page }) => {
    await inputPage.fillInputByNumber(data.inputNum);
    await inputPage.fillInputByName(data.inputText);
    await inputPage.fillInputByPassword(data.inputPassword);
    await inputPage.fillInputByDate(data.inputDate);
    await inputPage.clickButton();

    await expect(page.locator("#output-number")).toHaveText(data.inputNum);
    await expect(page.locator("#output-text")).toHaveText(data.inputText);
    await expect(page.locator("#output-password")).toHaveText(
      data.inputPassword,
    );
    await expect(page.locator("#output-date")).toHaveText(data.expectedDate);
  });
}
