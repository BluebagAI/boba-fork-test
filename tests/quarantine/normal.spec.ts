import { expect, test } from '@playwright/test';

test('fails, not quarantined', async () => {
  expect('broken', 'fails on purpose').toBe('working');
});
