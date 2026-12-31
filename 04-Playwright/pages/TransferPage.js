const { BasePage } = require('./BasePage');

class TransferPage extends BasePage {
  constructor(page) {
    super(page);
    // None of these inputs has a label. The form has one text box and two
    // dropdowns: "From account #" first, then "to account #".
    this.amount = page.getByRole('textbox');
    this.fromAccount = page.getByRole('combobox').first();
    this.toAccount = page.getByRole('combobox').nth(1);
    this.transferButton = page.getByRole('button', { name: 'Transfer' });
    this.completeHeading = page.getByRole('heading', { name: 'Transfer Complete!' });
  }

  async goto() {
    await this.open('transfer.htm');
  }

  confirmation({ amount, from, to }) {
    return this.page.getByText(
      `${amount} has been transferred from account #${from} to account #${to}.`,
    );
  }

  async transfer({ amount, from, to }) {
    await this.amount.fill(amount);
    // Accounts load after the page does. selectOption waits for them to arrive.
    await this.fromAccount.selectOption(from);
    await this.toAccount.selectOption(to);
    await this.transferButton.click();
  }
}

module.exports = { TransferPage };
