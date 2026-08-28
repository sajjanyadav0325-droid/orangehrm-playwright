const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { DeleteEmployeePage } = require('../pages/DeleteEmployeePage');
const employee = require('../test-data/employee.json');

test('Delete employee successfully', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const deleteEmployeePage = new DeleteEmployeePage(page);

    await page.goto('https://opensource-demo.orangehrmlive.com/');
    await loginPage.login('Admin', 'admin123');

    await deleteEmployeePage.searchEmployee(employee.employeeId);

    await deleteEmployeePage.deleteEmployee();

    await expect(deleteEmployeePage.successMessage).toBeVisible();
});