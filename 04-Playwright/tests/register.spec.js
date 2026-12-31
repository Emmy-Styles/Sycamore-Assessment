const { test, expect } = require('../fixtures/test');
const { buildCustomer } = require('../utils/customer');

test('registers a new user and creates their account', async ({ registerPage, overviewPage }) => {
  const customer = buildCustomer();

  await registerPage.goto();
  await registerPage.register(customer);

  await expect(registerPage.welcomeHeading(customer.username)).toBeVisible();
  await expect(registerPage.successMessage).toBeVisible();

  // The new user also has a bank account they can see.
  await overviewPage.goto();
  await expect(overviewPage.accountLinks).toHaveCount(1);
});
