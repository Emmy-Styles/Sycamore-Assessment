const { expect } = require('@playwright/test');
const { BasePage } = require('./BasePage');

class OpenAccountPage extends BasePage {
  constructor(page) {
    super(page);
    // The dropdowns have no label, so identify the type dropdown by its options.
    this.accountType = page
      .getByRole('combobox')
      .filter({ has: page.getByRole('option', { name: 'SAVINGS' }) });
    this.fundingAccount = page
      .getByRole('combobox')
      .filter({ hasNot: page.getByRole('option', { name: 'SAVINGS' }) });
    this.openButton = page.getByRole('button', { name: 'Open New Account' });
    this.openedHeading = page.getByRole('heading', { name: 'Account Opened!' });
    this.newAccountLink = page
      .getByRole('paragraph')
      .filter({ hasText: 'Your new account number:' })
      .getByRole('link');
  }

  async goto() {
    await this.open('openaccount.htm');
  }

  /** Opens an account of the given type and returns its number. */
  async openAccount(type, fundingAccountId) {
    await this.accountType.selectOption({ label: type });
    // Accounts load after the page does. selectOption waits for this one to arrive.
    await this.fundingAccount.selectOption(fundingAccountId);
    await this.openButton.click();
    await expect(this.openedHeading).toBeVisible();
    await expect(this.newAccountLink).toHaveText(/^\d+$/);
    return this.newAccountLink.innerText();
  }
}

module.exports = { OpenAccountPage };
