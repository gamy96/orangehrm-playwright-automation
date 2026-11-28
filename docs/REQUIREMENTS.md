# Requirements

**Scope:** functional UI behaviour of the OrangeHRM public demo plus basic session/API behaviour.
**Status:** requirements below are *inferred from the application's expected behaviour* (OrangeHRM 5.x), not from
a vendor specification, and were not confirmed in a live session when authored.

| ID | Requirement | Module |
|---|---|---|
| R-AUTH-1 | Valid credentials grant access to the dashboard | Auth |
| R-AUTH-2 | Invalid credentials are rejected with an error | Auth |
| R-AUTH-3 | Username and password are mandatory | Auth |
| R-AUTH-4 | Logout ends the session; protected pages redirect to login | Auth |
| R-DASH-1 | Dashboard shows widgets and a sidebar to all permitted modules | Dashboard |
| R-ADM-1 | Admin can list, search and filter system users | Admin |
| R-ADM-2 | Add User enforces required fields, unique username, password rules | Admin |
| R-PIM-1 | Employees can be created, searched and edited | PIM |
| R-PIM-2 | Name and ID fields enforce required/maximum-length rules | PIM |
| R-LV-1 | Leave list is searchable and filterable by status | Leave |
| R-LV-2 | Assign Leave enforces required fields | Leave |
| R-REC-1 | Candidates and vacancies are listed; candidates searchable | Recruitment |
| R-REC-2 | Add Candidate enforces required fields and email format | Recruitment |
| R-TIME-1 | Timesheet and attendance views are reachable; employee is mandatory for timesheet lookup | Time |
| R-API-1 | Protected endpoints reject unauthenticated requests | API |
