import { test as setup, expect } from '@playwright/test';
import { STORAGE_STATE } from '../playwright.config';
import { LoginPage } from '../pages/LoginPage';
import { credentials } from '../utils/testData';

// Tagged so that --grep runs (smoke/regression/api) still execute the authentication setup.
setup('authenticate and store session @smoke @regression @api', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login(credentials.username, credentials.password);
  await expect(page).toHaveURL(/\/dashboard\/index/);
  await page.context().storageState({ path: STORAGE_STATE });
});
