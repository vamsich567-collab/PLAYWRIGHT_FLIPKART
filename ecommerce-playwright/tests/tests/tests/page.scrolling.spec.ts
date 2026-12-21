import { test } from '@playwright/test';

test('Scroll the page', async ({ page }) => {

  await page.goto('https://www.flipkart.com/');

  // Scroll down
  await page.mouse.wheel(0, 500);

  // Scroll further down
  await page.mouse.wheel(0, 600);

  // Scroll up
  //await page.mouse.wheel(0, -500);

});