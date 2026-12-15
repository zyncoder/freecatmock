import type { Attempt } from './types';

const LEGACY_KEY = 'cat2019s1-attempt-v1';
export const keyFor = (id: string) => 'catmock-v2:' + id;

export function loadAttempt(id: string): Attempt | null {
  if (typeof window === 'undefined') return null;
  try {
    // attempts saved by the first single-paper version of the app
    const old = localStorage.getItem(LEGACY_KEY);
    if (old && !localStorage.getItem(keyFor('catking-2019-s1'))) localStorage.setItem(keyFor('catking-2019-s1'), old);
    return JSON.parse(localStorage.getItem(keyFor(id)) || 'null');
  } catch {
    return null;
  }
}

export function saveAttempt(id: string, a: Attempt | null) {
  try {
    if (a) localStorage.setItem(keyFor(id), JSON.stringify(a));
  } catch {}
}

export function statusText(id: string) {
  const s = loadAttempt(id);
  if (!s) return '';
  if (s.finished && s.score !== undefined) return `Last score: ${s.score}`;
  if (s.finished) return 'Finished';
  return `In progress · ${Object.keys(s.resp || {}).length} answered`;
}
