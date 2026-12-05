// Runs before every spec file. Keep this line: it adds the Mochawesome report.
import 'cypress-mochawesome-reporter/register'

// Your custom command cy.loginByApi goes below.
// Reusable code for every test.

// Log in through the API instead of typing into the login form: much faster.
Cypress.Commands.add('loginByApi', (username, password) => {
  const url = `${Cypress.expose('apiUrl')}/v1/auth/login`
  cy.request('POST', url, { username, password })
    .its('body')
    .then(({ token, user }) => {
      cy.visit('/catalog', {
        onBeforeLoad(win) {
          win.localStorage.setItem('bta_token', token)
          win.localStorage.setItem('bta_user', JSON.stringify(user))
        },
      })
    })
})
