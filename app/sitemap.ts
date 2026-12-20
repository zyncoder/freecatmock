import type { MetadataRoute } from 'next';
import { PAPERS } from '@/lib/papers';
import { MODELS } from '@/lib/percentile';
import { abs } from '@/lib/site';
import { CHAPTERS } from '@/lib/qa';
import { TOPICS } from '@/lib/varc';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  // the CATKing copy is canonicalised to the official 2019 Slot 1 pages, so it is left out
  const papers = PAPERS.filter(p => !p.note);
  return [
    { url: abs('/'), lastModified: now, changeFrequency: 'weekly', priority: 1 },
    { url: abs('/papers/'), lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: abs('/percentile/'), lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: abs('/varc/'), lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    ...TOPICS.map(t => ({ url: abs(`/varc/${t.slug}/`), lastModified: now, changeFrequency: 'monthly' as const, priority: 0.8 })),
    { url: abs('/dilr/'), lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: abs('/qa/'), lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    ...CHAPTERS.map(c => ({ url: abs(`/qa/${c.slug}/`), lastModified: now, changeFrequency: 'monthly' as const, priority: 0.8 })),
    ...papers.map(p => ({ url: abs(`/papers/${p.id}/`), lastModified: now, changeFrequency: 'monthly' as const, priority: 0.8 })),
    ...papers.map(p => ({ url: abs(`/test/${p.id}/`), lastModified: now, changeFrequency: 'monthly' as const, priority: 0.8 })),
    ...Object.keys(MODELS).map(y => ({ url: abs(`/percentile/${y}/`), lastModified: now, changeFrequency: 'yearly' as const, priority: 0.7 })),
  ];
}
