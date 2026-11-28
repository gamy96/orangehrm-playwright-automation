import { expect, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class TimePage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async gotoEmployeeTimesheets(): Promise<void> {
    await this.open('/web/index.php/time/viewEmployeeTimesheet');
    await expect(this.page).toHaveURL(/\/time\/viewEmployeeTimesheet/);
    await this.expectHeading('Select Employee');
  }

  async gotoEmployeeAttendance(): Promise<void> {
    await this.open('/web/index.php/attendance/viewAttendanceRecord');
    await expect(this.page).toHaveURL(/\/attendance\/viewAttendanceRecord/);
    await this.expectHeading(/Attendance/);
  }

    /** The search form's submit button; the results table also has per-row "View" buttons. */
  viewButton() {
    return this.page.locator('form').getByRole('button', { name: 'View' });
  }

  async submitEmptyTimesheetSearch(): Promise<void> {
    await this.viewButton().click();
  }
}
