const { test, expect } = require('@playwright/test');
const { DeleteEmployeeApi } = require('../pages/Apis/deleteEmployeeApi');

test('Delete employee API validation', async ({ request }) => {
    const deleteEmployeeApi = new DeleteEmployeeApi(request);

    const response = await deleteEmployeeApi.deleteEmployee(2);

    expect(response.status()).toBe(204);
});