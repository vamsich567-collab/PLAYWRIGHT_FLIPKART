import { test, expect } from '@playwright/test';

test('Search for a mobile phone', async ({ page }) => {

  await page.goto('https://www.flipkart.com/');

  // Find search box
  const searchBox = page.getByRole('textbox').first();

  // Enter search keyword
  await searchBox.fill('nokia');

  // Press Enter
  await searchBox.press('Enter');

  // Wait for URL to reflect search, if supported
  await expect(page).toHaveURL(/search/);

  //select praticular product from search result
  await page.getByText('Nokia 130 Music Dual Sim with Music Player, Dedicated Music Buttons').first().click();

});