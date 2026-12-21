import { test, expect } from '@playwright/test';

test('Verify Flipkart homepage', async ({ page }) => {

  await page.goto('https://www.flipkart.com/');

  await expect(page).toHaveURL(/flipkart/);

  // Verify search box
  await expect(
    page.getByRole('textbox').first()
  ).toBeVisible();

});