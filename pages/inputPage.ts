import { Page,Locator } from '@playwright/test';

export class InputPage {
  private page: Page;
  private inputNumber: Locator;
  private inputName: Locator;
  private inputBoxPassword: Locator;
  private inputDate: Locator;
  private button: Locator;
  constructor(page: Page) {
    this.page = page;
    this.inputNumber = this.page.getByRole("spinbutton", {
      name: "Input: Number",
    });
    this.inputName = this.page.getByRole("textbox", { name: "Input: Text" });
    this.inputBoxPassword = this.page.getByRole("textbox", {
      name: "Input: Password",
    });
    this.inputDate = this.page.getByRole("textbox", { name: "Input: Date" });
    this.button = this.page.getByRole('button').getByText("Display Inputs");
  }

  baseUrl = "https://practice.expandtesting.com";

  async goto(url?: string): Promise<void> {
    if (url) await this.page.goto(this.baseUrl + url);
    else await this.page.goto(this.baseUrl);
  }

  async fillInputByNumber(dataInput: string): Promise<void> {
    await this.inputNumber.fill(dataInput);
  }

  async fillInputByName(dataInput: string): Promise<void> {
    await this.inputName.fill(dataInput);
  }

  async fillInputByPassword(password: string): Promise<void> {
    await this.inputBoxPassword.fill(password);
  }

  async fillInputByDate(date: string): Promise<void> {
    await this.inputDate.pressSequentially(date);
  }

  async clickButton(): Promise<void> {
    await this.button.click();
  }
}