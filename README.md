Student name: Jaqueline Ristow
Assignment: Assignment 3 Cypress

# Assignment 3

Four automated tests of BTA Fresh Market, written with Cypress: page objects, a `users` fixture, `beforeEach` hooks, a custom command (`cy.loginByApi`) and a Mochawesome report. GitHub Actions runs them on every push.

## Set up

Node.js version: 22.23.5

Install the project dependencies:

```bash
npm ci
```
## How to run

Run all Cypress tests in headless mode:

```bash
npx cypress run
```
## Tests

- TC1 - Successful Login    AC-01.1
- TC2 - Invalid Login       AC-01.5
- TC3 - Add Mango to Cart   AC-05.1, AC-06.1
- TC4 - Successful Checkout AC-07.4, AC-07.5

## Why TC3 fails

TC3 - The test fails because the actual price does not match the expected price. The actual price of Mango is $2.99, but TC3 expects $9.99.

## What is in this repository

| File | What it is |
|---|---|
| `README.md` | Project documentation and instructions. |
| `package.json` | Cypress and the Mochawesome reporter dependencies. |
| `cypress.config.js` | Cypress configuration, including base URL, videos, screenshots and reporting. |
| `cypress/pages/` | Page objects: `LoginPage`, `CatalogPage` and `CartPage`. |
| `cypress/e2e/` | Automated tests TC1 to TC4. |
| `cypress/fixtures/` | Test data stored in the `users` fixture. |
| `cypress/support/e2e.js` | Custom command `cy.loginByApi`. |
| `evidence/` | Screenshot and video of the failed TC3 test. |
| `.github/` | GitHub Actions workflows for automated test execution. |
| `.gitignore` | Excludes files and folders such as `node_modules`, videos and reports. |

## How the check works

Every push starts a run in the **Actions** tab. It runs `npx cypress run` against the shop and keeps the Mochawesome report, the screenshots and the videos.

TC3 is expected to fail, so the run does not turn red because of it: open the run, download **cypress-evidence** at the bottom of its page, unzip it and open `cypress/reports/index.html` to see which tests passed and failed.

On your own computer, `npx cypress run` writes the same report to `cypress/reports/index.html`.

The GitHub Actions workflow uses two repository variables configured in Settings → Secrets and variables → Actions → **Variables** → New repository variable.

**`SHOP_URL`** is the address of the online student site and **`API_URL`** is the address of its API (the `baseUrl` you used in Postman in Module 1), both with no slash at the end.

Name this repository `bta_assignment3_oct_` followed by your name in lower case with underscores, and add `AndreAcademy` as a collaborator.
