import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests/quarantine',
  workers: 1,
  retries: 0,
  reporter: 'html',
  globalTeardown: require.resolve('./tests/quarantine/teardown.ts'),
});
