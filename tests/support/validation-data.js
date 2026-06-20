/**
 * Shared validation test data for form field tests.
 *
 * Keeping test data in a dedicated module means:
 *  - One place to add/remove cases
 *  - Spec files stay readable — no giant arrays inline
 *  - Data can be reused across multiple spec files
 *
 * Each entry is a tuple: [value, description]
 * The description becomes part of the generated test name, e.g.:
 *   "valid phone: standard 10 digits — "2234567890" is accepted"
 */

// ── Phone numbers ─────────────────────────────────────────────────────────────

const VALID_PHONES = [
  ['2234567890',      'standard 10 digits'],
  ['223-456-7890',    'hyphen separated'],
  ['223.456.7890',    'dot separated'],
  ['(223) 456-7890',  'parentheses with space'],
  ['+1 2234567890',   'country code +1'],
];

const INVALID_PHONES = [
  ['1234567890',   'area code starts with 1'],
  ['0234567890',   'area code starts with 0'],
  ['22345678',     'too short — 8 digits'],
  ['22345678901',  'too long — 11 digits'],
  ['223abc7890',   'contains letters'],
  ['',             'empty string'],
];

// ── Email addresses ───────────────────────────────────────────────────────────

const VALID_EMAILS = [
  ['user@example.com',               'standard format'],
  ['user.name@domain.co.uk',         'subdomain with dot in local part'],
  ['user+tag@example.org',           'plus addressing'],
  ['firstname.lastname@company.com', 'dot-separated name'],
];

const INVALID_EMAILS = [
  ['notanemail',        'missing @ symbol'],
  ['@nodomain.com',     'missing local part'],
  ['test@',             'missing domain'],
  ['test @example.com', 'space in local part'],
  ['',                  'empty string'],
];

module.exports = { VALID_PHONES, INVALID_PHONES, VALID_EMAILS, INVALID_EMAILS };
