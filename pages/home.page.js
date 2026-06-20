// @ts-check
const { expect } = require('@playwright/test');
const { SitePage } = require('./site.page');

/**
 * HomePage — covers the dealer home page (/).
 *
 * Extend with site-specific locators if a second dealer brand has a different
 * hero layout. For shared structure, add getters here and override in a subclass.
 */
class HomePage extends SitePage {
  // ── Locators ─────────────────────────────────────────────────────────────

  get heroHeading() {
    return this.page.getByRole('main').getByRole('heading').first();
  }

  get heroImage() {
    return this.page.getByRole('main').locator('img').first();
  }

  get primaryCtaButton() {
    return this.page.getByRole('main').getByRole('link', { name: /view|browse|shop/i }).first();
  }

  get searchInput() {
    return this.page.getByPlaceholder(/search/i).first();
  }

  // ── Assertions ────────────────────────────────────────────────────────────

  async assertLoaded() {
    await this.assertShellLoaded();
    await expect(this.page).toHaveURL(/^\//);
    await expect(this.heroHeading).toBeVisible();
  }
}

module.exports = { HomePage };
