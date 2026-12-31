const { BasePage } = require('./BasePage');

class RegisterPage extends BasePage {
  constructor(page) {
    super(page);
    this.registerButton = page.getByRole('button', { name: 'Register' });
    this.successMessage = page.getByText('Your account was created successfully. You are now logged in.');
  }

  /** The inputs have no <label>, so find each one through the table row that names it. */
  field(name) {
    return this.page.getByRole('row', { name, exact: true }).getByRole('textbox');
  }

  welcomeHeading(username) {
    return this.page.getByRole('heading', { name: `Welcome ${username}` });
  }

  async goto() {
    await this.open('register.htm');
  }

  async register(customer) {
    await this.field('First Name:').fill(customer.firstName);
    await this.field('Last Name:').fill(customer.lastName);
    await this.field('Address:').fill(customer.address);
    await this.field('City:').fill(customer.city);
    await this.field('State:').fill(customer.state);
    await this.field('Zip Code:').fill(customer.zipCode);
    await this.field('Phone #:').fill(customer.phone);
    await this.field('SSN:').fill(customer.ssn);
    await this.field('Username:').fill(customer.username);
    await this.field('Password:').fill(customer.password);
    await this.field('Confirm:').fill(customer.password);
    await this.registerButton.click();
  }
}

module.exports = { RegisterPage };
