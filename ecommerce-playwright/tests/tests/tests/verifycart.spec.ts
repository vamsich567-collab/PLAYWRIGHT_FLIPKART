import { test, expect } from '@playwright/test';

test('Verify shopping cart', async ({ page }) => {

  await page.goto('https://www.flipkart.com/');

  // Example navigation; verify actual locator
  await page.getByText('Cart', { exact: true }).click();

  // Example validation
  await expect(
    page.getByText(/cart/i).first()).toBeVisible();

});