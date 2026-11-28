import { test, expect } from '../../fixtures/base.fixture';
import { credentials, testData } from '../../utils/testData';

// Authentication tests must start logged out.
test.use({ storageState: { cookies: [], origins: [] } });

test.describe('Authentication', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test('AUTH-01 @smoke valid credentials log the user in to the dashboard', async ({
    loginPage,
    dashboardPage,
  }) => {
    await loginPage.login(credentials.username, credentials.password);
    await dashboardPage.expectLoaded();
  });

  test('AUTH-02 @regression unknown username is rejected', async ({ loginPage, page }) => {
    await loginPage.login(testData.invalidLogin.unknownUsername, credentials.password);
    await expect(loginPage.invalidCredentialsMessage()).toBeVisible();
    await expect(page).toHaveURL(/\/auth\/login/);
  });

  test('AUTH-03 @regression wrong password is rejected', async ({ loginPage, page }) => {
    await loginPage.login(credentials.username, testData.invalidLogin.wrongPassword);
    await expect(loginPage.invalidCredentialsMessage()).toBeVisible();
    await expect(page).toHaveURL(/\/auth\/login/);
  });

  test('AUTH-04 @regression empty credentials show required-field errors', async ({
    loginPage,
  }) => {
    await loginPage.loginButton.click();
    await expect(loginPage.requiredErrors()).toHaveCount(2);
    await loginPage.expectOnLoginPage();
  });

  test('AUTH-05 @regression username without password shows a required error on password', async ({
    loginPage,
  }) => {
    await loginPage.usernameInput.fill(credentials.username);
    await loginPage.loginButton.click();
    await expect(loginPage.requiredErrors()).toHaveCount(1);
  });

  test('AUTH-06 @smoke logout returns the user to the login page', async ({
    loginPage,
    dashboardPage,
  }) => {
    await loginPage.login(credentials.username, credentials.password);
    await dashboardPage.expectLoaded();
    await dashboardPage.logout();
    await loginPage.expectOnLoginPage();
  });

  test('AUTH-07 @regression protected page redirects unauthenticated users to login', async ({
    page,
    loginPage,
  }) => {
    await page.goto('/web/index.php/pim/viewEmployeeList');
    await loginPage.expectOnLoginPage();
  });

  test('AUTH-08 @regression protected page is inaccessible after logout', async ({
    page,
    loginPage,
    dashboardPage,
  }) => {
    await loginPage.login(credentials.username, credentials.password);
    await dashboardPage.expectLoaded();
    await dashboardPage.logout();
    await page.goto('/web/index.php/dashboard/index');
    await loginPage.expectOnLoginPage();
  });
});
