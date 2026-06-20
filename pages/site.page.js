// @ts-check
const { expect } = require('@playwright/test');
const { TIMEOUTS_MS } = require('../config/constants');
const { getSiteConfig } = require('../config/site-config');

/**
 * SitePage — base class for every page object.
 *
 * Contains shared shell locators (header, nav, footer) and utility methods
 * that every page inherits. Never add test assertions here — keep this as
 * pure locators + low-level helpers.
 *
 * Usage:
 *   class MyPage extends SitePage { ... }
 */
class SitePage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    this.page = page;
  }

  // ── Header / Navigation ──────────────────────────────────────────────────

  get header() {
    return this.page.getByRole('banner');
  }

  get primaryNav() {
    return this.page.getByRole('banner').getByRole('navigation').first()
      .or(this.page.getByRole('navigation').filter({ hasText: /Home/i }).first());
  }

  get headerBrand() {
    const cfg = getSiteConfig();
    const re = new RegExp(cfg.brandName, 'i');
    return this.header.getByAltText(re)
      .or(this.header.getByRole('heading', { name: re }))
      .or(this.header.getByText(re))
      .first();
  }

  // ── Footer ───────────────────────────────────────────────────────────────

  get footer() {
    return this.page.getByRole('contentinfo').first();
  }

  get footerLegalHeading() {
    return this.footer.getByRole('heading', { name: /^Legal$/i }).first();
  }

  get privacyLink() {
    return this.footer.getByRole('link', { name: /^Privacy$/i }).first();
  }

  get termsOfUseLink() {
    return this.footer.getByRole('link', { name: /terms/i }).first();
  }

  get footerPrimaryLocation() {
    const re = getSiteConfig().footerDealerPattern || /Primary\s*Location/i;
    return this.footer.getByText(re).first();
  }

  get footerCopyright() {
    return this.footer.getByText(/©\s*Copyright\s*\d{4}/i).first();
  }

  // ── Helpers ──────────────────────────────────────────────────────────────

  get body() {
    return this.page.locator('body');
  }

  /** Assert the shared shell (nav + body) has loaded. Called by every page's assertLoaded(). */
  async assertShellLoaded() {
    await expect(this.primaryNav).toBeVisible();
    await expect(this.body).toBeVisible();
  }

  /**
   * Navigate to a path and wait for the shell to settle.
   * @param {string} path
   * @param {{ expectedH1?: string }} [options]
   */
  async goto(path, options = {}) {
    const response = await this.page.goto(path, {
      waitUntil: 'domcontentloaded',
      timeout: TIMEOUTS_MS.navigation,
    });

    if (response) {
      expect(response.ok(), `Non-2xx response for ${path}`).toBeTruthy();
    }

    await this.waitForSettledNavigation();
    await this.assertShellLoaded();

    if (options.expectedH1) {
      await expect(this.page.getByRole('heading', { name: options.expectedH1 })).toBeVisible();
    }
  }

  /**
   * Wait for URL and page load states to settle after a client-side navigation.
   * @param {string | RegExp | ((url: URL) => boolean)} [urlMatch]
   */
  async waitForSettledNavigation(urlMatch) {
    if (urlMatch) {
      await this.page.waitForURL(urlMatch, { timeout: TIMEOUTS_MS.navigation });
    }
    await this.page.waitForLoadState('domcontentloaded', { timeout: TIMEOUTS_MS.navigation }).catch(() => {});
    await this.page.waitForLoadState('load', { timeout: TIMEOUTS_MS.assert }).catch(() => {});
  }
}

module.exports = { SitePage };
