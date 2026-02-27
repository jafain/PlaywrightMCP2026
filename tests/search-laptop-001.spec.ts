import { test, expect } from '@playwright/test';

test('Search for Laptop and verify 14.1-inch Laptop appears', async ({ page }) => {
  // Step 1: Navigate to the homepage
  await page.goto('https://demowebshop.tricentis.com/');

  // Step 2: Search for 'Laptop'
  await page.fill('input[name="q"]', 'Laptop');
  await page.click('input[value="Search"]');

  // Step 3: Verify '14.1-inch Laptop' is in the results
  const product = page.locator('a', { hasText: '14.1-inch Laptop' });
  await expect(product).toBeVisible();
});