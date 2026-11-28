# Test Plan

## Scope
In: auth, dashboard, admin (read/validate), PIM, leave (read/validate), recruitment, time (read/validate), one API check.
Out: performance/load, security testing, mobile, visual regression, email/notifications, data-destructive admin actions.

## Approach
Risk-based UI automation with Playwright; smoke (`@smoke`) for critical paths, regression (`@regression`) for validations and negatives.
Techniques: equivalence partitioning, boundary value analysis (30/31-char names, 10/11-char ID), negative testing, state-based (login/logout).

## Environment
Public demo (shared, resettable). Browsers: Chromium, Firefox, WebKit (latest Playwright builds). Node 22.

## Entry / exit criteria
Entry: demo reachable; credentials supplied via environment. Exit: smoke 100% pass; regression failures triaged as app defect, environment or automation defect.

## Data strategy
Unique generated names/emails per run; no edits to pre-existing demo records; no deletions.

## Risks
Shared demo instability, periodic reset, rate limiting, unverified locators (mitigation: first-run validation and retries in CI).

## Deliverables
Test code, HTML report, docs, bug reports.
