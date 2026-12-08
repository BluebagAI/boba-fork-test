import { expect, test } from '@playwright/test';

test('passes', async () => {
  expect(1 + 1).toBe(2);
});

test('fails every run, to be quarantined', async () => {
  expect(1 + 1, 'fails on purpose').toBe(3);
});
