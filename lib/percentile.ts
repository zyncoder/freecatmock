/**
 * Approximate CAT raw-score → percentile estimates.
 *
 * IIM does not publish a marks-to-percentile table, and the real conversion uses
 * slot-normalised scaled scores. These anchors are compiled from coaching-institute
 * analyses (Career Launcher, Getmyuni, iQuanta, Careers360, HitBullseye) and are
 * averaged where sources disagree. Points marked `rough` are extrapolated below the
 * lowest published anchor (the 90th percentile) and are only a ballpark.
 */
export type Anchor = { marks: number; pct: number; rough?: boolean };
export type YearModel = {
  year: number;
  max: number;
  anchors: Anchor[]; // ascending by marks
  sec99?: { VARC: string; DILR: string; QA: string }; // marks needed for ~99th percentile in a section
};

// Below-90th points: fractions of the 90th-percentile score. Rough, not sourced.
const tail = (p90: number): Anchor[] => [
  { marks: 0, pct: 30, rough: true },
  { marks: Math.round(p90 * 0.3), pct: 50, rough: true },
  { marks: Math.round(p90 * 0.55), pct: 70, rough: true },
  { marks: Math.round(p90 * 0.72), pct: 80, rough: true },
];

export const MODELS: Record<number, YearModel> = {
  2017: {
    year: 2017,
    max: 300,
    anchors: [...tail(121), { marks: 121, pct: 90 }, { marks: 139, pct: 95 }, { marks: 173, pct: 99 }, { marks: 190, pct: 99.5, rough: true }, { marks: 230, pct: 99.95, rough: true }],
  },
  2019: {
    year: 2019,
    max: 300,
    anchors: [...tail(95), { marks: 95, pct: 90 }, { marks: 123, pct: 95 }, { marks: 148, pct: 98 }, { marks: 158, pct: 99 }, { marks: 172, pct: 99.5, rough: true }, { marks: 210, pct: 99.95, rough: true }],
    sec99: { VARC: '60–63', DILR: '46–50', QA: '57–60' },
  },
  2020: {
    year: 2020,
    max: 228,
    anchors: [...tail(63), { marks: 63, pct: 90 }, { marks: 77, pct: 95 }, { marks: 91, pct: 98 }, { marks: 101, pct: 99 }, { marks: 115, pct: 99.5 }, { marks: 131, pct: 99.99 }],
    sec99: { VARC: '40–42', DILR: '30–32', QA: '47–50' },
  },
};

export type Estimate = { pct: number; rough: boolean; label: string };

export function estimatePercentile(year: number, score: number): Estimate {
  const m = MODELS[year];
  const a = m.anchors;
  if (score <= a[0].marks) return { pct: a[0].pct, rough: true, label: `below ${a[0].pct}` };
  const top = a[a.length - 1];
  if (score >= top.marks) return { pct: top.pct, rough: !!top.rough, label: `${top.pct}+` };
  for (let i = 1; i < a.length; i++) {
    if (score <= a[i].marks) {
      const lo = a[i - 1], hi = a[i];
      const pct = lo.pct + ((score - lo.marks) / (hi.marks - lo.marks)) * (hi.pct - lo.pct);
      const r = pct >= 99 ? Math.round(pct * 100) / 100 : Math.round(pct * 10) / 10;
      return { pct: r, rough: !!(lo.rough || hi.rough), label: `≈ ${r}` };
    }
  }
  return { pct: top.pct, rough: true, label: `${top.pct}` };
}

export const SOURCES = [
  ['Career Launcher — CAT result trends 2017–2025', 'https://www.careerlauncher.com/blogs/cat-mba/cat-result-trends-2017-2025/'],
  ['Getmyuni — CAT 2019 score vs percentile', 'https://www.getmyuni.com/articles/cat-2019-score-vs-percentile'],
  ['iQuanta — CAT 2020 score vs percentile', 'https://www.iquanta.in/blog/?p=21884'],
  ['Careers360 — CAT score vs percentile', 'https://bschool.careers360.com/articles/cat-score-vs-percentile-2025-2024-2023-2022-2021-2020-what-marks-percentile-conversion-expected-this-year'],
  ['HitBullseye — CAT 2017 analysis', 'https://mba.hitbullseye.com/CAT/CAT-2017-Analysis.php'],
] as const;

/** Marks needed for a target percentile on a year's scale (inverse of estimatePercentile). */
export function marksFor(year: number, pct: number): number {
  const a = MODELS[year].anchors;
  if (pct <= a[0].pct) return 0;
  for (let i = 1; i < a.length; i++) {
    if (pct <= a[i].pct) {
      const lo = a[i - 1], hi = a[i];
      return Math.round(lo.marks + ((pct - lo.pct) / (hi.pct - lo.pct)) * (hi.marks - lo.marks));
    }
  }
  return a[a.length - 1].marks;
}

export const GOALS = [80, 90, 95, 98, 99, 99.5];
