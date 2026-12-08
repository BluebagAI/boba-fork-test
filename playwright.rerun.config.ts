import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests/rerun',
  workers: 1,
  retries: 0,
  reporter: 'html',
});
