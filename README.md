**Author:** Jaqueline Ristow

# BTA Fresh Market – UI Test Automation with Cypress

This project focuses on UI test automation for the BTA Fresh Market application using Cypress and JavaScript. It includes four automated test cases, follows the Page Object Model (POM) design pattern, uses fixtures and custom commands for reusable test data and actions, and integrates GitHub Actions for continuous test execution.

## Prerequisites

- Node.js 22.23.5
- npm 10.9.9

## Running the Tests

Install the project dependencies:

```bash
npm ci
```

Run the automated test suite in headless mode (without opening the browser window):

```bash
npx cypress run
```

## Automated Test Cases

| Test Case | Test Description | Acceptance Criteria |
| --------- | ---------------- | ------------------- |
| TC1 | Successful Login | AC-01.1 |
| TC2 | Invalid Login | AC-01.5 |
| TC3 | Add Mango to Cart | AC-05.1, AC-06.1 |
| TC4 | Successful Checkout | AC-07.4, AC-07.5 |

**TC3 – Price Mismatch:** The test identifies a discrepancy between the expected Mango price ($9.99) and the actual application price ($2.99). This result is documented in the test evidence.

## Project Structure

| Directory / File | Description |
| --------------------------------- | ------------------------------------------------------------- |
| `package.json` | Project configuration file, including Cypress and Mochawesome dependencies. |
| `cypress.config.js` | Cypress configuration, including base URL, videos, screenshots and reporting. |
| `cypress/pages/` | Page Object classes: `LoginPage`, `CatalogPage` and `CartPage`. |
| `cypress/e2e/` | Automated test cases covering TC1 to TC4. |
| `cypress/fixtures/` | Test data stored in the `users.json` fixture. |
| `cypress/support/e2e.js` | Custom command `cy.loginByApi` for API-based login. |
| `evidence/` | Screenshot and video evidence of the failed TC3 test. |
| `.github/` | GitHub Actions workflow for automated test execution. |
| `.gitignore` | Excludes generated files and folders, including `node_modules`, videos and reports. |

## Tools & Technologies

- JavaScript
- Node.js 22.23.5
- Cypress
- npm
- Mochawesome Reporter
- GitHub Actions
- Page Object Model (POM)
- JSON Fixtures
- UI Test Automation
- API-based Login

## Continuous Integration (CI)

The GitHub Actions workflow automatically executes the Cypress test suite whenever changes are pushed to the repository.

The workflow uses the `SHOP_URL` and `API_URL` repository variables to access the BTA Fresh Market application and its API.

The workflow runs the tests in headless mode and generates a Mochawesome report, screenshots and videos as test execution evidence.

The `cypress-evidence` artifact can be downloaded from the corresponding GitHub Actions run.

When running the tests locally, Cypress generates the test report in the `cypress/reports/` folder.
