import { expect, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class AdminPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async gotoUsers(): Promise<void> {
    await this.open('/web/index.php/admin/viewSystemUsers');
    await this.expectHeading('System Users');
  }

  async searchByUsername(username: string): Promise<void> {
    await this.input('Username').fill(username);
    await this.button('Search').click();
  }

  async searchByRole(role: string): Promise<void> {
    await this.selectOption('User Role', role);
    await this.button('Search').click();
  }

  async reset(): Promise<void> {
    await this.button('Reset').click();
  }

  async openAddUser(): Promise<void> {
    await this.button('Add').click();
    await expect(this.page).toHaveURL(/\/admin\/saveSystemUser/);
    await this.expectHeading('Add User');
  }
}
