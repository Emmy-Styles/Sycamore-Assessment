const { BasePage } = require('./BasePage');

class AccountDetailsPage extends BasePage {
  constructor(page) {
    super(page);
    this.heading = page.getByRole('heading', { name: 'Account Details' });
  }

  /** The value cell beside a name such as "Account Type:". */
  detail(name) {
    return this.page
      .getByRole('row')
      .filter({ has: this.page.getByRole('cell', { name, exact: true }) })
      .getByRole('cell')
      .nth(1);
  }
}

module.exports = { AccountDetailsPage };
