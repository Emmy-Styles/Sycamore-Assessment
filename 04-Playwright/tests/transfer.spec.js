const { test, expect } = require('../fixtures/test');
const { toCents, toDollars } = require('../utils/money');

test('transfers funds between two accounts and updates both balances', async ({
  loggedInCustomer,
  overviewPage,
  openAccountPage,
  transferPage,
}) => {
  const amount = '12.34';

  // Arrange: a new customer has one account, so open a second and record both balances.
  await overviewPage.goto();
  const from = await overviewPage.firstAccountId();
  await openAccountPage.goto();
  const to = await openAccountPage.openAccount('SAVINGS', from);
  await overviewPage.goto();
  const fromBefore = await overviewPage.balanceInCents(from);
  const toBefore = await overviewPage.balanceInCents(to);

  await transferPage.goto();
  await transferPage.transfer({ amount, from, to });

  await expect(transferPage.completeHeading).toBeVisible();
  await expect(transferPage.confirmation({ amount: `$${amount}`, from, to })).toBeVisible();

  await overviewPage.goto();
  await expect(overviewPage.balance(from)).toHaveText(toDollars(fromBefore - toCents(amount)));
  await expect(overviewPage.balance(to)).toHaveText(toDollars(toBefore + toCents(amount)));
});
