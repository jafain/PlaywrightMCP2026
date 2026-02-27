import { Page, Locator } from '@playwright/test';

export class HomePage {
  readonly page: Page;
  readonly searchBox: Locator;
  readonly searchButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.searchBox = page.locator('input[id="small-searchterms"]');
    this.searchButton = page.locator('input[value="Search"]');
  }

  async goto() {
    await this.page.goto('https://demowebshop.tricentis.com/');
  }

  async searchFor(term: string) {
    await this.searchBox.fill(term);
    await this.searchButton.click();
  }
}