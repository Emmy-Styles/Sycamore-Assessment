const { BasePage } = require('./BasePage');

class LoginPage extends BasePage {
  constructor(page) {
    super(page);
    // The login inputs have no label or accessible name. The home page has only
    // these two text boxes: username first, then password.
    this.username = page.getByRole('textbox').first();
    this.password = page.getByRole('textbox').nth(1);
    this.loginButton = page.getByRole('button', { name: 'Log In' });
    this.logOutLink = page.getByRole('link', { name: 'Log Out' });
    this.errorHeading = page.getByRole('heading', { name: 'Error!' });
    this.errorMessage = page.getByText('The username and password could not be verified.');
  }

  async goto() {
    await this.open('index.htm');
  }

  async login(username, password) {
    await this.username.fill(username);
    await this.password.fill(password);
    await this.loginButton.click();
  }

  async logOut() {
    await this.logOutLink.click();
    await this.loginButton.waitFor();
  }
}

module.exports = { LoginPage };
