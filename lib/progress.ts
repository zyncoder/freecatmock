/**
 * One record of the learner's progress, kept in this browser: answers from mocks and practice (tagged by topic),
 * lessons read, the last page they were on, daily activity and their goal. Every page reads and writes it.
 */
import { retag, type TopicId } from './topics';

export type Grade = 'ok' | 'bad' | 'skip';
export type Answer = { g: Grade; t: TopicId; at: number; src: 'mock' | 'practice' };
export type Progress = {
  v: 1;
  goal?: number; // target percentile
  answers: Record<string, Answer>; // "paperId:n" -> latest result
  lessons: Record<string, { done?: boolean; seen: number }>;
  last?: { path: string; title: string; at: number };
  days: Record<string, number>; // "YYYY-MM-DD" -> questions answered
  daily?: Record<string, Grade>; // "YYYY-MM-DD" -> result on that day's question of the day
};

const KEY = 'catmock-progress-v1';
const EVT = 'catmock-progress';
const empty = (): Progress => ({ v: 1, answers: {}, lessons: {}, days: {} });

export function loadProgress(): Progress {
  if (typeof window === 'undefined') return empty();
  try {
    const p = JSON.parse(localStorage.getItem(KEY) || 'null');
    return p && p.v === 1 ? { ...empty(), ...p } : empty();
  } catch {
    return empty();
  }
}

function update(fn: (p: Progress) => void) {
  const p = loadProgress();
  fn(p);
  try { localStorage.setItem(KEY, JSON.stringify(p)); } catch {}
  window.dispatchEvent(new Event(EVT));
}

/** Subscribe to changes (this tab and others). Returns an unsubscribe function. */
export function onProgress(cb: () => void) {
  const s = (e: StorageEvent) => { if (e.key === KEY) cb(); };
  window.addEventListener(EVT, cb);
  window.addEventListener('storage', s);
  return () => { window.removeEventListener(EVT, cb); window.removeEventListener('storage', s); };
}

export const today = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

export function recordAnswers(list: { id: string; g: Grade; t: TopicId }[], src: Answer['src']) {
  if (!list.length) return;
  update(p => {
    const at = Date.now();
    for (const a of list) p.answers[a.id] = { g: a.g, t: a.t, at, src };
    const n = list.filter(a => a.g !== 'skip').length;
    if (n) p.days[today()] = (p.days[today()] || 0) + n;
  });
}

export const setLessonDone = (path: string, done: boolean) =>
  update(p => { p.lessons[path] = { ...(p.lessons[path] || { seen: Date.now() }), done }; });

export const visit = (path: string, title: string) =>
  update(p => {
    p.last = { path, title, at: Date.now() };
    if (!path.startsWith('/test/')) p.lessons[path] = { ...(p.lessons[path] || {}), seen: Date.now() };
  });

export const setGoal = (pct: number | undefined) => update(p => { p.goal = pct; });

export type TopicStat = { ok: number; bad: number; n: number; acc: number | null };

export function topicStats(p: Progress): Record<string, TopicStat> {
  const out: Record<string, TopicStat> = {};
  for (const [id, a] of Object.entries(p.answers)) {
    if (a.g === 'skip') continue;
    const s = (out[retag(id, a.t)] ??= { ok: 0, bad: 0, n: 0, acc: null });
    if (a.g === 'ok') s.ok++; else s.bad++;
    s.n++;
    s.acc = s.ok / s.n;
  }
  return out;
}

/** Record the result of today's question of the day (first try counts). */
export const recordDaily = (day: string, g: Grade) => update(p => { p.daily = p.daily || {}; if (!p.daily[day]) p.daily[day] = g; });

/** Consecutive days with the daily question done, ending today (or yesterday, if today is not done yet). */
export function dailyStreak(p: Progress | null): { streak: number; doneToday: boolean; best: number } {
  const d = p?.daily || {};
  const day = new Date();
  const doneToday = !!d[today(day)];
  if (!doneToday) day.setDate(day.getDate() - 1);
  let streak = 0;
  while (d[today(day)]) { streak++; day.setDate(day.getDate() - 1); }
  const keys = Object.keys(d).sort();
  let best = 0, run = 0, prev = '';
  for (const k of keys) {
    const t = new Date(k + 'T00:00:00'); t.setDate(t.getDate() - 1);
    run = prev && today(t) === prev ? run + 1 : 1;
    best = Math.max(best, run); prev = k;
  }
  return { streak, doneToday, best };
}
