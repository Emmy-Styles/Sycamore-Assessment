# Sycamore QA Assessment

QA deliverables for the assessment tasks. Two systems are under test:

- **A wallet → bank transfer feature**, described only as a written spec (business-logic tasks). There is no running app, so these deliverables are documents and test designs.
- **ParaBank**, Parasoft's public demo bank (`https://parabank.parasoft.com/parabank/`), used for the hands-on API, UI and security tasks.

## Repository structure

| Folder | Task | Deliverables |
| --- | --- | --- |
| `02-Postman` | API testing + wallet scenarios | `ParaBank.postman_collection.json`, `ParaBank.postman_environment.json`, `Negative Test Results.docx`, Runner screenshot, and `Wallet Transfer Test Scenarios.docx` (the wallet business-logic task) |
| `04-Playwright` | Web automation | Playwright Test project (page objects + fixtures), its own `README.md`, HTML-report screenshot and a login-bug evidence capture |
| `06-Bug Reports` | Bug reports | `Bug Report.xlsx` — the two most important issues found |
| `07-Test Cases` | Test cases | `Transfer Test Cases.xlsx` — 8 cases for the wallet transfer feature |

> The security task (register two users, test authorisation, error handling and failure scenarios) was completed but its results document is **not yet in this repo** — see *What I'd do next*.

## How to run each part

### Prerequisites
- **Node.js 20+** (for Playwright).
- **Postman** (desktop app) or the **Postman CLI** / **Newman** (for the API collection).

### 02 — API testing (Postman)
1. In Postman, click **Import** and add both `ParaBank.postman_collection.json` and `ParaBank.postman_environment.json`.
2. Select the **ParaBank** environment (top right).
3. Open the **ParaBank Transfer API** collection → **Run** → start the run. The screenshot in this folder shows a reference run.

Command-line alternative (Postman CLI):
```bash
postman collection run "02-Postman/ParaBank.postman_collection.json" \
  -e "02-Postman/ParaBank.postman_environment.json"
```
Part A (login → list accounts → transfer → balance checks) passes. **Part B is designed to fail where the API is wrong** — each failure is a real defect (e.g. a transfer that accepts a negative amount), documented in `Negative Test Results.docx`.

### 04 — Web automation (Playwright)
```bash
cd 04-Playwright
npm install
npx playwright install chromium
npx playwright test          # runs the 4 tests in Chromium and writes the HTML report
npx playwright show-report   # opens the HTML report
```
`baseURL` is set in `playwright.config.js`; tests use page objects (`pages/`) and fixtures (`fixtures/`), with role/text locators and no hard waits. See `04-Playwright/README.md` for details and known site issues.

### 06 / 07 — Spreadsheets and documents
Open the `.xlsx` and `.docx` files directly (Excel / Google Sheets / Word / Google Docs). No run step.

## Time spent (approximate)

> These are **estimates of effort** — please replace them with your own actual times before submitting.

| Section | Approx. time |
| --- | --- |
| Task 1 — Wallet transfer scenarios, risks & questions | 2.0 h |
| Task 2 — Postman collection + negative tests | 3.0 h |
| Task 4 — Playwright suite | 4.0 h |
| Task 5 — Security / error / failure tests | 2.0 h |
| Task 6 — Bug reports | 1.0 h |
| Task 7 — Test cases | 1.0 h |
| **Total** | **~13 h** |

## Assumptions

**Wallet transfer feature (spec-based tasks).** The brief leaves gaps; these are the load-bearing assumptions:
- The **fee is not counted** toward the daily KYC limit (only the transfer amount is). Test cases are built so the result holds either way.
- The **daily limit resets at midnight Nigerian time (WAT)**; changing the device clock has no effect.
- A **failed/returned transfer refunds the amount *and* the fee**.
- **"Own account"** means the user's own wallet (blocking a wallet-to-wallet self-send); transfers to the user's accounts at other banks are allowed.
- Duplicate protection is keyed on a **unique request ID** per transfer.

**ParaBank (hands-on tasks).**
- Tests use ParaBank's **public shared demo**. For the API collection the default login is the well-known `john` / `demo`; the Playwright tests **register a fresh, uniquely-named user each run**, so they don't depend on shared data.
- ParaBank **recycles account numbers and resets periodically**, so exact balances vary between runs and can be changed by other users of the sandbox. Authorisation/validation findings are reproducible; exact figures are not.
- The site is occasionally unstable (HTTP 429 rate-limiting and random 500s), so the Playwright config uses **one retry** and a **single worker**.
- All money involved is **fake**; ParaBank is a deliberately insecure practice site.

## What I'd do next (unfinished / improvements)

- **Add the Security task results** (`05-Security/`): the authorisation, error-handling and failure findings (including that the transfer API moves money with no login or ownership check, and that account data is readable unauthenticated). The write-up exists and should be committed here.
- **Stop depending on the shared demo account.** Register a dedicated ParaBank user for the Postman collection too (as the Playwright tests already do), so balance assertions aren't disturbed by other users.
- **Add CI** (GitHub Actions): run the Playwright suite and a Newman run of the Postman collection on every push, publishing the HTML report as an artifact.
- **Broaden the Playwright suite:** cross-browser (Firefox/WebKit), the 3-wrong-PIN lockout and self-transfer rules, and API-level auth assertions alongside the UI checks. The wrong-password login test currently tracks live site behaviour, which has been intermittent.
- **Attach screenshots** to the bug reports alongside the request/response evidence.
- **Confirm repository visibility is Private** if this work should not be public.
