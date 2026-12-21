import { test, expect } from '@playwright/test';

test('Search for unavailable product', async ({ page }) => {

  await page.goto('https://www.flipkart.com/');

  const searchBox = page.getByRole('textbox').first();

  await searchBox.fill('^$&$@@$&$&');
  await searchBox.press('Enter');

  // Basic check: the search page should load
  await expect(page).toHaveURL(/search/);

});