import { expect, test } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { SearchResultsPage } from '../pages/SearchResultsPage';

test('Search for Laptop and verify 14.1-inch Laptop appears', async ({ page }) => {
  const home = new HomePage(page);
  const results = new SearchResultsPage(page);

  await home.goto();
  await home.searchFor('Laptop');
  await results.verifyProductExists('14.1-inch Laptop');
  await expect(page.locator('a', { hasText: '14.1-inch Laptop' })).toBeVisible();


  
  


  

  await page.waitForTimeout(3000); // Optional: Wait for 2 seconds to visually confirm the test results
});