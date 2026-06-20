const { test, expect } = require('../support/testContext');
const { applyAllureTestOpsMapping } = require('../support/allureTestOps');
const { VALID_PHONES, INVALID_PHONES, VALID_EMAILS, INVALID_EMAILS } = require('../support/validation-data');

/**
 * Acme Dealer — Product Detail Page (VDP) tests.
 *
 * Two describe blocks, intentionally separate:
 *
 *  @smoke      — 33 tests, safe on production (visibility + read-only interactions)
 *  @functional — parameterized form/validation tests, dev-only
 *                All marked test.fixme() until the form bug on this page is resolved.
 */

// ─────────────────────────────────────────────────────────────────────────────
// @smoke — production-safe
// ─────────────────────────────────────────────────────────────────────────────

test.describe('Acme Dealer — Product Detail', { tag: ['@ui', '@smoke'] }, () => {
  test.beforeEach(async ({ page, listing, detail }) => {
    // Always navigate dynamically — never hardcode a detail URL in tests.
    await page.goto('/inventory/', { waitUntil: 'domcontentloaded' });
    await listing.openFirstProduct();
    await detail.assertLoaded();
  });

  // ---------- Page load ----------
  test('detail page loads with a valid URL and title', async ({ page }) => {
    await applyAllureTestOpsMapping({ brand: 'Acme', group: 'Acme-Detail', caseId: 'Acme-Detail-001' });
    await expect(page).not.toHaveURL(/\/inventory\/?$/);
    await expect(page).toHaveTitle(/.+/);
  });

  test('H1 product title is visible and non-empty', async ({ detail }) => {
    await applyAllureTestOpsMapping({ brand: 'Acme', group: 'Acme-Detail', caseId: 'Acme-Detail-002' });
    await expect(detail.titleH1).toBeVisible();
    await expect(detail.titleH1).not.toBeEmpty();
  });

  // ---------- Back navigation ----------
  test('Back to listing link is visible', async ({ detail }) => {
    await applyAllureTestOpsMapping({ brand: 'Acme', group: 'Acme-Detail', caseId: 'Acme-Detail-003' });
    await expect(detail.backToListingLink).toBeVisible();
  });

  test('Back to listing link navigates back to /inventory/', async ({ page, detail }) => {
    await applyAllureTestOpsMapping({ brand: 'Acme', group: 'Acme-Detail', caseId: 'Acme-Detail-004' });
    await detail.backToListingLink.click();
    await expect(page).toHaveURL(/\/inventory\/?$/);
  });

  test('browser back from detail returns to listing', async ({ page }) => {
    await applyAllureTestOpsMapping({ brand: 'Acme', group: 'Acme-Detail', caseId: 'Acme-Detail-005' });
    await page.goBack({ waitUntil: 'domcontentloaded' });
    await expect(page).toHaveURL(/\/inventory\/?$/);
  });

  // ---------- Product images ----------
  test('main product image is visible', async ({ detail }) => {
    await applyAllureTestOpsMapping({ brand: 'Acme', group: 'Acme-Detail', caseId: 'Acme-Detail-006' });
    await expect(detail.mainImage).toBeVisible();
  });

  test('carousel has a next button and at least one thumbnail', async ({ detail }) => {
    await applyAllureTestOpsMapping({ brand: 'Acme', group: 'Acme-Detail', caseId: 'Acme-Detail-007' });
    await expect(detail.carouselNextButton).toBeVisible();
    await expect(detail.firstThumbnailButton).toBeVisible();
  });

  test('carousel next button enables backward navigation', async ({ page, detail }) => {
    await applyAllureTestOpsMapping({ brand: 'Acme', group: 'Acme-Detail', caseId: 'Acme-Detail-008' });
    await detail.carouselNextButton.click();
    await page.waitForTimeout(500);
    await expect(detail.carouselPrevButton).toBeVisible();
  });

  test('carousel previous button is disabled at the first image', async ({ page, detail }) => {
    await applyAllureTestOpsMapping({ brand: 'Acme', group: 'Acme-Detail', caseId: 'Acme-Detail-009' });
    await detail.carouselNextButton.click();
    await page.waitForTimeout(500);
    await detail.carouselPrevButton.click();
    await page.waitForTimeout(500);
    await expect(detail.carouselPrevButton).toBeDisabled();
  });

  test('carousel previous button returns to the original image', async ({ page, detail }) => {
    await applyAllureTestOpsMapping({ brand: 'Acme', group: 'Acme-Detail', caseId: 'Acme-Detail-010' });
    const srcBefore = await detail.mainImage.getAttribute('src');
    await detail.carouselNextButton.click();
    await page.waitForTimeout(500);
    await detail.carouselPrevButton.click();
    await page.waitForTimeout(500);
    const srcAfter = await detail.mainImage.getAttribute('src');
    expect(srcAfter).toBe(srcBefore);
  });

  test('clicking a thumbnail opens the image lightbox', async ({ detail }) => {
    await applyAllureTestOpsMapping({ brand: 'Acme', group: 'Acme-Detail', caseId: 'Acme-Detail-011' });
    await detail.firstThumbnailButton.click();
    await expect(detail.closeLightboxButton).toBeVisible();
    await detail.closeLightboxButton.click({ force: true });
  });

  // ---------- Contact form (smoke — no submission) ----------
  test('enquiry form has all required fields', async ({ detail }) => {
    await applyAllureTestOpsMapping({ brand: 'Acme', group: 'Acme-Detail', caseId: 'Acme-Detail-012' });
    await expect(detail.enquiryFormHeading).toBeVisible();
    await expect(detail.fullNameInput).toBeVisible();
    await expect(detail.emailInput).toBeVisible();
    await expect(detail.phoneInput).toBeVisible();
    await expect(detail.submitButton).toBeVisible();
  });

  test('form fields accept text input', async ({ detail }) => {
    await applyAllureTestOpsMapping({ brand: 'Acme', group: 'Acme-Detail', caseId: 'Acme-Detail-013' });
    await detail.fullNameInput.fill('Jane Smith');
    await expect(detail.fullNameInput).toHaveValue('Jane Smith');
    await detail.emailInput.fill('jane@example.com');
    await expect(detail.emailInput).toHaveValue('jane@example.com');
  });

  test('empty form submit does not navigate away from detail page', async ({ page, detail }) => {
    await applyAllureTestOpsMapping({ brand: 'Acme', group: 'Acme-Detail', caseId: 'Acme-Detail-014' });
    const urlBefore = page.url();
    await detail.submitButton.click();
    await page.waitForTimeout(500);
    expect(page.url()).toBe(urlBefore);
  });

  // ---------- CTA links ----------
  test('Call Us button is visible and links to a phone number', async ({ detail }) => {
    await applyAllureTestOpsMapping({ brand: 'Acme', group: 'Acme-Detail', caseId: 'Acme-Detail-015' });
    await expect(detail.callUsButton).toBeVisible();
    await expect(detail.callUsButton).toHaveAttribute('href', /^tel:/);
  });

  test('Get Directions link is visible and opens a new tab', async ({ page, detail }) => {
    await applyAllureTestOpsMapping({ brand: 'Acme', group: 'Acme-Detail', caseId: 'Acme-Detail-016' });
    await expect(detail.getDirectionsLink).toBeVisible();
    const [newTab] = await Promise.all([
      page.context().waitForEvent('page'),
      detail.getDirectionsLink.click(),
    ]);
    await expect(newTab).toHaveURL(/maps\.google|google\.com\/maps/i);
    await newTab.close();
  });

  // ---------- Specifications accordion ----------
  test('Specifications section heading is visible', async ({ detail }) => {
    await applyAllureTestOpsMapping({ brand: 'Acme', group: 'Acme-Detail', caseId: 'Acme-Detail-017' });
    await expect(detail.specificationsHeading).toBeVisible();
  });

  test('at least one specification section is expanded by default', async ({ detail }) => {
    await applyAllureTestOpsMapping({ brand: 'Acme', group: 'Acme-Detail', caseId: 'Acme-Detail-018' });
    await expect(detail.firstExpandedSpecSection).toBeVisible();
  });

  test('clicking a spec section collapses and re-expands it', async ({ page, detail }) => {
    await applyAllureTestOpsMapping({ brand: 'Acme', group: 'Acme-Detail', caseId: 'Acme-Detail-019' });
    // Collapse
    const collapsedBefore = await page.getByRole('button', { name: / \+$/ }).count();
    await detail.firstExpandedSpecSection.click();
    await page.waitForTimeout(300);
    expect(await page.getByRole('button', { name: / \+$/ }).count()).toBeGreaterThan(collapsedBefore);
    // Re-expand (all start expanded so collapse first to create a collapsed state)
    const expandedBefore = await page.getByRole('button', { name: / -$/ }).count();
    await detail.firstCollapsedSpecSection.click();
    await page.waitForTimeout(300);
    expect(await page.getByRole('button', { name: / -$/ }).count()).toBeGreaterThan(expandedBefore);
  });

  // ---------- Similar listings ----------
  test('Similar Listings heading is visible', async ({ detail }) => {
    await applyAllureTestOpsMapping({ brand: 'Acme', group: 'Acme-Detail', caseId: 'Acme-Detail-020' });
    await expect(detail.similarListingsHeading).toBeVisible();
  });

  test('Similar Listings shows at least one card', async ({ detail }) => {
    await applyAllureTestOpsMapping({ brand: 'Acme', group: 'Acme-Detail', caseId: 'Acme-Detail-021' });
    await detail.similarListingsHeading.scrollIntoViewIfNeeded();
    await expect(detail.firstSimilarListingViewDetails).toBeVisible();
  });

  test('Similar Listings has carousel navigation buttons', async ({ detail }) => {
    await applyAllureTestOpsMapping({ brand: 'Acme', group: 'Acme-Detail', caseId: 'Acme-Detail-022' });
    await detail.similarListingsHeading.scrollIntoViewIfNeeded();
    await expect(detail.similarListingsCarouselNextButton).toBeVisible();
    await expect(detail.similarListingsCarouselPrevButton).toBeVisible();
  });

  // ---------- Cookie consent ----------
  test('cookie consent banner is visible on page load', async ({ detail }) => {
    await applyAllureTestOpsMapping({ brand: 'Acme', group: 'Acme-Detail', caseId: 'Acme-Detail-023' });
    await expect(detail.cookieConsentBanner).toBeVisible();
  });

  test('Accept dismisses the cookie banner', async ({ detail }) => {
    await applyAllureTestOpsMapping({ brand: 'Acme', group: 'Acme-Detail', caseId: 'Acme-Detail-024' });
    await expect(detail.cookieAcceptButton).toBeVisible();
    await detail.cookieAcceptButton.click();
    await expect(detail.cookieConsentBanner).not.toBeVisible();
  });

  test('Decline dismisses the cookie banner', async ({ detail }) => {
    await applyAllureTestOpsMapping({ brand: 'Acme', group: 'Acme-Detail', caseId: 'Acme-Detail-025' });
    await expect(detail.cookieDeclineButton).toBeVisible();
    await detail.cookieDeclineButton.click();
    await expect(detail.cookieConsentBanner).not.toBeVisible();
  });

  // ---------- Footer ----------
  test('footer copyright is visible on detail page', async ({ detail }) => {
    await applyAllureTestOpsMapping({ brand: 'Acme', group: 'Acme-Detail', caseId: 'Acme-Detail-026' });
    await expect(detail.footerCopyright).toBeVisible();
    await expect(detail.footerCopyright).toContainText(/Copyright\s*\d{4}/);
  });

  test('footer Legal links are present on detail page', async ({ detail }) => {
    await applyAllureTestOpsMapping({ brand: 'Acme', group: 'Acme-Detail', caseId: 'Acme-Detail-027' });
    await expect(detail.privacyLink).toBeVisible();
    await expect(detail.termsOfUseLink).toBeVisible();
  });
});


