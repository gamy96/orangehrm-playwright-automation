import { expect, Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { CandidateData } from '../utils/testData';

export class RecruitmentPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async gotoCandidates(): Promise<void> {
    await this.open('/web/index.php/recruitment/viewCandidates');
    await this.expectHeading('Candidates');
  }

  async gotoVacancies(): Promise<void> {
    await this.open('/web/index.php/recruitment/viewJobVacancy');
    await this.expectHeading('Vacancies');
  }

  async gotoAddCandidate(): Promise<void> {
    await this.open('/web/index.php/recruitment/addCandidate');
    await this.expectHeading('Add Candidate');
  }

    async searchByKeyword(keyword: string): Promise<void> {
    // OrangeHRM's placeholder spelling varies ("separated"/"seperated"), so match either.
    await this.page.getByPlaceholder(/comma sep[ae]rated words/i).fill(keyword);
    await this.button('Search').click();
  }

  async fillCandidate(candidate: CandidateData): Promise<void> {
    await this.page.getByPlaceholder('First Name').fill(candidate.firstName);
    await this.page.getByPlaceholder('Last Name').fill(candidate.lastName);
    await this.fillEmail(candidate.email);
  }

  async fillEmail(email: string): Promise<void> {
    await this.field('Email').locator('input').fill(email);
  }

  async save(): Promise<void> {
    await this.button('Save').click();
  }

  async expectSavedCandidate(): Promise<void> {
    await this.expectToast('Successfully Saved');
    await expect(this.page).toHaveURL(/\/recruitment\/addCandidate\/\d+/);
  }
}
