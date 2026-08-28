const { test, expect } = require('@playwright/test');
const { EmployeeApi } = require('../pages/Apis/employeeApi');
const employee = require('../test-data/employee.json');

test('Employee API validation and UI data cross-check', async ({ request }) => {
    const employeeApi = new EmployeeApi(request);

    const response = await employeeApi.createEmployee(
        employee.firstName,
        employee.lastName,
        employee.employeeId,
        employee.jobTitle
    );

    expect(response.status()).toBe(201);

    const apiEmployee = await response.json();

    expect(apiEmployee.name).toBe(
        `${employee.firstName} ${employee.lastName}`
    );

    expect(apiEmployee.job).toBe(employee.jobTitle);

    expect(apiEmployee.employeeId).toBe(employee.employeeId);
});