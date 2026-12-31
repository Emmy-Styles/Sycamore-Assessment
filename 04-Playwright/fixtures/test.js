const { test: base, expect } = require('@playwright/test');
const { RegisterPage } = require('../pages/RegisterPage');
const { LoginPage } = require('../pages/LoginPage');
const { OpenAccountPage } = require('../pages/OpenAccountPage');
const { AccountsOverviewPage } = require('../pages/AccountsOverviewPage');
const { AccountDetailsPage } = require('../pages/AccountDetailsPage');
const { TransferPage } = require('../pages/TransferPage');
const { buildCustomer } = require('../utils/customer');

const test = base.extend({
  registerPage: async ({ page }, use) => use(new RegisterPage(page)),
  loginPage: async ({ page }, use) => use(new LoginPage(page)),
  openAccountPage: async ({ page }, use) => use(new OpenAccountPage(page)),
  overviewPage: async ({ page }, use) => use(new AccountsOverviewPage(page)),
  accountDetailsPage: async ({ page }, use) => use(new AccountDetailsPage(page)),
  transferPage: async ({ page }, use) => use(new TransferPage(page)),

  /** A brand-new customer, already logged in. Each test gets its own, so tests share no data. */
  loggedInCustomer: async ({ registerPage }, use) => {
    const customer = buildCustomer();
    await registerPage.goto();
    await registerPage.register(customer);
    await expect(registerPage.successMessage).toBeVisible();
    await use(customer);
  },
});

module.exports = { test, expect };
