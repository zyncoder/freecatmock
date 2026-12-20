import type { MetadataRoute } from 'next';
import { BASE } from '@/lib/papers';
import { SITE_NAME } from '@/lib/site';

export const dynamic = 'force-static';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE_NAME}: CAT previous year papers`,
    short_name: 'CAT Mock',
    description: 'Take actual CAT papers as timed mocks, with official answers, lessons and a daily question.',
    start_url: `${BASE}/?source=pwa`,
    scope: `${BASE}/`,
    display: 'standalone',
    background_color: '#eef1fb',
    theme_color: '#1f4e8c',
    categories: ['education'],
    icons: [
      { src: `${BASE}/icon-192.png`, sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: `${BASE}/icon-512.png`, sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: `${BASE}/icon-maskable-512.png`, sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
    shortcuts: [
      { name: 'Question of the day', url: `${BASE}/daily/`, icons: [{ src: `${BASE}/icon-192.png`, sizes: '192x192' }] },
      { name: 'All papers', url: `${BASE}/papers/` },
    ],
  };
}
