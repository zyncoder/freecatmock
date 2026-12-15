import type { Attempt, Question } from './types';

export type Grade = 'ok' | 'bad' | 'skip';

export function grade(q: Question, S: Attempt): Grade {
  const r = S.resp[q.n];
  if (r === undefined || r === '') return 'skip';
  if (q.type === 'mcq') return r === q.ans ? 'ok' : 'bad';
  return Number(r) === Number(q.ans) || String(r).trim() === String(q.ans) ? 'ok' : 'bad';
}

export const points = (q: Question, g: Grade) => (g === 'ok' ? 3 : g === 'bad' && q.type === 'mcq' ? -1 : 0);
