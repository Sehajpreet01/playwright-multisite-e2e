// @ts-check

/**
 * Allure TestOps integration helper.
 *
 * Maps each test to a case in Allure TestOps using a structured label.
 * Call this at the top of every test body so results are linked in the dashboard.
 *
 * Usage:
 *   const { applyAllureTestOpsMapping } = require('../support/allureTestOps');
 *
 *   test('my test', async ({ page }) => {
 *     await applyAllureTestOpsMapping({
 *       brand:  'Acme',
 *       group:  'Acme-Home',
 *       caseId: 'Acme-Home-001',
 *     });
 *     // ... test body
 *   });
 *
 * caseId convention:  {Brand}-{Page}-{NNN}
 *   Smoke tests:      001–099
 *   Functional tests: 100+ (or a clearly separate range)
 *
 * If Allure is not configured in your environment this function is a no-op —
 * tests still run and pass; only the TestOps linkage is skipped.
 */
async function applyAllureTestOpsMapping({ brand, group, caseId }) {
  try {
    const allure = require('allure-js-commons');
    await allure.label('brand',  brand);
    await allure.label('suite',  group);
    await allure.label('testId', caseId);
  } catch {
    // allure-js-commons not installed or not in an Allure run — safe to ignore.
  }
}

module.exports = { applyAllureTestOpsMapping };
