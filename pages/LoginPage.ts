import { Page } from '@playwright/test';

export class LoginPage {
  constructor(private page: Page) {}

  async open(url: string) {
    await this.page.goto(url);
  }

  async login(code: string) {
    await this.page.fill('input', code);
    await this.page.click('button:has-text("Tiếp theo")');
    await this.page.click('button:has-text("Bắt đầu thi")');
   
  }
}