import { test as base } from '@playwright/test';
import { AdminPage } from '../pages/AdminPage';
import { DashboardPage } from '../pages/DashboardPage';
import { LeavePage } from '../pages/LeavePage';
import { LoginPage } from '../pages/LoginPage';
import { PIMPage } from '../pages/PIMPage';
import { RecruitmentPage } from '../pages/RecruitmentPage';
import { TimePage } from '../pages/TimePage';

interface PageFixtures {
  loginPage: LoginPage;
  dashboardPage: DashboardPage;
  adminPage: AdminPage;
  pimPage: PIMPage;
  leavePage: LeavePage;
  recruitmentPage: RecruitmentPage;
  timePage: TimePage;
}

/** Test object that injects ready-to-use page objects. */
export const test = base.extend<PageFixtures>({
  loginPage: async ({ page }, use) => use(new LoginPage(page)),
  dashboardPage: async ({ page }, use) => use(new DashboardPage(page)),
  adminPage: async ({ page }, use) => use(new AdminPage(page)),
  pimPage: async ({ page }, use) => use(new PIMPage(page)),
  leavePage: async ({ page }, use) => use(new LeavePage(page)),
  recruitmentPage: async ({ page }, use) => use(new RecruitmentPage(page)),
  timePage: async ({ page }, use) => use(new TimePage(page)),
});

export { expect } from '@playwright/test';
