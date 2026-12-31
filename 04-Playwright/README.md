# ParaBank web tests

Four Playwright tests (JavaScript) for the [ParaBank demo site](https://parabank.parasoft.com/parabank/index.htm).

## Run the tests

You need Node.js 20 or later.

```bash
npm install
npx playwright install chromium
npx playwright test
```

Open the HTML report:

```bash
npx playwright show-report
```

To watch the browser, run `npm run test:headed`. To run one test file, add its name: `npx playwright test transfer`.

## What is tested

| File | Test | Main checks |
| --- | --- | --- |
| `register.spec.js` | Register a new user | Welcome heading, success message, and one bank account in the overview |
| `login.spec.js` | Log in with a wrong password | Error message appears and the user is not logged in |
| `open-account.spec.js` | Open a Savings account | The account is in Accounts Overview and its type is SAVINGS |
| `transfer.spec.js` | Transfer $12.34 between two accounts | Success message, and both balances change by exactly $12.34 |

## Structure

| Folder | Contents |
| --- | --- |
| `pages/` | Page objects: locators and actions for each page |
| `fixtures/` | Supplies the page objects and a new, logged-in customer |
| `tests/` | The four tests |
| `utils/` | Unique customer data and money conversion |

## Design choices

- **Independent tests:** every test registers its own customer with a unique username. No test needs another to run first.
- **Locators:** ParaBank's form fields have no labels, so `getByLabel` does not work. Fields are found by role: through the table row that names them, or by position where the page gives no name.
- **No hard waits:** ParaBank loads accounts after the page opens. The tests wait for the account or balance to appear.
- **Balances in cents:** this avoids decimal rounding errors.

## Known site issues

**Errors under parallel use:** with two workers, ParaBank sometimes returned an HTTP 500 or said a brand-new username "already exists". The tests are independent, but they run one at a time to avoid this. Each test may retry once. The report marks a test that needed its retry as "flaky" instead of hiding it.

**Rate limiting:** ParaBank temporarily blocks an IP address that sends too many requests (HTTP 429). If you see a rate limit error, wait a few minutes and run again.

**Wrong passwords accepted (seen 31 December 2026):** ParaBank logged in users who gave a wrong password, and showed them another customer's accounts. While this happens, `login.spec.js` fails, and it should: the test has found a real bug. The same test passed on 30 December, when the site rejected wrong passwords. See `docs/login-bug-evidence.png`.
