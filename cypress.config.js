const { defineConfig } = require("cypress");

module.exports = defineConfig({
  projectId: '2imyj4',
  e2e: {
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
      baseUrl : 'https://automationexercise.com/',
      projectId: '2imyj4',
  },
});
