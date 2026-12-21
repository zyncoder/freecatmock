import 'server-only';
import fs from 'node:fs';
import path from 'node:path';
import { QA_REFS } from './qa-refs';
import { QA_SYLLABUS } from './syllabus';
import { readLesson } from './lessons';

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

export type ChapterMeta = { slug: string; num: number; title: string; seoTitle: string; description: string; keywords: string[]; real: string[]; mins?: number };

/** SEO metadata for each chapter, keyed by URL slug. */
const BOOK_META: ChapterMeta[] = [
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
    real: QA_REFS.percentages,
  },
  {
    slug: 'profit-loss-discount', num: 2, title: 'Profit, Loss & Discount',
    seoTitle: 'CAT Profit, Loss & Discount: Formulas, Tricks & Practice Questions',
    description: 'Profit, loss and discount for CAT QA: CP, MP and SP chains, successive discounts, the same-SP trap, false weights, with solved examples, 30 practice questions and actual CAT questions.',
    keywords: ['CAT profit and loss', 'profit loss discount questions', 'successive discount formula', 'false weight questions', 'CAT quant arithmetic'],
    real: QA_REFS['profit-loss-discount'],
  },
];

/** Every chapter with content, in study order: the first three come from the course book, the rest from content/qa/*.md. */
export const CHAPTERS: ChapterMeta[] = QA_SYLLABUS.flatMap(c => {
  const bm = BOOK_META.find(m => m.slug === c.slug);
  if (bm) return [bm];
  const l = readLesson('qa', c.slug);
  return l ? [{ slug: c.slug, num: c.num, title: c.title, seoTitle: l.seoTitle, description: l.description, keywords: l.keywords, real: QA_REFS[c.slug] || [], mins: l.mins }] : [];
});

export const chapterBySlug = (slug: string): { meta: ChapterMeta; ch: Chapter } | null => {
  const meta = CHAPTERS.find(c => c.slug === slug);
  if (!meta) return null;
  const fromBook = book.chapters.find(c => c.num === meta.num && BOOK_META.some(m => m.slug === slug));
  if (fromBook) return { meta, ch: fromBook };
  const l = readLesson('qa', slug)!;
  const mod = QA_SYLLABUS.find(c => c.slug === slug)!.module;
  return { meta, ch: { module: mod, num: meta.num, title: meta.title, nodes: l.nodes, sets: l.sets, practice_intro: [], after: [] } };
};

export const slugify = (s: string) => s.replace(/<[^>]+>/g, '').toLowerCase().replace(/&[a-z]+;/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export const plainText = (s: string) => s.replace(/<[^>]+>/g, '').replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>');
