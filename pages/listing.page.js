// @ts-check
const { expect } = require('@playwright/test');
const { SitePage } = require('./site.page');

/**
 * ListingPage — covers any inventory/product listing page.
 *
 * Responsible for finding and clicking into the first product card
 * so detail-page tests can navigate dynamically without hardcoding URLs.
 */
class ListingPage extends SitePage {
  // ── Locators ─────────────────────────────────────────────────────────────

  get pageHeading() {
    return this.page.getByRole('heading').first();
  }

  /** First product card image or container visible in the listing. */
  get firstProductCard() {
    return this.page.getByRole('main').locator('[class*="card"], [class*="item"]').first();
  }

  /** "View Details" / "VIEW DETAILS" CTA inside a product card. */
  get firstViewDetailsLink() {
    return this.page.getByRole('main').getByRole('link', { name: /view details/i }).first();
  }

  get filterSection() {
    return this.page.getByRole('main').locator('[class*="filter"], [class*="Filter"]').first();
  }

  // ── Actions ───────────────────────────────────────────────────────────────

  /**
   * Scroll the listing until at least one "View Details" link appears,
   * then click it and wait for the URL to change to the detail page.
   *
   * Tests should call this instead of navigating to a hardcoded detail URL —
   * this keeps tests resilient to slug changes.
   */
  async openFirstProduct() {
    for (let i = 0; i < 12; i++) {
      const count = await this.firstViewDetailsLink.count();
      if (count > 0) break;
      await this.page.mouse.wheel(0, 900);
      await this.page.waitForTimeout(300);
    }
    await expect(this.firstViewDetailsLink).toBeVisible();
    const before = this.page.url();
    await this.firstViewDetailsLink.click();
    await this.waitForSettledNavigation((u) => u.toString() !== before);
  }

  // ── Assertions ────────────────────────────────────────────────────────────

  async assertLoaded() {
    await this.assertShellLoaded();
    await expect(this.pageHeading).toBeVisible();
  }
}

module.exports = { ListingPage };
