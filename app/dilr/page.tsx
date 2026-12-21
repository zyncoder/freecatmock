import Link from 'next/link';
import Faq from '@/components/Faq';
import LessonHeader from '@/components/LessonHeader';
import LessonFooter from '@/components/LessonFooter';
import { dilrSets, VARC_PAPERS, paper } from '@/lib/varc-server';
import { DILR_TYPES } from '@/lib/dilr-types';
import { MODELS } from '@/lib/percentile';
import { breadcrumbs, jsonLd, pageMeta, shortTitle } from '@/lib/seo';
import { abs, SITE_NAME } from '@/lib/site';

export const metadata = pageMeta({
  title: 'CAT DILR Preparation: Strategy & Past Sets',
  description: 'Free CAT DILR preparation: the set types IIMs use, how to pick sets in the first minutes, a solving method, and every past DILR set from CAT 2017, 2019 and 2020 with answers.',
  path: '/dilr/',
  keywords: ['CAT DILR preparation', 'CAT DILR strategy', 'CAT LRDI sets', 'CAT DILR previous year sets', 'how to prepare DILR for CAT', 'CAT logical reasoning'],
});

const FAQ: [string, string][] = [
  ['How many DILR sets are there in CAT?', 'In the 2017 and 2019 papers, 8 sets of 4 questions (32 questions in 60 minutes). In the 2020 papers, 5 sets (24 questions) in 40 minutes. Some sets mix multiple-choice and type-in (TITA) questions.'],
  ['How many DILR sets should I attempt in CAT?', 'Most strong scorers solve 3 to 4 sets fully rather than touching all of them. One fully solved set is 12 marks with high accuracy; four half-solved sets usually score less.'],
  ['What is a good DILR score for 99 percentile?', `Roughly ${Object.entries(MODELS).filter(([, m]) => m.sec99).map(([y, m]) => `${m.sec99!.DILR} marks in CAT ${y}`).join(' and ')}, according to published score-vs-percentile analyses.`],
  ['Do I need maths for CAT DILR?', 'Only arithmetic: percentages, averages, ratios and careful counting. The difficulty is in organising the information, not in calculation.'],
];

