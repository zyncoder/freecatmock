import 'server-only';
import { PAPERS } from './papers';
import { readPaper, plain } from './server-papers';
import { varcKind, type VarcKind } from './varc';
import type { Paper, Question } from './types';

/** Official papers only (the CATKing copy duplicates 2019 Slot 1). */
export const VARC_PAPERS = PAPERS.filter(p => !p.note);

const cache: Record<string, Paper> = {};
export const paper = (id: string) => (cache[id] ??= readPaper(id));

export interface VarcQ { id: string; q: Question }

export function varcQuestions(kind: VarcKind): VarcQ[] {
  return VARC_PAPERS.flatMap(p => {
    const P = paper(p.id);
    return P.questions
      .filter(q => q.sec === 0 && varcKind(q.stem, q.g !== null && q.g !== undefined) === kind)
      .map(q => ({ id: p.id, q }));
  });
}

export interface Passage { id: string; first: number; last: number; count: number; words: number; opening: string }

/** RC passages, one per distinct passage text (some papers split one passage across several groups). */
export function rcPassages(): Passage[] {
  const out: Passage[] = [];
  for (const p of VARC_PAPERS) {
    const P = paper(p.id);
    const byText = new Map<string, Passage>();
    for (const q of P.questions) {
      if (q.sec !== 0 || q.g === null || q.g === undefined) continue;
      const text = plain(P.groups[String(q.g)] || '').replace(/^The passage below is accompanied by.*?question\.\s*/i, '');
      const key = text.slice(0, 200);
      const cur = byText.get(key);
      if (cur) { cur.last = q.n; cur.count++; continue; }
      const opening = text.split(/(?<=[.?!])\s+/)[0];
      byText.set(key, { id: p.id, first: q.n, last: q.n, count: 1, words: text.split(' ').length, opening: opening.length > 170 ? opening.slice(0, 167) + '…' : opening });
    }
    out.push(...byText.values());
  }
  return out;
}

/** VARC pattern per paper: counts by question type. */
export function varcPattern() {
  return VARC_PAPERS.map(p => {
    const P = paper(p.id);
    const qs = P.questions.filter(q => q.sec === 0);
    const n = (k: VarcKind) => qs.filter(q => varcKind(q.stem, q.g !== null && q.g !== undefined) === k).length;
    return { meta: p, total: qs.length, mins: P.sections[0].mins, rc: n('rc'), passages: rcPassages().filter(x => x.id === p.id).length, pj: n('pj'), sum: n('sum'), odd: n('odd') };
  });
}

export interface DilrSet { id: string; first: number; last: number; count: number; opening: string; visual: boolean }

/** DILR sets per paper. Sets split across groups (same text) are merged; image-only sets stay separate. */
export function dilrSets(): DilrSet[] {
  const out: DilrSet[] = [];
  for (const p of VARC_PAPERS) {
    const P = paper(p.id);
    const by = new Map<string, DilrSet>();
    for (const q of P.questions) {
      if (q.sec !== 1) continue;
      const g = q.g === null || q.g === undefined ? `n${q.n}` : String(q.g);
      const html = P.groups[g] || '';
      const text = plain(html);
      const key = text.length > 40 ? text.slice(0, 200) : `g${g}`;
      const cur = by.get(key);
      if (cur) { cur.last = q.n; cur.count++; continue; }
      const first = text.split(/(?<=[.?!])\s+/)[0] || '';
      by.set(key, { id: p.id, first: q.n, last: q.n, count: 1, visual: html.includes('<img'), opening: first.length > 170 ? first.slice(0, 167) + '…' : first });
    }
    out.push(...by.values());
  }
  return out;
}
