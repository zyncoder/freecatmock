/** The QA course outline, in study order. Client-safe (used for topic tags, the dashboard and navigation). */
export type QaChapterMeta = { slug: string; num: number; module: number; title: string; short: string };

export const QA_MODULES = ['Foundations', 'Arithmetic', 'Algebra', 'Geometry & mensuration', 'Modern maths'];

export const QA_SYLLABUS: QaChapterMeta[] = [
  { slug: 'foundation-toolkit', num: 0, module: 0, title: 'The Foundation Toolkit', short: 'Foundations' },
  { slug: 'percentages', num: 1, module: 1, title: 'Percentages', short: 'Percentages' },
  { slug: 'profit-loss-discount', num: 2, module: 1, title: 'Profit, Loss & Discount', short: 'Profit & loss' },
  { slug: 'simple-compound-interest', num: 3, module: 1, title: 'Simple & Compound Interest', short: 'Interest' },
  { slug: 'ratio-proportion', num: 4, module: 1, title: 'Ratio, Proportion & Variation', short: 'Ratio' },
  { slug: 'averages', num: 5, module: 1, title: 'Averages', short: 'Averages' },
  { slug: 'mixtures-alligation', num: 6, module: 1, title: 'Mixtures & Alligation', short: 'Mixtures' },
  { slug: 'time-speed-distance', num: 7, module: 1, title: 'Time, Speed & Distance', short: 'Speed & distance' },
  { slug: 'time-work', num: 8, module: 1, title: 'Time & Work', short: 'Time & work' },
  { slug: 'number-system', num: 9, module: 2, title: 'Number System', short: 'Numbers' },
  { slug: 'linear-quadratic-equations', num: 10, module: 2, title: 'Linear & Quadratic Equations', short: 'Equations' },
  { slug: 'inequalities-modulus', num: 11, module: 2, title: 'Inequalities, Modulus & Maxima-Minima', short: 'Inequalities' },
  { slug: 'logarithms-indices', num: 12, module: 2, title: 'Logarithms, Indices & Surds', short: 'Logs & indices' },
  { slug: 'functions-graphs', num: 13, module: 2, title: 'Functions & Graphs', short: 'Functions' },
  { slug: 'progressions', num: 14, module: 2, title: 'Progressions & Series', short: 'Progressions' },
  { slug: 'geometry', num: 15, module: 3, title: 'Geometry: Triangles, Circles & Polygons', short: 'Geometry' },
  { slug: 'mensuration', num: 16, module: 3, title: 'Mensuration', short: 'Mensuration' },
  { slug: 'coordinate-geometry', num: 17, module: 3, title: 'Coordinate Geometry', short: 'Coordinates' },
  { slug: 'permutations-combinations-probability', num: 18, module: 4, title: 'Permutations, Combinations & Probability', short: 'P&C, probability' },
  { slug: 'set-theory', num: 19, module: 4, title: 'Set Theory & Venn Diagrams', short: 'Sets' },
];
