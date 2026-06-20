// @ts-check
const base = require('@playwright/test');

const { SitePage }    = require('../../pages/site.page');
const { HomePage }    = require('../../pages/home.page');
const { ListingPage } = require('../../pages/listing.page');
const { DetailPage }  = require('../../pages/detail.page');

/**
 * Custom Playwright fixture definitions.
 *
 * Import `test` and `expect` from this file instead of '@playwright/test'
 * in every spec file. This gives every test access to typed page-object
 * fixtures without manual instantiation.
 *
 * Usage in specs:
 *   const { test, expect } = require('../support/testContext');
 *
 *   test('my test', async ({ home, detail }) => { ... });
 *
 * To add a new page object:
 *   1. Create pages/my-page.page.js extending SitePage
 *   2. Import it here
 *   3. Add a fixture entry below
 *   4. Add it to the module.exports type hint (optional)
 */
const test = base.test.extend({
  site: async ({ page }, use) => {
    await use(new SitePage(page));
  },
  home: async ({ page }, use) => {
    await use(new HomePage(page));
  },
  listing: async ({ page }, use) => {
    await use(new ListingPage(page));
  },
  detail: async ({ page }, use) => {
    await use(new DetailPage(page));
  },
});

module.exports = {
  test,
  expect: base.expect,
};
