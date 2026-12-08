import { expect, test } from '@playwright/test';

test('fails every time', async () => {
  expect('broken', 'fails on purpose').toBe('working');
});
