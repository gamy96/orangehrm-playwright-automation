import { test, expect } from '../../fixtures/base.fixture';
import { longString } from '../../utils/helpers';
import { credentials, testData } from '../../utils/testData';

test.describe('Admin - User management', () => {
  test.beforeEach(async ({ adminPage }) => {
    await adminPage.gotoUsers();
  });

  test('ADM-01 @smoke System Users page lists existing users', async ({ adminPage }) => {
    await expect(adminPage.recordsFound()).toBeVisible();
    await expect(adminPage.button('Add')).toBeVisible();
  });

  test('ADM-02 @regression search by username returns the matching user', async ({
    adminPage,
    page,
  }) => {
    // The administrator account that runs these tests always exists.
    const username = credentials.username;
    await adminPage.searchByUsername(username);
    await expect(adminPage.recordsFound()).toBeVisible();
    await expect(page.getByRole('cell', { name: username, exact: true }).first()).toBeVisible();
  });

  test('ADM-03 @regression filter by user role returns records', async ({ adminPage }) => {
    await adminPage.searchByRole('Admin');
    await expect(adminPage.recordsFound()).toBeVisible();
  });

  test('ADM-04 @regression search with no match shows "No Records Found"', async ({
    adminPage,
  }) => {
    await adminPage.searchByUsername(testData.search.noMatch);
    await expect(adminPage.noRecordsFound()).toBeVisible();
  });

  test('ADM-05 @regression reset clears the username filter', async ({ adminPage }) => {
    await adminPage.input('Username').fill(testData.search.noMatch);
    await adminPage.reset();
    await expect(adminPage.input('Username')).toHaveValue('');
  });

  test('ADM-06 @regression Add User form enforces required fields', async ({ adminPage }) => {
    await adminPage.openAddUser();
    await adminPage.button('Save').click();
    await expect(adminPage.requiredErrors().first()).toBeVisible();
    await expect.poll(() => adminPage.requiredErrors().count()).toBeGreaterThanOrEqual(4);
  });

  test('ADM-07 @regression duplicate username is rejected', async ({ adminPage, page }) => {
    await adminPage.openAddUser();
    await adminPage.input('Username').fill(credentials.username);
    await adminPage.input('Username').press('Tab');
    await expect(page.getByText('Already exists')).toBeVisible();
  });

  test('ADM-08 @regression mismatched password confirmation is rejected', async ({
    adminPage,
    page,
  }) => {
    await adminPage.openAddUser();
    await adminPage.input('Password').fill('Abcd1234!');
    await adminPage.input('Confirm Password').fill('Different1!');
    await adminPage.input('Confirm Password').press('Tab');
    await expect(page.getByText('Passwords do not match')).toBeVisible();
  });

  test('ADM-09 @regression too-short password violates minimum length', async ({
    adminPage,
    page,
  }) => {
    await adminPage.openAddUser();
    await adminPage.input('Password').fill(testData.boundaries.passwordTooShort);
    await adminPage.input('Password').press('Tab');
    await expect(page.getByText(/Should have at least \d+ characters/)).toBeVisible();
  });

  test('ADM-10 @regression username longer than the maximum is rejected', async ({
    adminPage,
    page,
  }) => {
    await adminPage.openAddUser();
    await adminPage.input('Username').fill(longString(41));
    await adminPage.input('Username').press('Tab');
    await expect(page.getByText(/Should not exceed \d+ characters/)).toBeVisible();
  });
});
