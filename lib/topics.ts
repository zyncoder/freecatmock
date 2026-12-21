/** Topic tags for every question, so mocks, practice and lessons share one picture of strengths. Client-safe. */
import { varcKind } from './varc';
import { QA_REFS } from './qa-refs';
import { QA_SYLLABUS } from './syllabus';
import type { Question } from './types';

export type TopicId = 'rc' | 'pj' | 'sum' | 'odd' | 'dilr' | 'qa' | `qa-${string}`;
export type Topic = { id: TopicId; label: string; sec: 'VARC' | 'DILR' | 'QA'; href: string; lesson: string };

export const TOPIC_LIST: Topic[] = [
  { id: 'rc', label: 'Reading comprehension', sec: 'VARC', href: '/varc/reading-comprehension/', lesson: 'RC guide' },
  { id: 'pj', label: 'Para jumbles', sec: 'VARC', href: '/varc/para-jumbles/', lesson: 'Para jumbles guide' },
  { id: 'sum', label: 'Para summary', sec: 'VARC', href: '/varc/para-summary/', lesson: 'Para summary guide' },
  { id: 'odd', label: 'Odd sentence out', sec: 'VARC', href: '/varc/odd-sentence-out/', lesson: 'Odd sentence guide' },
  { id: 'dilr', label: 'DILR sets', sec: 'DILR', href: '/dilr/', lesson: 'DILR guide' },
  ...QA_SYLLABUS.filter(c => QA_REFS[c.slug]?.length).map(c => ({
    id: `qa-${c.slug}` as TopicId, label: c.title, sec: 'QA' as const, href: `/qa/${c.slug}/`, lesson: `${c.short} chapter`,
  })),
  { id: 'qa', label: 'Other QA topics', sec: 'QA', href: '/qa/', lesson: 'QA course' },
];
export const topicById = (id: TopicId) => TOPIC_LIST.find(t => t.id === id) ?? TOPIC_LIST.find(t => t.id === 'qa')!;

const qaIndex: Record<string, TopicId> = {};
for (const [slug, refs] of Object.entries(QA_REFS)) for (const r of refs) qaIndex[r] = `qa-${slug}` as TopicId;

export const qid = (paperId: string, n: number) => `${paperId}:${n}`;

export function topicOf(paperId: string, q: Pick<Question, 'n' | 'sec' | 'stem' | 'g'>): TopicId {
  if (q.sec === 0) return varcKind(q.stem, q.g !== null && q.g !== undefined);
  if (q.sec === 1) return 'dilr';
  return qaIndex[qid(paperId, q.n)] ?? 'qa';
}

/** The section a single-section mock link should open, per topic. */
export const sectionOf = (t: TopicId) => (topicById(t).sec === 'VARC' ? 'varc' : topicById(t).sec === 'DILR' ? 'dilr' : 'qa');

/** Older saved answers were tagged before every QA question had a chapter: re-tag them from the question id. */
export const retag = (id: string, t: TopicId): TopicId => (t === 'qa' ? qaIndex[id] ?? t : t);
