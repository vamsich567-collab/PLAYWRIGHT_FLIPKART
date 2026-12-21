import { test, expect } from '@playwright/test';

test('search YouTube for 2026 thriller movies in Telugu', async ({ page }) => {
  await page.goto('https://www.youtube.com/', { waitUntil: 'domcontentloaded' });

  const consentButtons = [
    page.getByRole('button', { name: /accept all|i agree/i }),
    page.getByRole('button', { name: /reject all/i }),
  ];
  for (const consentButton of consentButtons) {
    if (await consentButton.isVisible().catch(() => false)) {
      await consentButton.click();
      break;
    }
  }

  const searchBox = page.locator('input[name="search_query"]');
  await expect(searchBox).toBeVisible({ timeout: 30000 });
  await searchBox.fill('2026 thriller movies in telugu');
  await searchBox.press('Enter');

  await expect(page).toHaveURL(/youtube\.com\/results\?search_query=/);
  const videoResults = page.locator('ytd-video-renderer');
  await expect(videoResults.first()).toBeVisible({ timeout: 30000 });
});
