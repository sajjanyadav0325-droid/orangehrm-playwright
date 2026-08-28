const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');

test('Login successfully', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await page.goto('https://opensource-demo.orangehrmlive.com/');
    await loginPage.login('Admin', 'admin123');

    await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
});