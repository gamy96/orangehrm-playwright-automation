import { expect, Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { EmployeeData } from '../utils/testData';

export class PIMPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async gotoList(): Promise<void> {
    await this.open('/web/index.php/pim/viewEmployeeList');
    await this.expectHeading('Employee Information');
  }

  async gotoAddEmployee(): Promise<void> {
    await this.open('/web/index.php/pim/addEmployee');
    await this.expectHeading('Add Employee');
  }

  async fillName(firstName: string, lastName: string, middleName = ''): Promise<void> {
    await this.page.getByPlaceholder('First Name').fill(firstName);
    if (middleName) {
      await this.page.getByPlaceholder('Middle Name').fill(middleName);
    }
    await this.page.getByPlaceholder('Last Name').fill(lastName);
  }

  async saveNewEmployee(): Promise<void> {
    await this.button('Save').click();
  }

  /** Creates an employee through the UI and waits for the personal details page. */
  async createEmployee(employee: EmployeeData): Promise<void> {
    await this.gotoAddEmployee();
    await this.fillName(employee.firstName, employee.lastName);
    await this.saveNewEmployee();
    await expect(this.page).toHaveURL(/\/pim\/viewPersonalDetails\/empNumber\/\d+/, {
      timeout: 30_000,
    });
    await this.expectHeading('Personal Details');
  }

  async searchByName(name: string): Promise<void> {
    await this.input('Employee Name').fill(name);
    await this.button('Search').click();
  }

  rowContaining(text: string) {
    return this.page.getByRole('row').filter({ hasText: text });
  }

  firstNameInput() {
    return this.page.getByPlaceholder('First Name');
  }

  middleNameInput() {
    return this.page.getByPlaceholder('Middle Name');
  }

  /** The first Save button on Personal Details belongs to the name/basic-info form. */
  async savePersonalDetails(): Promise<void> {
    await this.button('Save').first().click();
  }
}
