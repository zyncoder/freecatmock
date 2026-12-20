/** CAT VARC question types, and how to tell them apart from a question's stem. */
export type VarcKind = 'rc' | 'pj' | 'sum' | 'odd';

export function varcKind(stem: string, inSet: boolean): VarcKind {
  if (inSet) return 'rc';
  const s = stem.replace(/<[^>]+>/g, ' ').toLowerCase();
  if (/odd one|odd sentence|does not (fit|go)/.test(s)) return 'odd';
  if (/summar|essence/.test(s)) return 'sum';
  return 'pj';
}

export interface VarcTopic {
  slug: string;
  kind: VarcKind;
  title: string;
  short: string;
  seoTitle: string;
  description: string;
  keywords: string[];
  /** worked example: paper id and question number */
  example?: { id: string; n: number };
}

export const TOPICS: VarcTopic[] = [
  {
    slug: 'reading-comprehension',
    kind: 'rc',
    title: 'Reading Comprehension',
    short: 'RC',
    seoTitle: 'CAT Reading Comprehension: Strategy & Past RCs',
    description: 'How to crack CAT RC: passage length, the question types IIMs ask, a reading method, and every RC passage from CAT 2017, 2019 and 2020 with answers.',
    keywords: ['CAT reading comprehension', 'CAT RC strategy', 'CAT RC passages', 'CAT RC practice with answers', 'how to solve RC for CAT'],
  },
  {
    slug: 'para-jumbles',
    kind: 'pj',
    title: 'Para Jumbles',
    short: 'Para jumbles',
    seoTitle: 'CAT Para Jumbles: Method & Past Questions',
    description: 'A step-by-step method for CAT para jumbles (TITA, no negative marking), a worked CAT 2019 example, and every past CAT para jumble with official answers.',
    keywords: ['CAT para jumbles', 'para jumbles for CAT', 'CAT parajumble TITA', 'how to solve para jumbles', 'CAT para jumbles with answers'],
    example: { id: '2019-s1', n: 33 },
  },
  {
    slug: 'para-summary',
    kind: 'sum',
    title: 'Para Summary',
    short: 'Summaries',
    seoTitle: 'CAT Para Summary: Method & Past Questions',
    description: 'How to pick the best summary in CAT VARC: what the right option must keep, the four usual traps, a worked example, and every past question with answers.',
    keywords: ['CAT para summary', 'para summary questions CAT', 'CAT summary questions with answers', 'how to solve para summary', 'CAT VA summary'],
    example: { id: '2019-s1', n: 25 },
  },
  {
    slug: 'odd-sentence-out',
    kind: 'odd',
    title: 'Odd Sentence Out',
    short: 'Odd one out',
    seoTitle: 'CAT Odd Sentence Out: Method & Past Questions',
    description: 'How to find the odd sentence in CAT VARC: build the pairs, chain four, test the leftover. A worked example and every past odd-one-out question with answers.',
    keywords: ['CAT odd sentence out', 'odd one out CAT VARC', 'CAT odd sentence questions', 'odd sentence out with answers', 'how to solve odd one out CAT'],
    example: { id: '2019-s1', n: 28 },
  },
];

export const topicBySlug = (s: string) => TOPICS.find(t => t.slug === s);
