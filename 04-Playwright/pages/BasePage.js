class BasePage {
  constructor(page) {
    this.page = page;
  }

  /** Opens a page, and says so plainly if ParaBank is rate limiting us. */
  async open(path) {
    const response = await this.page.goto(path);
    if (response?.status() === 429) {
      throw new Error('ParaBank is rate limiting this IP address (HTTP 429). Wait a few minutes, then run again.');
    }
  }
}

module.exports = { BasePage };
