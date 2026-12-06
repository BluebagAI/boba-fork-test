import { expect, test } from '@playwright/test';

test.describe('results demo', () => {
  test('passes on its second attempt', async ({ page }, testInfo) => {
    await page.goto('/auth/login');
    await expect(page).toHaveURL(/auth\/login/);
    expect(testInfo.retry, 'first attempt fails on purpose').toBeGreaterThan(0);
  });

  test('fails on purpose', async ({ page }) => {
    await page.goto('/auth/login');
    await expect(
      page.getByRole('heading', { name: 'This heading does not exist' })
    ).toBeVisible({
      timeout: 3000,
    });
  });
});