// ─────────────────────────────────────────────────────────────────────────────
// @functional — dev-only, parameterized form validation
// ─────────────────────────────────────────────────────────────────────────────

test.describe('Acme Dealer — Product Detail (Functional)', { tag: ['@ui', '@functional'] }, () => {
  // Remove fixme() once the enquiry form is confirmed working on dev.
  test.fixme(true, 'Enquiry form — re-enable once form submission is verified on dev');

  test.beforeEach(async ({ page, listing, detail }) => {
    await page.goto('/inventory/', { waitUntil: 'domcontentloaded' });
    await listing.openFirstProduct();
    await detail.assertLoaded();
  });

  // ---------- Form submission ----------
  test('valid submission shows success confirmation', async ({ detail }) => {
    await applyAllureTestOpsMapping({ brand: 'Acme', group: 'Acme-Detail', caseId: 'Acme-Detail-100' });
    await detail.fullNameInput.fill('Test User');
    await detail.emailInput.fill('test@example.com');
    await detail.phoneInput.fill('2234567890');
    await detail.submitButton.click();
    await expect(detail.formSuccessModal).toBeVisible();
  });

  // ---------- Phone validation — valid ----------
  for (const [phone, label] of VALID_PHONES) {
    test(`valid phone: ${label} — "${phone}" is accepted`, async ({ detail }) => {
      await applyAllureTestOpsMapping({ brand: 'Acme', group: 'Acme-Detail', caseId: 'Acme-Detail-101' });
      await detail.fullNameInput.fill('Test User');
      await detail.emailInput.fill('test@example.com');
      await detail.phoneInput.fill(phone);
      await detail.submitButton.click();
      await expect(detail.formSuccessModal).toBeVisible();
    });
  }

  // ---------- Phone validation — invalid ----------
  for (const [phone, reason] of INVALID_PHONES) {
    test(`invalid phone: ${reason} — "${phone}" shows error`, async ({ detail }) => {
      await applyAllureTestOpsMapping({ brand: 'Acme', group: 'Acme-Detail', caseId: 'Acme-Detail-102' });
      await detail.fullNameInput.fill('Test User');
      await detail.emailInput.fill('test@example.com');
      await detail.phoneInput.fill(phone);
      await detail.submitButton.click();
      await expect(detail.formErrorBanner).toBeVisible();
    });
  }

  // ---------- Email validation — valid ----------
  for (const [email, label] of VALID_EMAILS) {
    test(`valid email: ${label} — "${email}" is accepted`, async ({ detail }) => {
      await applyAllureTestOpsMapping({ brand: 'Acme', group: 'Acme-Detail', caseId: 'Acme-Detail-103' });
      await detail.fullNameInput.fill('Test User');
      await detail.emailInput.fill(email);
      await detail.phoneInput.fill('2234567890');
      await detail.submitButton.click();
      await expect(detail.formSuccessModal).toBeVisible();
    });
  }

  // ---------- Email validation — invalid ----------
  for (const [email, reason] of INVALID_EMAILS) {
    test(`invalid email: ${reason} — "${email}" fails browser validation`, async ({ detail }) => {
      await applyAllureTestOpsMapping({ brand: 'Acme', group: 'Acme-Detail', caseId: 'Acme-Detail-104' });
      await detail.emailInput.fill(email);
      const isValid = await detail.emailInput.evaluate(el => el.validity.valid);
      expect(isValid).toBe(false);
    });
  }
});
