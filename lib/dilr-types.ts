/** DILR set types, in study order, with the past CAT sets of each type ("paperId:firstQuestion"). Client-safe. */
export type DilrType = { slug: string; title: string; short: string; blurb: string; sets: string[] };

export const DILR_TYPES: DilrType[] = [
  { slug: 'arrangements-scheduling', title: 'Arrangements & Scheduling', short: 'Arrangements', blurb: 'Placing people or items in slots, shelves, days or seats under conditions.', sets: ['2019-s1:35', '2019-s2:51', '2020-s2:27', '2020-s2:39'] },
  { slug: 'matching-grids', title: 'Matching & Grid Puzzles', short: 'Matching & grids', blurb: 'Linking several attributes, or filling a grid whose rows and columns follow rules.', sets: ['2019-s1:55', '2019-s2:55', '2019-s2:59', '2020-s2:43', '2020-s3:45'] },
  { slug: 'tournaments-scoring', title: 'Tournaments, Rankings & Scoring', short: 'Tournaments & scores', blurb: 'Rounds, points, votes and ranks, where totals and orderings constrain each other.', sets: ['2019-s1:43', '2019-s1:51', '2019-s2:63', '2020-s2:33'] },
  { slug: 'games-puzzles', title: 'Games & Number Puzzles', short: 'Games & puzzles', blurb: 'Rule-based games, coded arithmetic and search strategies.', sets: ['2019-s1:39', '2019-s1:63', '2020-s3:27', '2020-s3:33'] },
  { slug: 'routes-networks', title: 'Routes & Networks', short: 'Routes & networks', blurb: 'Maps, paths, flows and lines of sight between connected points.', sets: ['2019-s1:47'] },
  { slug: 'venn-sets', title: 'Venn Diagram Sets', short: 'Venn sets', blurb: 'Groups that overlap: surveys, preferences and facilities counted in regions.', sets: ['2019-s2:39', '2020-s3:37'] },
  { slug: 'data-interpretation', title: 'Data Interpretation: Charts, Tables & Caselets', short: 'Data interpretation', blurb: 'Reading tables, bar and line charts and paragraph data, then calculating fast.', sets: ['2019-s1:59', '2019-s2:35', '2019-s2:43', '2019-s2:47', '2020-s2:47', '2020-s3:41'] },
];
export const dilrTypeBySlug = (s: string) => DILR_TYPES.find(t => t.slug === s);
