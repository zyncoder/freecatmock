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
