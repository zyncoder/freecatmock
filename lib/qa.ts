import 'server-only';
import fs from 'node:fs';
import path from 'node:path';

export type QNode =
  | { t: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'li' | 'oli' | 'label'; html: string }
  | { t: 'table'; rows: string[][]; head: boolean }
  | { t: 'box'; kind: 'formula' | 'shortcut' | 'concept' | 'trap' | 'example' | 'note'; title: string | null; example: boolean; children: QNode[] };

export type PracticeSet = { name: string; note: string; qs: { n: number; q: string; a: string }[] };
export type Chapter = {
  module: number; num: number; title: string; nodes: QNode[];
  sets: PracticeSet[]; practice_intro: QNode[]; after: QNode[];
};
type Book = { front: QNode[]; blueprint: QNode[]; chapters: Chapter[] };

export const book: Book = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'content', 'qa-book.json'), 'utf8'));

/** SEO metadata for each chapter, keyed by URL slug. */
export const CHAPTERS: { slug: string; num: number; title: string; seoTitle: string; description: string; keywords: string[]; real: string[] }[] = [
  {
    slug: 'foundation-toolkit', num: 0, title: 'The Foundation Toolkit',
    seoTitle: 'CAT Quant Basics: Squares, Fractions, Algebra Identities, LCM & HCF',
    description: 'The maths toolkit every CAT QA question assumes: squares, cubes, fraction-percentage table, algebra identities, surds, divisibility, LCM/HCF, with 30 practice questions.',
    keywords: ['CAT quant basics', 'CAT maths for beginners', 'fraction to percentage table', 'algebraic identities for CAT', 'divisibility rules', 'LCM HCF CAT'],
    real: [],
  },
  {
    slug: 'percentages', num: 1, title: 'Percentages',
    seoTitle: 'CAT Percentages: Concepts, Shortcuts, Traps & 30 Practice Questions',
    description: 'Learn percentages for CAT QA from zero: multiplying factors, successive change, base change, price-consumption, with solved examples, 30 practice questions and actual CAT questions.',
    keywords: ['CAT percentages', 'percentage questions for CAT', 'successive percentage change', 'percentage shortcuts', 'CAT quant percentages'],
    real: ['2019-s1:67', '2019-s1:69', '2019-s1:82', '2019-s2:72', '2019-s2:91', '2019-s2:94', '2019-s2:100', '2020-s2:70', '2020-s3:72', '2017-s1:67', '2017-s1:71', '2017-s1:75', '2017-s2:71', '2017-s2:76'],
  },
  {
    slug: 'profit-loss-discount', num: 2, title: 'Profit, Loss & Discount',
    seoTitle: 'CAT Profit, Loss & Discount: Formulas, Tricks & Practice Questions',
    description: 'Profit, loss and discount for CAT QA: CP, MP and SP chains, successive discounts, the same-SP trap, false weights, with solved examples, 30 practice questions and actual CAT questions.',
    keywords: ['CAT profit and loss', 'profit loss discount questions', 'successive discount formula', 'false weight questions', 'CAT quant arithmetic'],
    real: ['2019-s1:71', '2019-s2:68', '2019-s2:81', '2020-s2:52', '2020-s3:64', '2017-s1:72', '2017-s1:77', '2017-s1:78', '2017-s2:73', '2017-s2:75'],
  },
];

export const chapterBySlug = (slug: string) => {
  const meta = CHAPTERS.find(c => c.slug === slug);
  return meta ? { meta, ch: book.chapters.find(c => c.num === meta.num)! } : null;
};

export const slugify = (s: string) => s.replace(/<[^>]+>/g, '').toLowerCase().replace(/&[a-z]+;/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export const plainText = (s: string) => s.replace(/<[^>]+>/g, '').replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>');
