const { test, expect } = require('../support/testContext');
const { applyAllureTestOpsMapping } = require('../support/allureTestOps');

test.describe('Acme Dealer — Inventory Listing', { tag: ['@ui', '@smoke'] }, () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/inventory/', { waitUntil: 'domcontentloaded' });
  });

  // ---------- Page load ----------
  test('listing page loads with a heading', async ({ listing }) => {
    await applyAllureTestOpsMapping({ brand: 'Acme', group: 'Acme-Listing', caseId: 'Acme-Listing-001' });
    await expect(listing.pageHeading).toBeVisible();
  });

  test('listing page URL contains /inventory/', async ({ page }) => {
    await applyAllureTestOpsMapping({ brand: 'Acme', group: 'Acme-Listing', caseId: 'Acme-Listing-002' });
    await expect(page).toHaveURL(/\/inventory\/?/);
  });

  // ---------- Product cards ----------
  test('at least one product card is visible', async ({ listing }) => {
    await applyAllureTestOpsMapping({ brand: 'Acme', group: 'Acme-Listing', caseId: 'Acme-Listing-003' });
    await expect(listing.firstProductCard).toBeVisible();
  });

  test('View Details link is visible on first card', async ({ listing }) => {
    await applyAllureTestOpsMapping({ brand: 'Acme', group: 'Acme-Listing', caseId: 'Acme-Listing-004' });
    await expect(listing.firstViewDetailsLink).toBeVisible();
  });

  // ---------- Navigation to detail ----------
  test('clicking View Details navigates to a detail URL', async ({ page, listing }) => {
    await applyAllureTestOpsMapping({ brand: 'Acme', group: 'Acme-Listing', caseId: 'Acme-Listing-005' });
    await listing.openFirstProduct();
    await expect(page).not.toHaveURL(/\/inventory\/?$/);
  });

  // ---------- Footer ----------
  test('footer is visible on listing page', async ({ listing }) => {
    await applyAllureTestOpsMapping({ brand: 'Acme', group: 'Acme-Listing', caseId: 'Acme-Listing-006' });
    await expect(listing.footerCopyright).toBeVisible();
  });
});
