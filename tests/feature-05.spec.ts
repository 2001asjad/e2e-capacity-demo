import { test, expect } from '@playwright/test';
for (const n of [1, 2, 3]) {
  test(`feature 05 check ${n}`, async ({ page }) => {
    await page.goto('/item/05-' + n);
    await expect(page.locator('#status')).toHaveText('Ready');
  });
}
