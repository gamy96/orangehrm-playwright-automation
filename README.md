# OrangeHRM Playwright Automation Framework

A Playwright + TypeScript end-to-end automation framework for the public
[OrangeHRM demo](https://opensource-demo.orangehrmlive.com/), built with the Page Object Model.
It is a QA portfolio project that demonstrates framework design, test design techniques and CI/CD.

> **Verification status (read first):** this project was authored in an environment with no access to
> the demo site or to browser binaries. It was **type-checked and test-discovery-checked only**
> (`tsc --noEmit` passes; Playwright lists 52 browser tests per browser plus 3 API tests).
> **No test has been executed against the live application.** Locators and expected messages are
> based on knowledge of OrangeHRM 5.x and must be validated on first run. See
> [docs/AUTOMATION_STRATEGY.md](docs/AUTOMATION_STRATEGY.md#verification-status).

## Objectives
- Demonstrate a maintainable, scalable automation architecture.
- Cover smoke, regression, negative, validation and boundary scenarios.
- Run across Chromium, Firefox and WebKit locally and in GitHub Actions.
- Keep credentials out of source control.

## Technology stack
Playwright Test, TypeScript (strict), Node.js, npm, dotenv, Git/GitHub, GitHub Actions, Playwright HTML reporter.

## Architecture
```
.github/workflows/playwright.yml   CI pipeline
tests/<module>/*.spec.ts           Test suites per module (auth, dashboard, admin, pim, leave, recruitment, time, api)
tests/auth.setup.ts                Logs in once and stores the session (git-ignored .auth/user.json)
pages/                             Page objects (BasePage + one class per module)
fixtures/base.fixture.ts           Injects page objects into tests
utils/ , data/                     Helpers, data builders, static test data
docs/                              Requirements, feature inventory, test plan, test cases, strategy, bug reports
```
Key decisions: authenticated session reuse via a `setup` project; unique generated data per run;
role/placeholder locators first, with the one unavoidable CSS dependency isolated in `BasePage.field()`;
no `waitForTimeout`.

## Installation (Windows 11 / VS Code)
```powershell
npm install
npx playwright install
copy .env.example .env      # then edit .env
```

## Configuration
Set in `.env` (never commit it):
| Variable | Purpose |
|---|---|
| `ORANGEHRM_BASE_URL` | Defaults to the public demo |
| `ORANGEHRM_USERNAME` / `ORANGEHRM_PASSWORD` | Demo credentials, shown on the demo login page |

## Running tests
| Command | Description |
|---|---|
| `npm test` | All projects (Chromium, Firefox, WebKit, API) |
| `npm run test:smoke` | Tests tagged `@smoke` |
| `npm run test:regression` | Tests tagged `@regression` |
| `npm run test:api` | API tests only |
| `npm run test:headed` | Headed mode |
| `npm run test:chromium` / `test:firefox` / `test:webkit` | Single browser |
| `npm run test:report` | Open the HTML report |
| `npm run typecheck` | TypeScript check |

## Test coverage
52 browser tests per browser + 3 API tests (see [docs/TEST_CASES.md](docs/TEST_CASES.md)):
Authentication (8), Dashboard (11), Admin (10), PIM (9), Leave (5), Recruitment (6), Time (3), API (2).
Not automated: user creation/editing, leave approval/rejection, timesheet submission, Performance,
My Info edits (see Known limitations).

## Reporting
HTML report in `playwright-report/` (`npm run test:report`); screenshots and video on failure; trace on first retry.

## CI/CD
`.github/workflows/playwright.yml` runs on push/PR: install, typecheck, install browsers, run tests, upload
report and failure artifacts. Add repository secrets `ORANGEHRM_USERNAME` and `ORANGEHRM_PASSWORD`.

## Defects discovered
None confirmed yet; tests have not been executed. Log findings in [docs/BUG_REPORTS.md](docs/BUG_REPORTS.md).

## Known limitations
- Shared public demo: data resets periodically, can be slow or rate-limited, and is shared with other users.
- Unverified locators/messages (see status above); API tests use an undocumented internal endpoint.
- No public API documentation exists for the demo.

## Future improvements
Verify and tune on first live run; add user creation with cleanup; leave workflow end-to-end; visual and
accessibility checks (axe); sharding in CI; ESLint/Prettier.

## Push to GitHub
```powershell
git init
git add .
git status                      # confirm .env and .auth are NOT listed
git commit -m "Initial commit: OrangeHRM Playwright automation framework"
git branch -M main
git remote add origin https://github.com/gamy96/orangehrm-playwright-automation.git
git push -u origin main
```
Create the empty repository `orangehrm-playwright-automation` on GitHub first (no README/licence), then add the two secrets under
*Settings → Secrets and variables → Actions*.
