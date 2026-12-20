/**
 * Site-wide SEO settings.
 * Set NEXT_PUBLIC_SITE_URL to the live origin (no trailing slash) in the build environment,
 * e.g. https://freecatmock.example.workers.dev or your custom domain. Canonical URLs,
 * the sitemap and social cards are built from it.
 */
const fromEnv = (process.env.NEXT_PUBLIC_SITE_URL || '').replace(/\/+$/, '');
if (!fromEnv && process.env.NODE_ENV === 'production') {
  console.warn('\n⚠  NEXT_PUBLIC_SITE_URL is not set: canonical URLs and the sitemap will point at localhost.\n');
}
export const SITE_URL = fromEnv || 'http://localhost:3000';
export const SITE_NAME = 'Free CAT Mock';
export const SITE_TAGLINE = 'Free CAT mock tests from previous year papers';
export const abs = (path: string) => SITE_URL + path;

/** Launch settings, all optional and set as build variables in Cloudflare. Anything unset is simply left out. */
export const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL || '';
export const CF_ANALYTICS_TOKEN = process.env.NEXT_PUBLIC_CF_ANALYTICS_TOKEN || '';
export const GA_ID = process.env.NEXT_PUBLIC_GA_ID || '';
/** AdSense publisher id, e.g. ca-pub-1234567890123456. Ads stay off until it is set. */
export const ADSENSE_CLIENT = process.env.NEXT_PUBLIC_ADSENSE_CLIENT || '';
/** Ad unit ids from AdSense, per placement; AD_SLOT_DEFAULT is used where a placement has none. */
export const AD_SLOTS: Record<string, string> = {
  default: process.env.NEXT_PUBLIC_AD_SLOT_DEFAULT || '',
  lesson: process.env.NEXT_PUBLIC_AD_SLOT_LESSON || '',
  result: process.env.NEXT_PUBLIC_AD_SLOT_RESULT || '',
  paper: process.env.NEXT_PUBLIC_AD_SLOT_PAPER || '',
};
export const UPDATED = 'December 2026';
