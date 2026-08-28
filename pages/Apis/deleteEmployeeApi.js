class DeleteEmployeeApi {
    constructor(request) {
        this.request = request;
        this.baseURL = 'https://reqres.in';
    }

    async deleteEmployee(employeeId) {
        return await this.request.delete(`${this.baseURL}/api/users/${employeeId}`);
    }
}

module.exports = { DeleteEmployeeApi };