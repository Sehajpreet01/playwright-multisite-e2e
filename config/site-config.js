// @ts-check

/**
 * Per-site configuration used by page objects for flexible locators.
 *
 * Extend this when adding a second dealer site — page objects read from here
 * so you don't need to duplicate locators across brands.
 *
 * Usage in a page object:
 *   const { getSiteConfig } = require('../config/site-config');
 *   const cfg = getSiteConfig();
 */

const SITE_CONFIGS = {
  acme: {
    brandName:           'Acme Dealer',
    footerDealerPattern: /Acme\s*Dealer|Primary\s*Location/i,
    addressPattern:      /123\s+Main\s+St|Anytown/i,
  },
  // Add more sites here:
  // beta: { brandName: 'Beta Motors', ... },
};

function getSiteConfig() {
  const key = (process.env.SITE || 'acme').toLowerCase().trim();
  return SITE_CONFIGS[key] || SITE_CONFIGS.acme;
}

module.exports = { getSiteConfig, SITE_CONFIGS };
