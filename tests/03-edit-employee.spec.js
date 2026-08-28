const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { EditEmployeePage } = require('../pages/EditEmployeePage');
const employee = require('../test-data/employee.json');

test('Edit employee successfully', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const editEmployeePage = new EditEmployeePage(page);

    await page.goto('https://opensource-demo.orangehrmlive.com/');
    await loginPage.login('Admin', 'admin123');

    await editEmployeePage.searchEmployee(employee.employeeId);

    await editEmployeePage.editEmployee(
        employee.firstName,
        employee.lastName
    );

    await expect(editEmployeePage.successMessage).toBeVisible();
});