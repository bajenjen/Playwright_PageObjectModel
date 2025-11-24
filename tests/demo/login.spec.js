import { test } from '@playwright/test';
import { LoginPage } from '../../pages/login.js';

test('test', async ({ page }) => {
    const loginPage = new LoginPage(page); // ← FIX: pass page into the class

    await loginPage.gotoLoginPage();
    await loginPage.login('tomsmith', 'SuperSecretPassword!');
});

  //await page.goto('https://the-internet.herokuapp.com/login');
  //await page.getByRole('textbox', { name: 'Username' }).click();
  //await page.getByRole('textbox', { name: 'Username' }).fill('tomsmith');
  //await page.getByRole('textbox', { name: 'Password' }).click();
  //await page.getByRole('textbox', { name: 'Password' }).fill('SuperSecretPassword!');
  //await page.getByRole('button', { name: ' Login' }).click();