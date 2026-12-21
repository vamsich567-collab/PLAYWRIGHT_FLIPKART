//import { test, expect } from '@playwright/test';

//test('test', async ({ page }) => {
 // await page.goto('https://www.flipkart.com/');
  //await page.getByRole('textbox', { name: 'Phone Number' }).click();
  //await page.getByRole('textbox', { name: 'Phone Number' }).fill('9491624058');
  //await page.getByRole('button', { name: 'Continue' }).click();
  //await page.locator('div').filter({ hasText: '✕LoginGet access to your' }).first().click();
  //await page.getByRole('spinbutton').first().fill('5');
  //await page.getByRole('spinbutton').nth(1).fill('2');
  //await page.getByRole('spinbutton').nth(2).fill('1');
  //await page.getByRole('spinbutton').nth(3).fill('7');
  //await page.getByRole('spinbutton').nth(4).fill('6');
  //await page.getByRole('spinbutton').nth(5).fill('5');
  //await page.getByRole('button', { name: 'Verify' }).click();
  //await page.getByRole('link', { name: 'Electronics' }).click();
  //await page.getByRole('link', { name: 'Laptops' }).click();
  //await page.locator('div:nth-child(2) > div > div > .S0f9kM > div > .ThdfW9 > .hKE1H7 > div:nth-child(2) > .css-g5y9jx.r-13awgt0 > div > div > div > a').first().click();
  //const page1Promise = page.waitForEvent('popup');
  //await page.getByRole('link', { name: 'HP 15 (i5 14th Gen) Intel Core 5 120U - (16 GB/512 GB SSD/Windows 11 Home) 15-' }).click();
  //const page1 = await page1Promise;
  //await page1.getByRole('link', { name: 'Cart 1 Cart' }).click();
 // await page1.getByText('Remove').click();
//});


import { test, expect } from '@playwright/test';

test('Flipkart Login using Mobile Number and OTP', async ({ page }) => {

  // Step 1: Open Flipkart
  await page.goto('https://www.flipkart.com/');

  // Step 2: Click Login
  await page.getByText('Login', { exact: true }).first().click();

  // Step 3: Enter mobile number
  await page.locator('input[type="text"]').first().fill('9491624058');
 
    // Step 4: Click Request OTP
  await page.getByRole('button', {name: /request otp/i}).click();

  // Step 5: Wait for manual OTP entry
  const otp = await page.evaluate(() => {
    return new Promise<string>((resolve) => {
      const value = window.prompt('Enter OTP received on your mobile:');
      resolve(value || '');
    });
  });

  // Step 6: Enter OTP
  await page.locator('input').last().fill(otp);

  // Step 7: Verify OTP
  await page.getByRole('button', {
    name: /verify|continue|submit/i
  }).click();

  // Step 8: Verify login
  await expect(page.getByText(/my account/i)).toBeVisible({
    timeout: 15000
  });

});
