import { test, expect } from '../../fixtures/base.fixture';

const modules = [
  { name: 'Admin', url: /\/admin\// },
  { name: 'PIM', url: /\/pim\// },
  { name: 'Leave', url: /\/leave\// },
  { name: 'Time', url: /\/time\// },
  { name: 'Recruitment', url: /\/recruitment\// },
  { name: 'My Info', url: /\/pim\/viewPersonalDetails/ },
  { name: 'Performance', url: /\/performance\// },
];

test.describe('Dashboard', () => {
  test.beforeEach(async ({ dashboardPage }) => {
    await dashboardPage.goto();
  });

  test('DASH-01 @smoke dashboard loads after login', async ({ dashboardPage, page }) => {
    await expect(page).toHaveURL(/\/dashboard\/index/);
    await dashboardPage.expectHeading('Dashboard');
  });

  test('DASH-02 @smoke sidebar exposes the main modules', async ({ dashboardPage }) => {
    for (const { name } of modules) {
      await expect(dashboardPage.sidebarLink(name), `sidebar link "${name}"`).toBeVisible();
    }
  });

  test('DASH-03 @regression key dashboard widgets are displayed', async ({ dashboardPage }) => {
    for (const title of ['Time at Work', 'My Actions', 'Quick Launch']) {
      await expect(dashboardPage.widget(title), `widget "${title}"`).toBeVisible();
    }
  });

  for (const { name, url } of modules) {
    test(`DASH-04 @regression sidebar navigates to ${name}`, async ({ dashboardPage, page }) => {
      await dashboardPage.navigateTo(name);
      await expect(page).toHaveURL(url);
    });
  }

  test('DASH-05 @regression Maintenance requires administrator re-authentication', async ({
    dashboardPage,
    page,
  }) => {
    await dashboardPage.navigateTo('Maintenance');
    await expect(page).toHaveURL(/\/maintenance\//);
    await expect(dashboardPage.button('Confirm')).toBeVisible();
  });
});
