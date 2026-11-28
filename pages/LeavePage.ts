import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class LeavePage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async gotoLeaveList(): Promise<void> {
    await this.open('/web/index.php/leave/viewLeaveList');
    await this.expectHeading('Leave List');
  }

  async gotoAssignLeave(): Promise<void> {
    await this.open('/web/index.php/leave/assignLeave');
    await this.expectHeading('Assign Leave');
  }

  async gotoApplyLeave(): Promise<void> {
    await this.open('/web/index.php/leave/applyLeave');
    await this.expectHeading('Apply Leave');
  }

  async search(): Promise<void> {
    await this.button('Search').click();
  }

  async openStatusDropdown(): Promise<void> {
    await this.field('Show Leave with Status').locator('.oxd-select-text').click();
  }
}
