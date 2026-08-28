const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { LogoutPage } = require('../pages/LogoutPage');

test('Logout successfully', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const logoutPage = new LogoutPage(page);

    await page.goto('https://opensource-demo.orangehrmlive.com/');
    await loginPage.login('Admin', 'admin123');

    await logoutPage.logoutUser();

    await expect(loginPage.username).toBeVisible();
});