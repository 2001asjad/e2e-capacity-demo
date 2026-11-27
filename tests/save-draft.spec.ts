import { test, expect } from '@playwright/test';
test('save draft shows confirmation', async ({ page }) => {
  await page.goto('/flaky');
  await expect(page.locator('#status')).toHaveText('Saved', { timeout: 1000 });
});
