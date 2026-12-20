
/// <reference types="node" />
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',

  fullyParallel: true,

  forbidOnly: !!process.env.CI,

  retries: process.env.CI ? 2 : 0,

  workers: process.env.CI ? 1 : undefined,


  reporter: 'html',

  // Common settings for all tests
  use: {
    ...devices['Desktop Chrome'],
    baseURL: 'http://localhost:3000',
    channel: 'chrome',
    headless: false,
    screenshot:'only-on-failure',
    trace: "retain-on-failure",
    
  },

  // Browser configuration
  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        channel: 'chrome',
        headless:true,
      },
    },
  ],

  // Start your application before testing (if needed)
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});
