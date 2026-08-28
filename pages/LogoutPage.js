class LogoutPage {
    constructor(page) {
        this.page = page;
        this.userDropdown = page.locator('.oxd-userdropdown');
        this.logout = page.getByText('Logout', { exact: true });
    }

    async logoutUser() {
        await this.userDropdown.click();
        await this.logout.click();
    }
}

module.exports = { LogoutPage };