export default function DilrHub() {
  const sets = dilrSets();
  const qCount = VARC_PAPERS.reduce((n, p) => n + paper(p.id).questions.filter(q => q.sec === 1).length, 0);
  const visual = sets.filter(s => s.visual).length;
  const resource = {
    '@context': 'https://schema.org', '@type': 'LearningResource', name: 'CAT DILR preparation', url: abs('/dilr/'),
    learningResourceType: ['Lesson', 'Practice problems'], isAccessibleForFree: true, inLanguage: 'en',
    teaches: ['Choosing DILR sets', 'Arrangement and scheduling puzzles', 'Data interpretation from charts and tables', 'Games and tournaments'],
    provider: { '@type': 'Organization', name: SITE_NAME, url: abs('/') },
  };
  return (
    <main className="page">
      <p className="crumbs"><Link href="/">Home</Link> › CAT DILR preparation</p>
      <h1>CAT DILR Preparation: Set Types, Strategy and Past Sets</h1>
      <p className="sub">Data Interpretation and Logical Reasoning is the CAT section where choosing well matters most. This guide covers the kinds of set IIMs use, how to choose which to attempt, a method for solving them, and every past DILR set to practise on.</p>
      <LessonHeader path="/dilr/" title="CAT DILR preparation" topic="dilr" mins={20} practice={`${sets.length} past sets, ${qCount} questions`} />

      <section className="card">
        <h2>Lessons by set type</h2>
        <p className="note">A method for each kind of set, with every past CAT set of that kind to solve on the page.</p>
        <div className="chap-grid">
          {DILR_TYPES.map(t => (
            <Link key={t.slug} className="pcard" href={`/dilr/${t.slug}/`}>
              <b>{t.title}</b>
              <span>{t.blurb} {t.sets.length} past set{t.sets.length === 1 ? '' : 's'}.</span>
            </Link>
          ))}
        </div>
      </section>

      <article className="card qa-body">
        <h2 id="what-dilr-looks-like">What CAT DILR looks like</h2>
        <p>
          Every DILR question belongs to a <b>set</b>: a description, often with a chart or table, followed by 4 to 6 questions (the 2020 papers also had sets
          split into one-question parts). Across the six official papers on this site there are {sets.length} sets and {qCount} questions, and {visual} of the sets
          give part of their data as a chart, table or diagram.
        </p>
        <p>Sets fall into a handful of families. Knowing them lets you recognise, within a minute, how much work a set will take.</p>
        <table className="qtable">
          <thead><tr><th>Family</th><th>Examples from past papers</th><th>What it asks of you</th></tr></thead>
          <tbody>
            <tr><td>Arrangement and scheduling</td><td>Items on supermarket shelves, seminars across days, cars in parking slots</td><td>Place people or things in positions or time slots under rules. Draw the grid first; fix the most constrained items.</td></tr>
            <tr><td>Games and tournaments</td><td>Archery scores, a dance competition, a TV game show with boxes</td><td>Track points, rounds or rankings. Write down the scoring rule before anything else.</td></tr>
            <tr><td>Data from charts and tables</td><td>Vendor ratings on a radar chart, crimes by state, store sales by city</td><td>Read values carefully and compare them. Calculation is light; misreading a scale is the usual mistake.</td></tr>
            <tr><td>Routes and networks</td><td>A street map of intersections</td><td>Count paths or check what is visible or reachable. Mark the diagram as you go.</td></tr>
            <tr><td>Number and grid puzzles</td><td>A coded six-digit addition, beads in a 5 × 5 grid</td><td>Use digit and sum constraints; work from the column or row with the fewest options.</td></tr>
            <tr><td>Elections and votes</td><td>Candidates and vote shares in constituencies</td><td>Combine percentages with rules about who wins. Keep totals in a table.</td></tr>
          </tbody>
        </table>

        <h2 id="choosing-sets">Choosing sets: the first five minutes</h2>
        <p>You will not have time to solve every set, and you do not need to. The skill that separates scores in DILR is choosing.</p>
        <ol>
          <li><b>Scan every set once.</b> Spend about 30 seconds on each: read the first paragraph and glance at the questions.</li>
          <li><b>Rate each set</b> easy, medium or leave. Easy sets have few variables, clear rules, and questions that ask about the same structure.</li>
          <li><b>Start with your two easiest.</b> Solve them completely before moving on.</li>
          <li><b>Set a cut-off.</b> If a set has given you nothing after 8 minutes, leave it and take the next on your list.</li>
        </ol>
        <aside className="qbox qbox-shortcut">
          <div className="qbox-t">Look at the questions while choosing</div>
          <p>Type-in (TITA) questions have no negative marking, and a set where two or three questions can be answered from a partial solution is often worth starting even if you cannot finish it.</p>
        </aside>

        <h2 id="solving-method">A method for solving a set</h2>
        <ol>
          <li><b>Draw the structure before reading the rules twice:</b> a grid for arrangements, a table for scores, a list of totals for data sets.</li>
          <li><b>Fill in the direct facts first</b>, then the rules that fix one item (&ldquo;X is in slot 3&rdquo;), then the rules that link two (&ldquo;X is just after Y&rdquo;).</li>
          <li><b>Branch only when you must.</b> If two cases remain, write both side by side and drop one as soon as a rule breaks it.</li>
          <li><b>Read each question for its extra condition.</b> Many questions add a new fact (&ldquo;if Y is in slot 5&rdquo;); apply it to a copy of your grid, not the original.</li>
        </ol>
        <aside className="qbox qbox-trap">
          <div className="qbox-t">Trap</div>
          <p>The most expensive DILR mistake is spending 20 minutes on one set you never finish. Accuracy on three sets beats partial work on six.</p>
        </aside>

        <h2 id="practice-plan">How to practise</h2>
        <ul>
          <li>Two sets a day, timed at about 12 minutes each, from the list below.</li>
          <li>After each set, write down what slowed you down: reading the rules, the structure you drew, or one rule you missed.</li>
          <li>Once a week, take a full DILR section with the timer: it trains the choosing, which single sets cannot.</li>
        </ul>
      </article>

      <section className="card" id="past-sets">
        <h2>All past CAT DILR sets</h2>
        <p className="note">Each set opens in its paper, where you can answer its questions and check them against the official key.</p>
        {VARC_PAPERS.map(p => (
          <div key={p.id}>
            <h3>{shortTitle(p)} DILR sets</h3>
            <ol className="realq">
              {sets.filter(x => x.id === p.id).map(x => (
                <li key={x.first}>
                  <Link href={`/papers/${p.id}/#q${x.first}`}><b>{x.first === x.last ? `Question ${x.first}` : `Questions ${x.first}–${x.last}`}</b></Link>
                  <span className="note"> · {x.count} question{x.count === 1 ? '' : 's'}{x.visual ? ' · with chart or table' : ''}</span>
                  {x.opening && <><br /><span className="note">{x.opening}</span></>}
                </li>
              ))}
            </ol>
          </div>
        ))}
      </section>

      <Faq items={FAQ} />
      <LessonFooter section="dilr" hub={{ href: '/', title: 'Dashboard' }}
        prev={{ href: '/varc/', title: 'VARC preparation' }} next={{ href: `/dilr/${DILR_TYPES[0].slug}/`, title: DILR_TYPES[0].title }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(resource)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbs([['Home', '/'], ['CAT DILR preparation', '/dilr/']], abs))} />
    </main>
  );
}
