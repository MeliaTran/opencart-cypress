const { defineConfig } = require("cypress");

module.exports = defineConfig({
  reporter: "mochawesome",
  reporterOptions: {
    reportDir: "cypress/reports",
    overwrite: false,
    html: false,
    json: true,
  },
  screenshotsFolder: "cypress/screenshots",
  e2e: {
    baseUrl: "http://localhost/opencart",
    retries: { runMode: 2, openMode: 0 },
    screenshotOnRunFailure: true,
    video: false,
    defaultCommandTimeout: 8000,
    viewportWidth: 1280,
    viewportHeight: 800,
  },
});
