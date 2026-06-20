// @ts-check
const { expect } = require('@playwright/test');
const { SitePage } = require('./site.page');

/**
 * DetailPage — covers a product/vehicle detail page (VDP).
 *
 * Contains locators for:
 *  - Product hero (title, images, carousel)
 *  - Quick enquiry / contact form
 *  - Specification accordion sections
 *  - Similar/related listings section
 *  - Cookie consent banner
 */
class DetailPage extends SitePage {
  // ── Product hero ──────────────────────────────────────────────────────────

  get titleH1() {
    return this.page.getByRole('heading', { level: 1 });
  }

  get backToListingLink() {
    return this.page.getByRole('link', { name: /back\s*to/i }).first();
  }

  get mainImage() {
    return this.page.getByRole('main').locator('img').first();
  }

  // ── Carousel ──────────────────────────────────────────────────────────────

  get carouselNextButton() {
    return this.page.getByRole('button', { name: 'carousel next button' }).first();
  }

  get carouselPrevButton() {
    return this.page.getByRole('button', { name: 'carousel previous button' }).first();
  }

  get firstThumbnailButton() {
    return this.page.getByRole('button', { name: /- Image \d/i }).first();
  }

  get closeLightboxButton() {
    return this.page.getByRole('button', { name: 'Close lightbox' }).first();
  }

  // ── Contact form ──────────────────────────────────────────────────────────

  get enquiryFormHeading() {
    return this.page.getByRole('heading', { name: /enquiry|contact|get in touch/i }).first();
  }

  get fullNameInput() {
    return this.page.getByRole('textbox', { name: /full name/i });
  }

  get emailInput() {
    return this.page.getByRole('textbox', { name: /email/i });
  }

  get phoneInput() {
    return this.page.getByRole('textbox', { name: /phone/i });
  }

  get submitButton() {
    return this.page.getByRole('button', { name: /submit/i });
  }

  get formSuccessModal() {
    return this.page.getByText(/thank you|inquiry received|success/i).first();
  }

  get formErrorBanner() {
    return this.page.getByText(/error|please fix|required/i).first();
  }

  // ── CTA links ─────────────────────────────────────────────────────────────

  get callUsButton() {
    return this.page.locator('a').filter({ hasText: /call us/i }).first();
  }

  get getDirectionsLink() {
    return this.page.getByRole('link', { name: /get directions/i });
  }

  // ── Specifications accordion ──────────────────────────────────────────────

  get specificationsHeading() {
    return this.page.getByRole('heading', { name: /specifications/i });
  }

  /** Any accordion toggle currently in the EXPANDED state (label ends with " -"). */
  get firstExpandedSpecSection() {
    return this.page.getByRole('button', { name: / -$/ }).first();
  }

  /** Any accordion toggle currently in the COLLAPSED state (label ends with " +"). */
  get firstCollapsedSpecSection() {
    return this.page.getByRole('button', { name: / \+$/ }).first();
  }

  // ── Similar / related listings ────────────────────────────────────────────

  get similarListingsHeading() {
    return this.page.getByRole('heading', { name: /similar|related/i });
  }

  get firstSimilarListingViewDetails() {
    return this.page.getByRole('main').getByRole('link', { name: /view details/i }).first();
  }

  get similarListingsCarouselNextButton() {
    return this.page.getByRole('button', { name: 'carousel next button' }).nth(1);
  }

  get similarListingsCarouselPrevButton() {
    return this.page.getByRole('button', { name: 'carousel previous button' }).nth(1);
  }

  // ── Cookie consent ────────────────────────────────────────────────────────

  get cookieConsentBanner() {
    return this.page.getByLabel('Cookie consent');
  }

  get cookieAcceptButton() {
    return this.page.getByLabel('Cookie consent').getByText(/^accept$/i).first();
  }

  get cookieDeclineButton() {
    return this.page.getByLabel('Cookie consent').getByText(/^decline$/i).first();
  }

  // ── Assertions ────────────────────────────────────────────────────────────

  async assertLoaded() {
    await this.assertShellLoaded();
    await expect(this.titleH1).toBeVisible();
  }
}

module.exports = { DetailPage };
