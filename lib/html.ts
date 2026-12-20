import { BASE } from './papers';

/** Passage / stem HTML → paragraphs, with absolute image paths, alt text and lazy loading. */
export function seoHtml(h: string | undefined, alt: string) {
  const fixed = (h || '')
    .replace(/src="img\//g, `src="${BASE}/img/`)
    .replace(/\salt=""/g, '')
    .replace(/<img(?![^>]*\balt=)/g, `<img alt="${alt.replace(/"/g, '')}"`)
    .replace(/<img(?![^>]*\bloading=)/g, '<img loading="lazy" decoding="async"');
  return fixed.split('\n\n').filter(Boolean).map(p => (p.startsWith('<img') ? p : `<p>${p}</p>`)).join('');
}
