# OrangeHRM Employee Lifecycle Automation

## Project Overview

This project automates the Employee Lifecycle Management workflow for the OrangeHRM demo application using Playwright with JavaScript.

The automation covers:

* Login
* Add Employee
* Profile Picture Upload
* Edit Employee Information
* API Validation
* UI and API Data Cross-Check
* Delete Employee
* Delete Employee API Validation
* Logout

## Application Under Test

OrangeHRM Demo:

https://opensource-demo.orangehrmlive.com/

Test credentials:

* Username: `Admin`
* Password: `admin123`

## Tech Stack

* Playwright
* JavaScript
* Node.js
* Playwright Test Runner
* Page Object Model (POM)
* JSON test data
* REST API validation
* Playwright HTML Report
* Playwright video recording

## Project Structure

```text
orangehrm-playwright/
│
├── pages/
│   ├── LoginPage.js
│   ├── LogoutPage.js
│   ├── AddEmployeePage.js
│   ├── EditEmployeePage.js
│   ├── DeleteEmployeePage.js
│   │
│   └── Apis/
│       ├── employeeApi.js
│       └── deleteEmployeeApi.js
│
├── tests/
│   ├── 01-login-successfully.spec.js
│   ├── 02-add-employee.spec.js
│   ├── 03-edit-employee.spec.js
│   ├── 04-api-validation.spec.js
│   ├── 05-delete-employee.spec.js
│   ├── 06-deleteEmployeeApi.spec.js
│   └── 07-logout.spec.js
│
├── test-data/
│   └── employee.json
│
├── uploads/
│   └── profile.jpg
│
├── playwright.config.js
├── package.json
├── package-lock.json
└── README.md
```

## Test Data

Employee test data is maintained separately in `test-data/employee.json`.

Example:

```json
{
  "firstName": "John",
  "lastName": "yadav",
  "employeeId": "EMP1001",
  "employmentStatus": "Full-Time",
  "jobTitle": "QA Engineer"
}
```

This allows the test data to be reused without hardcoding employee details inside the test cases.

## Page Object Model

Page Object Model is used to keep locators and page actions separate from test scripts.

### UI Page Objects

* `LoginPage.js` - Login functionality
* `AddEmployeePage.js` - Add employee and profile picture upload
* `EditEmployeePage.js` - Search and update employee information
* `DeleteEmployeePage.js` - Search and delete employee
* `LogoutPage.js` - Logout functionality

### API Page Objects

* `employeeApi.js` - Employee API validation
* `deleteEmployeeApi.js` - Employee delete API validation

## Employee Lifecycle Scenario

### 1. Login

The test logs into OrangeHRM using valid credentials and verifies successful login.

### 2. Add Employee

The test navigates to:

`PIM → Add Employee`

It creates an employee using JSON test data with:

* First Name
* Last Name
* Employee ID
* Profile Picture

The successful employee creation is verified.

### 3. Edit Employee

The newly created employee is searched using Employee ID.

Employee information is updated and the successful update is verified.

### 4. API Validation

A public test API is used as permitted by the assessment for API simulation.

The API response is validated and employee data is cross-checked against the UI test data.

### 5. Delete Employee

The same employee is searched from the UI and deleted.

The deletion operation is also validated through the API test.

### 6. Logout

The user logs out successfully and the logout flow is verified.

## How to Install

Clone the repository and install dependencies:

```bash
npm install
```

Install Playwright browsers:

```bash
npx playwright install
```

## How to Run All Tests

Run all tests in headed mode using one worker:

```bash
npx playwright test --headed --workers=1
```

## Run a Specific Test

Example:

```bash
npx playwright test tests/02-add-employee.spec.js --headed --workers=1
```

## HTML Report

Playwright generates an HTML test report after execution.

Open the report using:

```bash
npx playwright show-report
```

## Video Recording

Playwright is configured to record test execution videos.

Videos are available under the Playwright test results directory after execution.

## Assertions

The tests use Playwright assertions to verify:

* Successful login
* Employee creation
* Employee update
* API response status
* API employee data
* Employee deletion
* Successful logout

## Test Execution Result

Latest execution:

```text
Running 7 tests using 1 worker

7 passed
```

The complete employee lifecycle automation currently passes all seven test cases.

## Clean Coding Practices

The framework follows:

* Page Object Model
* Reusable page methods
* Separate test data
* Descriptive test names
* Meaningful assertions
* Organized folder structure
* Reusable API classes
* Playwright Test Runner
* Automated HTML reporting
* Video recording

## Assessment Coverage

| Requirement            | Status      |
| ---------------------- | ----------- |
| Login                  | Passed      |
| Add Employee           | Passed      |
| Data-driven Employee   | Passed      |
| Profile Picture Upload | Passed      |
| Edit Employee          | Passed      |
| API Validation         | Passed      |
| UI/API Cross-Check     | Passed      |
| Delete Employee        | Passed      |
| Delete API Validation  | Passed      |
| Logout                 | Passed      |
| POM                    | Implemented |
| HTML Report            | Available   |
| Video Recording        | Available   |

## Author

Quality Engineering Automation Assessment
