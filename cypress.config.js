const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    baseUrl: "https://www.saucedemo.com",
    screenshotOnRunFailure: true,
    screenshotsFolder: "cypress/evidences/screenshots",
    videosFolder: "cypress/evidences/videos",
    video: true
  }
});


