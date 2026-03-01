import { test as baseTest, expect } from "@playwright/test";
import { InputPage } from "../pages/inputPage";
import { LoginPage } from "../pages/loginPage";
type MyFixtures = {
  inputPage: InputPage;
  loginPage: LoginPage;
};

export const test = baseTest.extend<MyFixtures>({
  inputPage: async ({ page }, use) => {

    await use(new InputPage(page));
  },
  loginPage: async ({ page }, use) => {

    await use(new LoginPage(page));
  },
});

export { expect };
