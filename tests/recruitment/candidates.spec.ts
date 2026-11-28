import { test, expect } from '../../fixtures/base.fixture';
import { newCandidate, testData } from '../../utils/testData';

test.describe('Recruitment', () => {
  test('REC-01 @smoke Candidates page loads', async ({ recruitmentPage }) => {
    await recruitmentPage.gotoCandidates();
    await expect(recruitmentPage.button('Search')).toBeVisible();
  });

  test('REC-02 @smoke Vacancies page loads', async ({ recruitmentPage }) => {
    await recruitmentPage.gotoVacancies();
  });

  test('REC-03 @regression keyword search with no match shows "No Records Found"', async ({
    recruitmentPage,
  }) => {
    await recruitmentPage.gotoCandidates();
    await recruitmentPage.searchByKeyword(testData.search.noMatch);
    await expect(recruitmentPage.noRecordsFound()).toBeVisible();
  });

  test('REC-04 @regression Add Candidate requires name and email', async ({
    recruitmentPage,
  }) => {
    await recruitmentPage.gotoAddCandidate();
    await recruitmentPage.save();
    await expect(recruitmentPage.requiredErrors()).toHaveCount(3);
  });

  test('REC-05 @regression invalid email format is rejected', async ({
    recruitmentPage,
    page,
  }) => {
    await recruitmentPage.gotoAddCandidate();
    await recruitmentPage.fillEmail(testData.candidate.invalidEmail);
    await page.getByPlaceholder('Last Name').click();
    await expect(page.getByText('Expected format: admin@example.com')).toBeVisible();
  });

  test('REC-06 @regression a candidate can be created with valid data', async ({
    recruitmentPage,
  }) => {
    await recruitmentPage.gotoAddCandidate();
    await recruitmentPage.fillCandidate(newCandidate());
    await recruitmentPage.save();
    await recruitmentPage.expectSavedCandidate();
  });
});
