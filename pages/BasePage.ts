import { expect, Locator, Page } from '@playwright/test';

/**
 * Shared behaviour for all page objects.
 * OrangeHRM labels are not programmatically associated with their inputs, so form
 * fields are located through their label text inside the field group (`field()`),
 * which is the single place that knows about that DOM detail.
 */
export abstract class BasePage {
  constructor(protected readonly page: Page) {}

  async open(path: string): Promise<void> {
    await this.page.goto(path);
  }

  heading(name: string | RegExp): Locator {
    return this.page.getByRole('heading', { name });
  }

  async expectHeading(name: string | RegExp): Promise<void> {
    await expect(this.heading(name).first()).toBeVisible();
  }

  /** Field group containing the given label text. */
  field(label: string): Locator {
    return this.page
      .locator('.oxd-input-group')
      .filter({ has: this.page.getByText(label, { exact: true }) });
  }

  /** Input element of a labelled field (works for text and password inputs). */
  input(label: string): Locator {
    return this.field(label).locator('input').first();
  }

  async selectOption(label: string, option: string): Promise<void> {
    await this.field(label).locator('.oxd-select-text').click();
    await this.page.getByRole('option', { name: option, exact: true }).click();
  }

   /** Matches names that end with `name`, so icon-prefixed buttons such as "+ Add" still match. */
  button(name: string): Locator {
    const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return this.page.getByRole('button', { name: new RegExp(`${escaped}\\s*$`) });
  }

  requiredErrors(): Locator {
    return this.page.getByText('Required', { exact: true });
  }

  recordsFound(): Locator {
    return this.page.getByText(/\(\d+\) Records? Found/);
  }

  noRecordsFound(): Locator {
    return this.page.getByText('No Records Found').first();
  }

   async expectToast(text: string | RegExp): Promise<void> {
    await expect(this.page.locator('.oxd-toast').filter({ hasText: text }).first()).toBeVisible({
      timeout: 30_000,
    });
  }
}
