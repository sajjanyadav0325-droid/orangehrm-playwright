class EmployeeApi {
    constructor(request) {
        this.request = request;
        this.baseURL = 'https://reqres.in';
    }

    async createEmployee(firstName, lastName, employeeId, jobTitle) {
        return await this.request.post(`${this.baseURL}/api/users`, {
            headers: {
                'Content-Type': 'application/json'
            },
            data: {
                name: `${firstName} ${lastName}`,
                job: jobTitle,
                employeeId: employeeId
            }
        });
    }
}

module.exports = { EmployeeApi };