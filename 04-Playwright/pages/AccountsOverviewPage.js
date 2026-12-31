const { expect } = require('@playwright/test');
const { toCents } = require('../utils/money');
const { BasePage } = require('./BasePage');

class AccountsOverviewPage extends BasePage {
  constructor(page) {
    super(page);
    this.accountLinks = page.getByRole('table').getByRole('link', { name: /^\d+$/ });
  }

  async goto() {
    await this.open('overview.htm');
  }

  accountLink(accountId) {
    return this.page.getByRole('table').getByRole('link', { name: accountId, exact: true });
  }

  /** The Balance cell: the second column of the row that holds the account's link. */
  balance(accountId) {
    return this.page
      .getByRole('row')
      .filter({ has: this.page.getByRole('link', { name: accountId, exact: true }) })
      .getByRole('cell')
      .nth(1);
  }

  async firstAccountId() {
    return this.accountLinks.first().innerText();
  }

  async balanceInCents(accountId) {
    await expect(this.balance(accountId)).toHaveText(/\d/);
    return toCents(await this.balance(accountId).innerText());
  }
}

module.exports = { AccountsOverviewPage };
