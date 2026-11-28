import { test, expect } from '../../fixtures/base.fixture';

test.describe('Time', () => {
  test('TIME-01 @smoke Employee Timesheets page loads', async ({ timePage }) => {
    await timePage.gotoEmployeeTimesheets();
    await expect(timePage.button('View')).toBeVisible();
  });

  test('TIME-02 @regression viewing a timesheet without an employee shows a required error', async ({
    timePage,
  }) => {
    await timePage.gotoEmployeeTimesheets();
    await timePage.submitEmptyTimesheetSearch();
    await expect(timePage.requiredErrors().first()).toBeVisible();
  });

  test('TIME-03 @smoke Employee Attendance Records page loads', async ({ timePage }) => {
    await timePage.gotoEmployeeAttendance();
  });
});
