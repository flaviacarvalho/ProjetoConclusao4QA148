const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  reporter: [['list', { printSteps: true }]],
  use: {
    baseURL: 'https://petstore.swagger.io/v2/',
    extraHTTPHeaders: { Accept: 'application/json' },
  },
});
