import { expect, test } from '../fixtures/test';

// The page content without the empty side margins, so browser add-ons do not affect the result.
const CONTENT_AREA = { x: 200, y: 0, width: 880, height: 720 };

test.skip(process.platform !== 'win32', 'Approved screenshots exist only for Windows');

test('login page matches the approved screenshot', { tag: '@visual' }, async ({ page, loginPage }) => {
  await loginPage.goto();
  await expect(loginPage.loginButton).toBeVisible();

  await expect(page).toHaveScreenshot('login-page.png', { clip: CONTENT_AREA });
});
