export type PaperMeta = {
  id: string;
  title: string;
  year: 2017 | 2019 | 2020;
  total: number;
  mins: number;
  note?: string;
};

export const PAPERS: PaperMeta[] = [
  { id: '2020-s2', title: 'CAT 2020 · Slot 2', year: 2020, total: 76, mins: 40 },
  { id: '2020-s3', title: 'CAT 2020 · Slot 3', year: 2020, total: 76, mins: 40 },
  { id: '2019-s1', title: 'CAT 2019 · Slot 1', year: 2019, total: 100, mins: 60 },
  { id: '2019-s2', title: 'CAT 2019 · Slot 2', year: 2019, total: 100, mins: 60 },
  { id: '2017-s1', title: 'CAT 2017 · Slot 1', year: 2017, total: 100, mins: 60 },
  { id: '2017-s2', title: 'CAT 2017 · Slot 2', year: 2017, total: 100, mins: 60 },
  { id: 'catking-2019-s1', title: 'CAT 2019 · Slot 1 (CATKing PDF)', year: 2019, total: 100, mins: 60, note: 'Same paper as the official 2019 Slot 1, different source' },
];

export const BASE = process.env.NEXT_PUBLIC_BASE_PATH || '';
export const paperMeta = (id: string) => PAPERS.find(p => p.id === id);

export const YEAR_INFO: Record<number, { date: string; iim: string; format: string }> = {
  2017: { date: '26 November 2017', iim: 'IIM Lucknow', format: '100 questions, 180 minutes (60 per section)' },
  2019: { date: '24 November 2019', iim: 'IIM Kozhikode', format: '100 questions, 180 minutes (60 per section)' },
  2020: { date: '29 November 2020', iim: 'IIM Indore', format: '76 questions, 120 minutes (40 per section)' },
};
