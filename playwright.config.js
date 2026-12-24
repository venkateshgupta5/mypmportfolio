// @ts-check
const { defineConfig, devices } = require('@playwright/test');

/**
 * Regression suite for venkateshgupta.in.
 * Serves the static site with Python's http.server on :8787 and runs the
 * checks in tests/regression.spec.js against it.
 */
module.exports = defineConfig({
  testDir: './tests',
  timeout: 30000,
  expect: { timeout: 5000 },
  fullyParallel: true,
  reporter: [['list']],
  use: {
    baseURL: 'http://localhost:8787',
    actionTimeout: 10000,
  },
  webServer: {
    command: 'python3 -m http.server 8787',
    url: 'http://localhost:8787/index.html',
    reuseExistingServer: true,
    timeout: 20000,
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
  ],
});
