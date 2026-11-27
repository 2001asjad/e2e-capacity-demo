import { test, expect } from '@playwright/test';
for (const n of [1, 2, 3]) {
  test(`feature 13 check ${n}`, async ({ page }) => {
    await page.goto('/item/13-' + n);
    await expect(page.locator('#status')).toHaveText('Ready');
  });
}
