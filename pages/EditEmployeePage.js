class EditEmployeePage {
    constructor(page) {
        this.page = page;
        this.pim = page.locator("//span[normalize-space()='PIM']");
        this.employeeId = page.locator("(//input[contains(@class,'oxd-input')])[2]");
        this.searchButton = page.getByRole('button', { name: 'Search' });
        this.editButton = page.locator("//div[contains(@class,'oxd-table-row')][.//div[contains(@class,'oxd-table-cell') and normalize-space()='EMP1001']]//i[contains(@class,'bi-pencil-fill')]");
        this.firstName = page.locator("//input[@name='firstName']");
        this.lastName = page.locator("//input[@name='lastName']");
        this.saveButton = page.getByRole('button', { name: 'Save' });
        this.successMessage = page.getByText('Successfully Updated');
    }

    async searchEmployee(employeeId) {
        await this.pim.click();
        await this.employeeId.fill(employeeId);
        await this.searchButton.click();
    }

    async editEmployee(firstName, lastName) {
        await this.editButton.click();
        await this.firstName.fill(firstName);
        await this.lastName.fill(lastName);
        await this.saveButton.click();
    }
}

module.exports = { EditEmployeePage };