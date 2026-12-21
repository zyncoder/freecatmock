import 'server-only';
import fs from 'node:fs';
import path from 'node:path';
import type { PracticeSet, QNode } from './qa';
import { BASE } from './papers';

/**
 * Lessons written in a small text format (content/<section>/<slug>.md):
 *
 *   title: …            header lines, then a line "==="
 *   seoTitle: … / description: … / keywords: a; b; c / mins: 40
 *   ===
 *   ## Heading          ### Sub-heading
 *   - bullet            1. numbered line
 *   | a | b |           table (a |---| line after the first row makes it a header)
 *   ::: formula Title   box (formula, shortcut, concept, trap, example, note) … closed by ":::"
 *   @@ Warm-up | untimed   starts a practice set; then "Q: …" and "A: …" lines
 *   any other line      a paragraph. Inline HTML is allowed; **bold** and *italic* work.
 */
export type Lesson = {
  slug: string; title: string; seoTitle: string; description: string; keywords: string[]; mins: number;
  nodes: QNode[]; sets: PracticeSet[];
};

const inline = (s: string) => s.replace(/href="\//g, `href="${BASE}/`).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/(^|[^*])\*([^*\s][^*]*?)\*(?!\*)/g, '$1<i>$2</i>');

export function parseLesson(slug: string, src: string): Lesson {
  const [head, body = ''] = src.split(/\n===\n/);
  const meta: Record<string, string> = {};
  for (const l of head.split('\n')) { const m = l.match(/^(\w+):\s*(.*)$/); if (m) meta[m[1]] = m[2].trim(); }
  const nodes: QNode[] = [];
  const sets: PracticeSet[] = [];
  let box: Extract<QNode, { t: 'box' }> | null = null;
  let set: PracticeSet | null = null;
  let table: string[][] | null = null, tableHead = false;
  const out = () => (box ? box.children : nodes);
  const flushTable = () => { if (table) out().push({ t: 'table', rows: table, head: tableHead }); table = null; tableHead = false; };

  for (const raw of body.split('\n')) {
    const l = raw.trimEnd();
    if (!l.trim()) { flushTable(); continue; }
    if (l.startsWith('|')) {
      const cells = l.replace(/^\||\|$/g, '').split('|').map(c => inline(c.trim()));
      if (cells.every(c => /^:?-{3,}:?$/.test(c))) { tableHead = true; continue; }
      (table ??= []).push(cells);
      continue;
    }
    flushTable();
    if (set) {
      const q = l.match(/^Q:\s*(.*)$/), a = l.match(/^A:\s*(.*)$/);
      if (q) { set.qs.push({ n: sets.reduce((k, x) => k + x.qs.length, 0) + 1, q: inline(q[1]), a: '' }); continue; }
      if (a) { set.qs[set.qs.length - 1].a = inline(a[1]); continue; }
    }
    const ps = l.match(/^@@\s*(.+?)(?:\s*\|\s*(.*))?$/);
    if (ps) { set = { name: ps[1], note: ps[2] || '', qs: [] }; sets.push(set); continue; }
    const bx = l.match(/^:::\s*(formula|shortcut|concept|trap|example|note)\s*(.*)$/);
    if (bx) { box = { t: 'box', kind: bx[1] as 'note', title: bx[2] || null, example: bx[1] === 'example', children: [] }; nodes.push(box); continue; }
    if (l.trim() === ':::') { box = null; continue; }
    const h = l.match(/^(#{2,4})\s+(.*)$/);
    if (h) { out().push({ t: (['h2', 'h3', 'h4'] as const)[h[1].length - 2], html: inline(h[2]) }); continue; }
    if (l.startsWith('- ')) { out().push({ t: 'li', html: inline(l.slice(2)) }); continue; }
    if (/^\d+\.\s/.test(l)) { out().push({ t: 'oli', html: inline(l) }); continue; }
    out().push({ t: 'p', html: inline(l) });
  }
  flushTable();
  return {
    slug, title: meta.title || slug, seoTitle: meta.seoTitle || meta.title || slug, description: meta.description || '',
    keywords: (meta.keywords || '').split(';').map(s => s.trim()).filter(Boolean), mins: Number(meta.mins) || 40, nodes, sets,
  };
}

const cache: Record<string, Lesson | null> = {};
export function readLesson(section: 'qa' | 'dilr' | 'varc', slug: string): Lesson | null {
  const key = `${section}/${slug}`;
  if (key in cache) return cache[key];
  const f = path.join(process.cwd(), 'content', section, `${slug}.md`);
  return (cache[key] = fs.existsSync(f) ? parseLesson(slug, fs.readFileSync(f, 'utf8')) : null);
}

export const lessonSlugs = (section: 'qa' | 'dilr' | 'varc') => {
  const dir = path.join(process.cwd(), 'content', section);
  return fs.existsSync(dir) ? fs.readdirSync(dir).filter(f => f.endsWith('.md')).map(f => f.replace(/\.md$/, '')) : [];
};
