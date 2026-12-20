import type { Metadata, Viewport } from 'next';
import './globals.css';
import { SITE_NAME, SITE_URL, abs } from '@/lib/site';
import { jsonLd } from '@/lib/seo';

const title = 'Free CAT Mock Tests: Previous Year Papers Online with Answers';
const description =
  'Free CAT mock tests from actual previous year papers (2017–2020): timed sections, official answer keys, sectional scores and a percentile estimate. No login.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: title, template: `%s | ${SITE_NAME}` },
  description,
  applicationName: SITE_NAME,
  alternates: { canonical: '/' },
  openGraph: { type: 'website', siteName: SITE_NAME, title, description, url: '/', images: ['/og.png'], locale: 'en_IN' },
  twitter: { card: 'summary_large_image', title, description, images: ['/og.png'] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
    other: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION ? { 'msvalidate.01': process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION } : undefined,
  },
  category: 'education',
};
export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#1f4e8c' };

const site = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebSite', '@id': abs('/#website'), url: abs('/'), name: SITE_NAME, description, inLanguage: 'en-IN' },
    { '@type': 'Organization', '@id': abs('/#org'), name: SITE_NAME, url: abs('/'), logo: abs('/icon.svg') },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN">
      <body>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(site)} />
      </body>
    </html>
  );
}
