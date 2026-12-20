import type { Metadata } from 'next';
import { SITE_NAME } from './site';
import type { PaperMeta } from './papers';

/** Build page metadata with canonical, Open Graph and Twitter tags. `path` must start and end with "/". */
export function pageMeta({ title, description, path, keywords, canonical, noindex }: {
  title: string; description: string; path: string; keywords?: string[]; canonical?: string; noindex?: boolean;
}): Metadata {
  return {
    title,
    description,
    keywords,
    alternates: { canonical: canonical ?? path },
    openGraph: { type: 'website', siteName: SITE_NAME, title, description, url: path, images: ['/og.png'], locale: 'en_IN' },
    twitter: { card: 'summary_large_image', title, description, images: ['/og.png'] },
    robots: noindex ? { index: false, follow: true } : undefined,
  };
}

/** "CAT 2019 Slot 1" without the source suffix. */
export const shortTitle = (m: PaperMeta) => m.title.replace(/\s*\(.*\)$/, '').replace(' · ', ' ');

/** The CATKing copy duplicates the official 2019 Slot 1 paper; point search engines at the official one. */
export const canonicalPaperId = (m: PaperMeta) => (m.id === 'catking-2019-s1' ? '2019-s1' : m.id);

export const jsonLd = (data: object) => ({ __html: JSON.stringify(data).replace(/</g, '\\u003c') });

export function breadcrumbs(items: [string, string][], abs: (p: string) => string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: abs(path) })),
  };
}
