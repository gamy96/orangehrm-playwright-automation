# Automation Strategy

## Framework
Playwright Test + TypeScript (strict). Page Object Model with a `BasePage` for shared helpers; page objects expose
intent-level methods (`createEmployee`, `searchByUsername`) and tests contain the assertions.

## Locator policy
`getByRole` / `getByPlaceholder` / `getByText` first. OrangeHRM labels are not tied to their inputs, so labelled fields are
resolved through `BasePage.field(label)` (the only CSS-class dependency, plus `.oxd-select-text`, `.oxd-toast`,
`.oxd-userdropdown-tab`), isolating the cost of any future DOM change to one place. No XPath. No `waitForTimeout`
(web-first assertions auto-wait).

## Authentication & secrets
A `setup` project logs in once and stores `.auth/user.json` (git-ignored); browser projects reuse it. Auth tests opt out
with an empty storage state. Credentials come from `.env` / CI secrets via `requireEnv`.

## Data
Unique, generated records (`utils/testData.ts`); static values in `data/test-data.json`. Tests are independent and parallel-safe.

## API testing
OrangeHRM publishes no public API documentation for the demo. Two tests exercise the internal `api/v2/pim/employees`
endpoint used by the UI to check auth behaviour (401/403 anonymous, 200 + `data`/`meta.total` authenticated).
This endpoint and response shape are **unverified** and could change without notice.

## Verification status
| Check | Result |
|---|---|
| `tsc --noEmit` (strict) | Passed |
| Playwright test discovery (`--list`) | Passed: 52 tests/browser + setup, 3 API |
| Execution against live site, all browsers | **Not run** (no network/browser access when authored) |
| Selectors/messages against live DOM | **Not verified** |

Expected first-run work: confirm headings, validation messages (e.g. "Already exists", "Should not exceed 30 characters"),
and the Time/Attendance headings; adjust page objects (not expected results) where the DOM differs, and log genuine
mismatches in `BUG_REPORTS.md`.

## Execution & CI
Parallel, 1 local retry / 2 in CI, traces on first retry, screenshots and video on failure, HTML report always uploaded in CI.
