import { test, expect } from '@playwright/test';

test('Verify search result page', async ({ page }) => {

  await page.goto('https://www.flipkart.com/');

  const searchBox = page.getByRole('textbox').first();

  await searchBox.fill('Laptop');
  await searchBox.press('Enter');

  // Verify search results page loaded
  await expect(page).toHaveURL(/search/);

  // Check for some product-related text
 await expect(page.getByText(/laptop/i).first()).toBeVisible();

});