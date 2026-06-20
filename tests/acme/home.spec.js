const { test, expect } = require('../support/testContext');
const { applyAllureTestOpsMapping } = require('../support/allureTestOps');

/**
 * Acme Dealer — Home page smoke tests.
 *
 * Tag strategy:
 *   @smoke     — safe to run on production; visibility + navigation only
 *   @functional — dev-only; interactions that mutate state (form submission etc.)
 *
 * playwright.config.js restricts prod project to @smoke grep automatically.
 */
test.describe('Acme Dealer — Home', { tag: ['@ui', '@smoke'] }, () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/', { waitUntil: 'domcontentloaded' });
  });

  // ---------- Page load ----------
  test('home page loads with a visible heading', async ({ page, home }) => {
    await applyAllureTestOpsMapping({ brand: 'Acme', group: 'Acme-Home', caseId: 'Acme-Home-001' });
    await expect(home.heroHeading).toBeVisible();
    await expect(home.heroHeading).not.toBeEmpty();
  });

  test('home page title is non-empty', async ({ page }) => {
    await applyAllureTestOpsMapping({ brand: 'Acme', group: 'Acme-Home', caseId: 'Acme-Home-002' });
    await expect(page).toHaveTitle(/.+/);
  });

  // ---------- Navigation ----------
  test('primary navigation is visible', async ({ home }) => {
    await applyAllureTestOpsMapping({ brand: 'Acme', group: 'Acme-Home', caseId: 'Acme-Home-003' });
    await expect(home.primaryNav).toBeVisible();
  });

  test('brand logo / name is visible in header', async ({ home }) => {
    await applyAllureTestOpsMapping({ brand: 'Acme', group: 'Acme-Home', caseId: 'Acme-Home-004' });
    await expect(home.headerBrand).toBeVisible();
  });

  // ---------- Footer ----------
  test('footer copyright is visible', async ({ home }) => {
    await applyAllureTestOpsMapping({ brand: 'Acme', group: 'Acme-Home', caseId: 'Acme-Home-005' });
    await expect(home.footerCopyright).toBeVisible();
    await expect(home.footerCopyright).toContainText(/Copyright\s*\d{4}/);
  });

  test('footer Legal links are present', async ({ home }) => {
    await applyAllureTestOpsMapping({ brand: 'Acme', group: 'Acme-Home', caseId: 'Acme-Home-006' });
    await expect(home.privacyLink).toBeVisible();
    await expect(home.termsOfUseLink).toBeVisible();
  });
});
