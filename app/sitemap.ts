import type { MetadataRoute } from 'next';
import { PAPERS } from '@/lib/papers';
import { MODELS } from '@/lib/percentile';
import { abs } from '@/lib/site';
import { CHAPTERS } from '@/lib/qa';
import { TOPICS } from '@/lib/varc';
import { DILR_TYPES } from '@/lib/dilr-types';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const papers = PAPERS;
  return [
    { url: abs('/'), lastModified: now, changeFrequency: 'weekly', priority: 1 },
    { url: abs('/papers/'), lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: abs('/percentile/'), lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: abs('/varc/'), lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    ...['rc-passage-types', 'vocabulary-for-cat', 'varc-study-plan'].map(g => ({ url: abs(`/varc/${g}/`), lastModified: now, changeFrequency: 'monthly' as const, priority: 0.7 })),
    ...TOPICS.map(t => ({ url: abs(`/varc/${t.slug}/`), lastModified: now, changeFrequency: 'monthly' as const, priority: 0.8 })),
    { url: abs('/dilr/'), lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    ...DILR_TYPES.map(t => ({ url: abs(`/dilr/${t.slug}/`), lastModified: now, changeFrequency: 'monthly' as const, priority: 0.8 })),
    { url: abs('/qa/'), lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    ...CHAPTERS.map(c => ({ url: abs(`/qa/${c.slug}/`), lastModified: now, changeFrequency: 'monthly' as const, priority: 0.8 })),
    ...papers.map(p => ({ url: abs(`/papers/${p.id}/`), lastModified: now, changeFrequency: 'monthly' as const, priority: 0.8 })),
    ...papers.map(p => ({ url: abs(`/test/${p.id}/`), lastModified: now, changeFrequency: 'monthly' as const, priority: 0.8 })),
    { url: abs('/daily/'), lastModified: now, changeFrequency: 'daily', priority: 0.8 },
    ...['/about/', '/contact/', '/privacy/', '/terms/', '/disclaimer/'].map(p => ({ url: abs(p), lastModified: now, changeFrequency: 'yearly' as const, priority: 0.3 })),
    ...Object.keys(MODELS).map(y => ({ url: abs(`/percentile/${y}/`), lastModified: now, changeFrequency: 'yearly' as const, priority: 0.7 })),
  ];
}
