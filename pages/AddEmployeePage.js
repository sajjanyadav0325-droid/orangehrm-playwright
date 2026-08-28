class AddEmployeePage {
    constructor(page) {
        this.page = page;
        this.pim = page.locator("//span[normalize-space()='PIM']");
        this.addButton = page.locator("//button[normalize-space()='Add']");
        this.firstName = page.locator("//input[@name='firstName']");
        this.lastName = page.locator("//input[@name='lastName']");
        this.employeeId = page.locator("(//input[contains(@class,'oxd-input')])[5]");
        this.saveButton = page.getByRole('button', { name: 'Save' });
        this.successMessage = page.getByText('Successfully Saved');
        this.profilePicture = page.locator("input[type='file']");
    }

    async uploadProfilePicture() {
        await this.profilePicture.setInputFiles('uploads/profile.jpg');
    }

    async addEmployee(firstName, lastName, employeeId) {
        await this.pim.click();
        await this.addButton.click();
        await this.firstName.fill(firstName);
        await this.lastName.fill(lastName);
        await this.employeeId.fill(employeeId);
        await this.uploadProfilePicture();
        await this.saveButton.click();
    }
}

module.exports = { AddEmployeePage };