// spec: specs/flipkart-live-test-plan.md
// seed: seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Valid product search returns relevant results', () => {
  test('Valid product search returns relevant results', async ({ page }) => {
    // 1. Open the homepage.
    await page.goto('https://www.flipkart.com/');

    // 2. Locate the header search control and enter `iphone`.
    const searchBox = page.getByRole('textbox', { name: /search for products/i });
    await expect(searchBox).toBeVisible();
    await searchBox.fill('iphone');

    // 3. Submit using Enter.
    await searchBox.press('Enter');

    // 4. Wait for the URL to include the iphone search parameter.
    await expect(page).toHaveURL(/search\?q=iphone/i);

    // 5. Verify a visible result summary for iphone.
    await expect(
      page.getByText(/Showing .* results for "iphone"/i)
    ).toBeVisible();

    // 6. Inspect at least three product links and verify relevant names and prices.
    const iphoneProductLinks = page.getByRole('link', { name: /^((Bestseller )?Apple )?iPhone/i });

    await expect(iphoneProductLinks.first()).toBeVisible();
    await expect(iphoneProductLinks.nth(1)).toBeVisible();
    await expect(iphoneProductLinks.nth(2)).toBeVisible();

    const productCount = await iphoneProductLinks.count();
    expect(productCount).toBeGreaterThanOrEqual(3);

    for (let index = 0; index < 3; index += 1) {
      const productLink = iphoneProductLinks.nth(index);
      await expect(productLink).toBeVisible();
      await expect(productLink).toContainText(/iPhone/i);
      await expect(productLink).toContainText(/₹[\d,]+/);
      await expect(productLink).toHaveAttribute('href', /\/.*\/p\/|\/search/i);
    }
  });
});
