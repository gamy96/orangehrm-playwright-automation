import { test, expect } from '../../fixtures/base.fixture';

test.describe('Leave', () => {
  test('LV-01 @smoke Leave List page loads with its filters', async ({ leavePage }) => {
    await leavePage.gotoLeaveList();
    await expect(leavePage.field('Show Leave with Status')).toBeVisible();
    await expect(leavePage.field('Leave Type')).toBeVisible();
    await expect(leavePage.button('Search')).toBeVisible();
  });

  test('LV-02 @regression searching the leave list returns a result state', async ({
    leavePage,
  }) => {
    await leavePage.gotoLeaveList();
    await leavePage.search();
    await expect(leavePage.recordsFound().or(leavePage.noRecordsFound())).toBeVisible();
  });

  test('LV-03 @regression status filter offers the expected leave statuses', async ({
    leavePage,
    page,
  }) => {
    await leavePage.gotoLeaveList();
    await leavePage.openStatusDropdown();
    for (const status of ['Rejected', 'Cancelled', 'Pending Approval', 'Scheduled', 'Taken']) {
      await expect(page.getByRole('option', { name: status, exact: true })).toBeVisible();
    }
  });

  test('LV-04 @regression Assign Leave enforces required fields', async ({ leavePage }) => {
    await leavePage.gotoAssignLeave();
    await leavePage.button('Assign').click();
    await expect(leavePage.requiredErrors().first()).toBeVisible();
  });

  test('LV-05 @smoke Apply Leave page is reachable', async ({ leavePage }) => {
    await leavePage.gotoApplyLeave();
  });
});
