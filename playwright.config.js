// @ts-check
const fs = require('fs');
const path = require('path');
const { defineConfig, devices } = require('@playwright/test');
const env = require('./config/env');
const { TIMEOUTS_MS } = require('./config/constants');

/**
 * Multi-project Playwright config.
 *
 * Two projects: dev and prod.
 *
 * Prod is grep-locked to @smoke by default — no functional or destructive tests
 * will ever run on production unless PLAYWRIGHT_GREP_OVERRIDE=true is set.
 *
 * Run examples:
 *   npx playwright test                          # all tests, dev project
 *   npx playwright test --project=prod           # @smoke only on prod
 *   npx playwright test --grep "@functional"     # functional on dev
 *   SITE=beta npx playwright test                # point at a different site
 */

const prodSafeMode = process.env.PLAYWRIGHT_GREP_OVERRIDE !== 'true';

const siteKey = (process.env.SITE || 'acme').toLowerCase().trim();
const testsDir = path.join(__dirname, 'tests');

const siteSpecificDirs = fs.readdirSync(testsDir, { withFileTypes: true })
  .filter(d => d.isDirectory() && d.name !== 'support')
  .map(d => `${d.name}/**`);

const hasDedicatedFolder = fs.existsSync(path.join(testsDir, siteKey));

module.exports = defineConfig({
  testDir: './tests',
  testMatch:  hasDedicatedFolder ? `${siteKey}/**/*.spec.js` : undefined,
  testIgnore: hasDedicatedFolder ? undefined : siteSpecificDirs,

  fullyParallel: true,
  retries: process.env.CI ? 1 : 0,
  timeout: TIMEOUTS_MS.test,
  outputDir: 'test-results',

  reporter: [
    ['list'],
    ['html', { open: 'never', outputFolder: 'playwright-report' }],
    ['allure-playwright', { detail: true, resultsDir: 'allure-results' }],
  ],

  expect: {
    timeout: TIMEOUTS_MS.assert,
  },

  use: {
    trace:             'on-first-retry',
    screenshot:        'only-on-failure',
    video:             'retain-on-failure',
    navigationTimeout: TIMEOUTS_MS.navigation,
    actionTimeout:     TIMEOUTS_MS.assert,
  },

  projects: [
    {
      name: 'dev',
      metadata: { environment: 'dev' },
      use: {
        ...devices['Desktop Chrome'],
        baseURL: process.env.BASE_URL || env.dev,
      },
    },
    {
      name: 'prod',
      metadata: { environment: 'prod' },
      // Prod is locked to @smoke unless explicitly overridden.
      grep: prodSafeMode ? /@smoke/ : undefined,
      use: {
        ...devices['Desktop Chrome'],
        baseURL: process.env.BASE_URL || env.prod,
      },
    },
  ],
});
