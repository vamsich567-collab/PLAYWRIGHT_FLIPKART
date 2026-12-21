import { test, expect } from '@playwright/test';

test('Add product to cart', async ({ page }) => {

  await page.goto('https://www.flipkart.com/');

  const searchBox = page.getByRole('textbox').first();

  await searchBox.fill('Laptop');
  await searchBox.press('Enter');

  // Select product
  await page.getByText(/laptop/i).first().click();

  // Example locator; confirm it matches the live UI

 const addToCart = page.getByRole('button', {name: 'ADD TO CART',exact: true});

await expect(addToCart).toBeVisible();
await addToCart.click();
});