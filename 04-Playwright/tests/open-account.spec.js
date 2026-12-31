const { test, expect } = require('../fixtures/test');

test('opens a savings account that appears in Accounts Overview', async ({
  loggedInCustomer,
  overviewPage,
  openAccountPage,
  accountDetailsPage,
}) => {
  await overviewPage.goto();
  const existingAccount = await overviewPage.firstAccountId();

  await openAccountPage.goto();
  const newAccount = await openAccountPage.openAccount('SAVINGS', existingAccount);
  expect(newAccount).not.toBe(existingAccount);

  await overviewPage.goto();
  await expect(overviewPage.accountLink(newAccount)).toBeVisible();
  await expect(overviewPage.accountLinks).toHaveCount(2);

  // The overview does not show the account type, so check it on the details page.
  await overviewPage.accountLink(newAccount).click();
  await expect(accountDetailsPage.heading).toBeVisible();
  await expect(accountDetailsPage.detail('Account Type:')).toHaveText('SAVINGS');
});
