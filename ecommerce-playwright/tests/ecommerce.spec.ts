import { test, expect } from '@playwright/test';

test('Open E-Commerce website', async ({ page }) => {

  await page.goto('https://www.flipkart.com/');

  await expect(page).toHaveURL(/flipkart/);

});