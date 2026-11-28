# Feature Inventory

**Discovery status:** the demo site was **not accessible** from the authoring environment, so nothing below
was observed live. "Expected" means taken from prior knowledge of OrangeHRM 5.x. Re-verify each row on first
live run and update the *Verified* column.

| Module | Expected features | Automated? | Verified live |
|---|---|---|---|
| Authentication | Login form, error alert, required validation, logout via user menu | Yes | No |
| Dashboard | Widgets (Time at Work, My Actions, Quick Launch, others), sidebar | Yes | No |
| Admin | System Users search (username, role, employee, status), Add/Edit/Delete user, Job/Organization/Qualifications menus | Search/filter/validation only | No |
| PIM | Employee list + search, Add Employee, Personal Details, optional login details | Yes (create/search/edit/validation) | No |
| Leave | Leave List filters, Assign Leave, Apply Leave, Entitlements, Reports | List/filter/Assign validation/Apply reachable | No |
| Time | Employee Timesheets, Attendance records, Reports, Project Info | Page load + required validation | No |
| Recruitment | Candidates, Vacancies, Add Candidate | Yes (list/search/validation/create) | No |
| My Info | Personal details of the logged-in user | Navigation only | No |
| Performance | Review/KPI configuration | Navigation only | No |
| Maintenance | Administrator re-authentication gate | Gate presence | No |

## Potential risk areas to probe on first run
Demo data resets and shared state; slow responses; autocomplete employee-name fields; date-format settings
(`yyyy-dd-mm`) that vary by configuration.
