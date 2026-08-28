const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { AddEmployeePage } = require('../pages/AddEmployeePage');
const employee = require('../test-data/employee.json');

test('Add new employee successfully', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const addEmployeePage = new AddEmployeePage(page);

    await page.goto('https://opensource-demo.orangehrmlive.com/');
    await loginPage.login('Admin', 'admin123');

    await addEmployeePage.addEmployee(
        employee.firstName,
        employee.lastName,
        employee.employeeId
    );

    await expect(addEmployeePage.successMessage).toBeVisible();
});