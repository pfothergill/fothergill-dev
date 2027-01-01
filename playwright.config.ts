import { defineConfig, devices } from '@playwright/test';

// Tests run against the built site in ./dist, served by Cloudflare's own local server.
export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  use: { baseURL: 'http://localhost:4173' },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'] } },
    { name: 'phone', use: { ...devices['Pixel 7'] } },
  ],
  webServer: { command: 'npm run preview', port: 4173, reuseExistingServer: !process.env.CI },
});
