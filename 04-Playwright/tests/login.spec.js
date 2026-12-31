const { test, expect } = require('../fixtures/test');

test('shows an error when the password is wrong', async ({ loggedInCustomer, loginPage }) => {
  // Use a real username, so the password is the only thing wrong.
  await loginPage.logOut();
  await loginPage.goto();
  await loginPage.login(loggedInCustomer.username, `${loggedInCustomer.password}-wrong`);

  await expect(loginPage.errorHeading).toBeVisible();
  await expect(loginPage.errorMessage).toBeVisible();
  await expect(loginPage.logOutLink).toBeHidden();
});
