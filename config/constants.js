// @ts-check

/**
 * Shared timeout constants used across playwright.config.js and page objects.
 * All values are in milliseconds.
 */
const TIMEOUTS_MS = {
  navigation: 30_000,
  assert:     15_000,
  test:       90_000,
};

module.exports = { TIMEOUTS_MS };
