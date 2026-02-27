import { Page, Locator, expect } from '@playwright/test';

export class SearchResultsPage {
  readonly page: Page;
  readonly productTitles: Locator;

  constructor(page: Page) {
    this.page = page;
    this.productTitles = page.locator('.product-title a');
  }

  async verifyProductExists(productName: string) {
    await expect(this.productTitles).toContainText(productName);
  }
}