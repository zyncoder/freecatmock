/** Question of the day: one standalone past CAT question per calendar day, the same for everyone. Client-safe. */
import type { Question } from './types';
import type { TopicId } from './topics';

export type DailyItem = { id: string; paper: string; title: string; topic: TopicId; q: Question };

/** Day number in the visitor's local calendar (so the question changes at their midnight). */
export const dayNumber = (d = new Date()) => Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000);

// a fixed shuffle, so consecutive days mix sections and papers
function order(n: number) {
  const idx = [...Array(n).keys()];
  let s = 20261;
  const rnd = () => { s = (s * 1103515245 + 12345) & 0x7fffffff; return s / 0x7fffffff; };
  for (let i = n - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; }
  return idx;
}

export function pickDaily<T>(pool: T[], d = new Date()): T {
  const o = order(pool.length);
  return pool[o[dayNumber(d) % pool.length]];
}
