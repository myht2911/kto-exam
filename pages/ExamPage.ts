import { Page } from '@playwright/test';

export class ExamPage {
  constructor(private page: Page) {}

  async getQuestionNumber() {
    return await this.page.locator('.question-number').innerText();
  }

  async isDragDrop() {
    return (await this.page.locator('[data-cypress="draggable-item"]').count()) > 0;
  }

  async isMultipleChoice() {
    return (await this.page.locator('input[type="radio"]').count()) > 0;
  }

  //  Drag & Drop
  async dragAnswer(text: string, index: number) {
    const source = this.page.locator(`button:has-text("${text}")`);
    const target = this.page.locator('.Droppable_Droppable__krxsJ').nth(index);

    await source.dragTo(target, { force: true });
  }

  //  Trắc nghiệm
  async selectAnswer(answer: string) {
    await this.page.click(`text=${answer}`, { force: true });
  }

  async clickNext() {
    await this.page.click('button:has-text("Câu tiếp")', { force: true });
  }

  async submit() {
    await this.page.click('button:has-text("Nộp bài")', { force: true });
  }
}