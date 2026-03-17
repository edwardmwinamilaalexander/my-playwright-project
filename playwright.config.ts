import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';

// Load environment variables from .env file
dotenv.config();


/**
 * Determine which site to test based on the environment variable.
 * Works cross-platform (Windows, macOS, Linux).
 */
const getBaseURL = () => {
  // Use process.env.TEST_SITE if set; otherwise default
  const site = process.env.TEST_SITE || 'demo_webshop';

  const urls = {
    demo_webshop: 'https://demowebshop.tricentis.com/',
    playwright: 'https://playwright.dev/',
    theinternet: 'https://the-internet.herokuapp.com',
  };

  // Fallback to demo_webshop if unknown
  return urls[site as keyof typeof urls] || urls.demo_webshop;
};

// Optional: log which URL is used (good for debugging)
console.log(`Running tests against: ${getBaseURL()}`);

/**
 * Playwright Test Configuration
 */
export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: [
    ['html'],
    ['list'],
    ['json', { outputFile: 'test-results.json' }],
  ],
  timeout: 30 * 1000,
  expect: { timeout: 5000 },

  use: {
    // Now we use getBaseURL() instead of overriding with BASE_URL
    baseURL: process.env.BASE_URL,

    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    viewport: { width: 1280, height: 720 },
    actionTimeout: 10 * 1000,
    navigationTimeout: 30 * 1000,
  },

  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
    { name: 'Mobile Safari', use: { ...devices['iPhone 12'] } },
  ],
});