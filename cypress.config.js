const { defineConfig } = require('cypress')

// The shop and API addresses live here. To test another copy of the shop, change them on the command line:
//   npx cypress run --config baseUrl=https://your-shop --expose apiUrl=https://your-api
module.exports = defineConfig({
  video: true,
  screenshotOnRunFailure: true,
  reporter: 'cypress-mochawesome-reporter',
  reporterOptions: {
    reportDir: 'cypress/reports',
    embeddedScreenshots: true,
    inlineAssets: true,
  },
  expose: {
    apiUrl: 'https://r0w3uq7i2d.execute-api.eu-west-1.amazonaws.com',
  },
  e2e: {
    baseUrl: 'https://main.d2xkjxko5khah4.amplifyapp.com',
    setupNodeEvents(on, config) {
      require('cypress-mochawesome-reporter/plugin')(on)
    },
  },
})
