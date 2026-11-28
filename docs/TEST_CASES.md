# Test Cases

Automated cases map 1:1 to test titles. **Status: not executed against the live site.**

| ID | Tag | Scenario / expected result | File |
|---|---|---|---|
| ADM-01 | @smoke | System Users page lists existing users | `tests/admin/users.spec.ts` |
| ADM-02 | @regression | search by username returns the matching user | `tests/admin/users.spec.ts` |
| ADM-03 | @regression | filter by user role returns records | `tests/admin/users.spec.ts` |
| ADM-04 | @regression | search with no match shows  | `tests/admin/users.spec.ts` |
| ADM-05 | @regression | reset clears the username filter | `tests/admin/users.spec.ts` |
| ADM-06 | @regression | Add User form enforces required fields | `tests/admin/users.spec.ts` |
| ADM-07 | @regression | duplicate username is rejected | `tests/admin/users.spec.ts` |
| ADM-08 | @regression | mismatched password confirmation is rejected | `tests/admin/users.spec.ts` |
| ADM-09 | @regression | too-short password violates minimum length | `tests/admin/users.spec.ts` |
| ADM-10 | @regression | username longer than the maximum is rejected | `tests/admin/users.spec.ts` |
| API-01 | @regression | unauthenticated request to a protected endpoint is rejected | `tests/api/session.api.spec.ts` |
| API-02 | @regression | authenticated request returns a paged employee list | `tests/api/session.api.spec.ts` |
| AUTH-01 | @smoke | valid credentials log the user in to the dashboard | `tests/auth/login.spec.ts` |
| AUTH-02 | @regression | unknown username is rejected | `tests/auth/login.spec.ts` |
| AUTH-03 | @regression | wrong password is rejected | `tests/auth/login.spec.ts` |
| AUTH-04 | @regression | empty credentials show required-field errors | `tests/auth/login.spec.ts` |
| AUTH-05 | @regression | username without password shows a required error on password | `tests/auth/login.spec.ts` |
| AUTH-06 | @smoke | logout returns the user to the login page | `tests/auth/login.spec.ts` |
| AUTH-07 | @regression | protected page redirects unauthenticated users to login | `tests/auth/login.spec.ts` |
| AUTH-08 | @regression | protected page is inaccessible after logout | `tests/auth/login.spec.ts` |
| DASH-01 | @smoke | dashboard loads after login | `tests/dashboard/dashboard.spec.ts` |
| DASH-02 | @smoke | sidebar exposes the main modules | `tests/dashboard/dashboard.spec.ts` |
| DASH-03 | @regression | key dashboard widgets are displayed | `tests/dashboard/dashboard.spec.ts` |
| DASH-04 | @regression | Sidebar navigates to each of 7 modules (Admin, PIM, Leave, Time, Recruitment, My Info, Performance) - data-driven, 7 tests | `tests/dashboard/dashboard.spec.ts` |
| DASH-05 | @regression | Maintenance requires administrator re-authentication | `tests/dashboard/dashboard.spec.ts` |
| LV-01 | @smoke | Leave List page loads with its filters | `tests/leave/leave.spec.ts` |
| LV-02 | @regression | searching the leave list returns a result state | `tests/leave/leave.spec.ts` |
| LV-03 | @regression | status filter offers the expected leave statuses | `tests/leave/leave.spec.ts` |
| LV-04 | @regression | Assign Leave enforces required fields | `tests/leave/leave.spec.ts` |
| LV-05 | @smoke | Apply Leave page is reachable | `tests/leave/leave.spec.ts` |
| PIM-01 | @smoke | Employee Information page loads | `tests/pim/employees.spec.ts` |
| PIM-02 | @smoke | a new employee can be created | `tests/pim/employees.spec.ts` |
| PIM-03 | @regression | a created employee can be found by name | `tests/pim/employees.spec.ts` |
| PIM-04 | @regression | Add Employee requires first and last name | `tests/pim/employees.spec.ts` |
| PIM-05 | @regression | first name boundary: 31 characters is rejected | `tests/pim/employees.spec.ts` |
| PIM-06 | @regression | first name boundary: 30 characters shows no length error | `tests/pim/employees.spec.ts` |
| PIM-07 | @regression | employee details can be edited | `tests/pim/employees.spec.ts` |
| PIM-08 | @regression | search with no match shows  | `tests/pim/employees.spec.ts` |
| PIM-09 | @regression | Employee Id longer than the maximum is rejected | `tests/pim/employees.spec.ts` |
| REC-01 | @smoke | Candidates page loads | `tests/recruitment/candidates.spec.ts` |
| REC-02 | @smoke | Vacancies page loads | `tests/recruitment/candidates.spec.ts` |
| REC-03 | @regression | keyword search with no match shows  | `tests/recruitment/candidates.spec.ts` |
| REC-04 | @regression | Add Candidate requires name and email | `tests/recruitment/candidates.spec.ts` |
| REC-05 | @regression | invalid email format is rejected | `tests/recruitment/candidates.spec.ts` |
| REC-06 | @regression | a candidate can be created with valid data | `tests/recruitment/candidates.spec.ts` |
| TIME-01 | @smoke | Employee Timesheets page loads | `tests/time/time.spec.ts` |
| TIME-02 | @regression | viewing a timesheet without an employee shows a required error | `tests/time/time.spec.ts` |
| TIME-03 | @smoke | Employee Attendance Records page loads | `tests/time/time.spec.ts` |
| AUTH-SETUP | @smoke | Valid login stores a reusable session | `tests/auth.setup.ts` |

## Manual / not automated
- Create/edit/delete system user (employee autocomplete, data mutation)
- Leave approval/rejection (requires seeded leave requests)
- Timesheet entry/submission, attendance punch in/out
- Performance and My Info edits
