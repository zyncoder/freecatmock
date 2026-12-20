import 'server-only';
import fs from 'node:fs';
import path from 'node:path';
import type { Paper } from './types';

/** Read a paper's JSON at build time (static export), for server-rendered SEO content. */
export function readPaper(id: string): Paper {
  return JSON.parse(fs.readFileSync(path.join(process.cwd(), 'public', 'papers', `${id}.json`), 'utf8'));
}

/** Strip tags and collapse whitespace, for meta descriptions and summaries. */
export const plain = (h: string) => h.replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
