import { randomBytes } from 'node:crypto';
import { defineConfig, devices } from '@playwright/test';

const port = 3210;

export default defineConfig({
  testDir: 'tests/e2e',
  fullyParallel: true,
  workers: 4,
  reporter: 'list',
  use: { baseURL: `http://localhost:${port}`, trace: 'retain-on-failure' },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'] } },
    { name: 'phone', use: { ...devices['Pixel 7'] } },
  ],
  // Tests the real production build: run "npm run build" first.
  webServer: {
    command: `npx tsx tests/e2e/prepare.mts && npx next start -p ${port}`,
    port,
    reuseExistingServer: !process.env.CI,
    // A throw-away database, never the real one.
    env: {
      DATABASE_URL: 'file:./.next/e2e.db',
      SESSION_SECRET: randomBytes(36).toString('hex'),
      SITE_ORIGINS: `http://localhost:${port}`,
      RESEND_API_KEY: '',
    },
  },
});
