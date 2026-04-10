import { Page } from '@playwright/test';

export class BasePage {
  constructor(protected page: Page) {}

  async wait(ms: number = 500) {
    await this.page.waitForTimeout(ms);
  }
}