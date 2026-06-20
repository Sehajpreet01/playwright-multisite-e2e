// @ts-check

/**
 * Base URLs for each environment.
 *
 * Replace these with your actual site URLs.
 * Keep secrets (auth tokens, API keys) in .env — never hardcode here.
 */
module.exports = {
  dev:  process.env.DEV_URL  || 'https://acme-dealer-dev.example.com',
  prod: process.env.PROD_URL || 'https://acme-dealer.example.com',
};
