import { expect, type Page, type Locator } from '@playwright/test';
export class GooglePage {
  readonly page: Page;
  readonly searchBox: Locator;
  readonly searchResultLinks: Locator;

  constructor(page: Page) {
    this.page = page;
    this.searchBox = page.locator('textarea[name="q"], input[name="q"]');
    this.searchResultLinks = page.locator('a:has(h3)');
  }

  async goto() {
    await this.page.goto('https://www.google.com');

    // Accept cookie consent dialog if it appears (common in EU/UK regions)
    const acceptButton = this.page.getByRole('button', { name: /accept all|i agree/i });
    if (await acceptButton.isVisible().catch(() => false)) {
      await acceptButton.click();
    }
  }

  async search(query: string) {
    await this.searchBox.fill(query);
    await this.searchBox.press('Enter');
    await this.page.waitForSelector('#search');
  }

  async clickResultByIndex(index: number = 0) {
    const resultTitle = this.searchResultLinks.nth(index);
    await resultTitle.click();
  }
}
