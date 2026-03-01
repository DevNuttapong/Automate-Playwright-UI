import { Page,Locator } from '@playwright/test';

export class LoginPage {
  private page: Page;
  private inputUser: Locator;
  private inputPassword: Locator;

  private button: Locator;
  constructor(page: Page) {
    this.page = page;
    this.inputUser = this.page.getByRole('textbox', { name: 'Username' });
    this.inputPassword = this.page.getByRole("textbox", { name: "Password" });
    this.button = this.page.getByRole('button').getByText("Login");
  }

  baseUrl = "https://practice.expandtesting.com";

  async goto(url?: string): Promise<void> {
    if (url) await this.page.goto(this.baseUrl + url);
    else await this.page.goto(this.baseUrl);
  }

  async fillInputByUser(dataInput: string): Promise<void> {
    await this.inputUser.fill(dataInput);
  }

  async fillInputByPassword(dataInput: string): Promise<void> {
    await this.inputPassword.fill(dataInput);
  }

  async clickButton(): Promise<void> {
    await this.button.click();
  }
}