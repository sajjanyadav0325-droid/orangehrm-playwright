class DeleteEmployeePage {
    constructor(page) {
        this.page = page;
        this.pim = page.locator("//span[normalize-space()='PIM']");
        this.employeeId = page.locator("(//input[contains(@class,'oxd-input')])[2]");
        this.searchButton = page.getByRole('button', { name: 'Search' });
        this.deleteButton = page.locator("//i[contains(@class,'bi-trash')]");
        this.confirmDelete = page.getByRole('button', { name: 'Yes, Delete' });
        this.successMessage = page.getByText('Successfully Deleted');
    }

    async searchEmployee(employeeId) {
        await this.pim.click();
        await this.employeeId.fill(employeeId);
        await this.searchButton.click();
    }

    async deleteEmployee() {
        await this.deleteButton.click();
        await this.confirmDelete.click();
    }
}

module.exports = { DeleteEmployeePage };