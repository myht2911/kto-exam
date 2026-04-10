import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { ExamPage } from '../pages/ExamPage';
import answers from '../data/answers.json';

test('Full exam automation', async ({ page }) => {
  test.setTimeout(120000);

  const login = new LoginPage(page);
  const exam = new ExamPage(page);

  // Login
  await login.open('https://e.khaothi.online');
  await login.login('SDFSL4NC425U');

  await page.waitForLoadState('networkidle');

  // wait load exam
  await page.waitForSelector('.question-number', { timeout: 20000 });

  for (let i = 1; i <= 10; i++) {
    console.log(`Question ${i}`);

    const currentAnswer = answers[i - 1];
    if (!currentAnswer) continue;

    if (await exam.isDragDrop()) {
      for (let j = 0; j < currentAnswer.length; j++) {
        await exam.dragAnswer(currentAnswer[j], j);
      }
    } else if (await exam.isMultipleChoice()) {
      await exam.selectAnswer(currentAnswer);
    }

    if (i < 10) {
      await exam.clickNext();
      await page.waitForSelector('.question-number');
    }
  }
  //  Submit
  await exam.submit();
});