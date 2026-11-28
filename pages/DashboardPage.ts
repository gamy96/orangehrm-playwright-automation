import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class DashboardPage extends BasePage {
  readonly sidebar: Locator;

  constructor(page: Page) {
    super(page);
    this.sidebar = page.getByRole('navigation', { name: 'Sidepanel' });
  }

  async goto(): Promise<void> {
    await this.open('/web/index.php/dashboard/index');
    await this.expectLoaded();
  }

  async expectLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(/\/dashboard\/index/);
    await this.expectHeading('Dashboard');
  }

  sidebarLink(name: string): Locator {
    return this.sidebar.getByRole('link', { name, exact: true });
  }

  async navigateTo(moduleName: string): Promise<void> {
    await this.sidebarLink(moduleName).click();
  }

  widget(title: string): Locator {
    return this.page.getByText(title, { exact: true });
  }

  async logout(): Promise<void> {
    await this.page.locator('.oxd-userdropdown-tab').click();
    await this.page.getByRole('menuitem', { name: 'Logout' }).click();
  }
}
