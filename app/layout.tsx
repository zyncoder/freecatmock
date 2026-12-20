import type { Metadata, Viewport } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import Sidebar from '@/components/Sidebar';
import SiteFooter from '@/components/SiteFooter';
import Analytics from '@/components/Analytics';
import RegisterSW from '@/components/RegisterSW';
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
  icons: { apple: '/apple-touch-icon.png' },
  appleWebApp: { capable: true, title: 'CAT Mock', statusBarStyle: 'default' },
};
export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: [{ media: '(prefers-color-scheme: light)', color: '#eef1fb' }, { media: '(prefers-color-scheme: dark)', color: '#0b1120' }] };

const font = Plus_Jakarta_Sans({ subsets: ['latin'], display: 'swap', variable: '--font-sans' });

// set the theme before first paint, from the saved choice or the system setting
const themeInit = `try{var t=localStorage.getItem('theme');if(!t)t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';document.documentElement.dataset.theme=t}catch(e){}`;

const site = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebSite', '@id': abs('/#website'), url: abs('/'), name: SITE_NAME, description, inLanguage: 'en-IN' },
    { '@type': 'Organization', '@id': abs('/#org'), name: SITE_NAME, url: abs('/'), logo: abs('/icon.svg') },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={font.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
      </head>
      <body>
        <div className="shell">
          <Sidebar />
          <div className="content">{children}<SiteFooter /></div>
        </div>
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(site)} />
        <Analytics />
        <RegisterSW />
      </body>
    </html>
  );
}
