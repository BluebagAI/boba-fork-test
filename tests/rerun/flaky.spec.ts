import { existsSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test } from '@playwright/test';

// Fails the first time it runs in a checkout, passes every time after.
test('fails once, then passes', async () => {
  const marker = join(process.cwd(), '.rerun-marker');
  const seen = existsSync(marker);
  if (!seen) writeFileSync(marker, 'first attempt failed\n');
  expect(seen, 'first attempt fails on purpose').toBe(true);
});

test('always passes', async () => {
  expect(1 + 1).toBe(2);
});
