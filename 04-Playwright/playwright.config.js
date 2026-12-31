const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  // ParaBank sometimes returns random server errors. A test that needs the retry is
  // reported as "flaky", so the problem stays visible.
  retries: 1,
  // The tests are independent, but ParaBank is not reliable under parallel use: it
  // gave random errors during simultaneous sign-ups and rate limits heavy traffic.
  workers: 1,
  timeout: 60_000,
  expect: { timeout: 15_000 },
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    // The trailing slash matters: page.goto('register.htm') resolves against it.
    baseURL: 'https://parabank.parasoft.com/parabank/',
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
});
