import { test, expect } from '../../fixtures/base.fixture';
import { longString } from '../../utils/helpers';
import { newEmployee, testData } from '../../utils/testData';

test.describe('PIM - Employee management', () => {
  test('PIM-01 @smoke Employee Information page loads', async ({ pimPage }) => {
    await pimPage.gotoList();
    await expect(pimPage.recordsFound()).toBeVisible();
  });

    test('PIM-02 @smoke a new employee can be created', async ({ pimPage, page }) => {
    const employee = newEmployee();
    await pimPage.gotoAddEmployee();
    await pimPage.fillName(employee.firstName, employee.lastName);
    await pimPage.saveNewEmployee();
    // The success toast is transient, so assert it immediately, before waiting for navigation.
    await pimPage.expectToast('Successfully Saved');
    await expect(page).toHaveURL(/\/pim\/viewPersonalDetails\/empNumber\/\d+/);
    await pimPage.expectHeading('Personal Details');
    await expect(pimPage.firstNameInput()).toHaveValue(employee.firstName);
  });

  test('PIM-03 @regression a created employee can be found by name', async ({ pimPage }) => {
    const employee = newEmployee();
    await pimPage.createEmployee(employee);
    await pimPage.createEmployee(employee);
    // Wait for the form to hydrate; otherwise the late data load overwrites what we type.
    await expect(pimPage.firstNameInput()).toHaveValue(employee.firstName);
    await pimPage.middleNameInput().fill(employee.middleName);
    await pimPage.gotoList();
    await pimPage.searchByName(employee.firstName);
    await expect(pimPage.rowContaining(employee.firstName).first()).toBeVisible();
  });

  test('PIM-04 @regression Add Employee requires first and last name', async ({ pimPage }) => {
    await pimPage.gotoAddEmployee();
    await pimPage.saveNewEmployee();
    await expect(pimPage.requiredErrors()).toHaveCount(2);
  });

  test('PIM-05 @regression first name boundary: 31 characters is rejected', async ({
    pimPage,
    page,
  }) => {
    await pimPage.gotoAddEmployee();
    await pimPage.fillName(longString(testData.boundaries.nameMaxLength + 1), 'Boundary');
    await expect(page.getByText('Should not exceed 30 characters')).toBeVisible();
  });

  test('PIM-06 @regression first name boundary: 30 characters shows no length error', async ({
    pimPage,
    page,
  }) => {
    await pimPage.gotoAddEmployee();
    await pimPage.fillName(longString(testData.boundaries.nameMaxLength), 'Boundary');
    await page.getByPlaceholder('Last Name').press('Tab');
    await expect(page.getByText('Should not exceed 30 characters')).toHaveCount(0);
  });

   test('PIM-07 @regression employee details can be edited', async ({ pimPage, page }) => {
    const employee = newEmployee();
    await pimPage.createEmployee(employee);
    await expect(pimPage.firstNameInput()).toHaveValue(employee.firstName);
    await pimPage.middleNameInput().fill(employee.middleName);
    await expect(pimPage.middleNameInput()).toHaveValue(employee.middleName);
    await pimPage.savePersonalDetails();
    await pimPage.expectToast('Successfully Updated');
    // Reload to assert what the server persisted, not just the client-side form state.
    await page.reload();
    await expect(pimPage.firstNameInput()).toHaveValue(employee.firstName);
    await expect(pimPage.middleNameInput()).toHaveValue(employee.middleName);
  });

  test('PIM-08 @regression search with no match shows "No Records Found"', async ({
    pimPage,
  }) => {
    await pimPage.gotoList();
    await pimPage.searchByName(testData.search.noMatch);
    await expect(pimPage.noRecordsFound()).toBeVisible();
  });

  test('PIM-09 @regression Employee Id longer than the maximum is rejected', async ({
    pimPage,
    page,
  }) => {
    await pimPage.gotoAddEmployee();
    const tooLong = longString(testData.boundaries.employeeIdMaxLength + 1, '9');
    await pimPage.input('Employee Id').fill(tooLong);
    await expect(page.getByText('Should not exceed 10 characters')).toBeVisible();
  });
});
