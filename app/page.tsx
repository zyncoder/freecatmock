import Link from 'next/link';
import Dashboard, { Greeting } from '@/components/Dashboard';
import { Activity, DailyCard, GoalCard, Mastery, NextUp } from '@/components/PathPanel';
import { IconArrow } from '@/components/Icons';
import { TOPICS } from '@/lib/varc';
import { CHAPTERS } from '@/lib/qa';
import { varcQuestions } from '@/lib/varc-server';
import Faq from '@/components/Faq';
import { PAPERS, YEAR_INFO } from '@/lib/papers';
import { shortTitle } from '@/lib/seo';

const official = PAPERS.filter(p => !p.note);

const FAQ: [string, string][] = [
  ['Are these CAT mock tests really free?', 'Yes. Every paper on this site is free to attempt, with no sign-up or login. Your progress is saved in your own browser.'],
  ['Are these the actual CAT previous year papers?', 'Yes. The 2017, 2019 and 2020 papers are the actual CAT question papers, rebuilt from official IIM response sheets, with the answers taken from the official answer keys.'],
  ['How is the CAT mock test scored?', 'Like the real exam: +3 for a correct answer, −1 for a wrong multiple-choice answer, and no negative marking for type-in-the-answer (TITA) questions. Unanswered questions score 0.'],
  ['Can I see my CAT percentile after the mock test?', 'Yes. The result page shows an estimated percentile for your score on that year\'s scale, based on published score-vs-percentile data. You can also use the CAT percentile calculator directly.'],
  ['What is the difference between exam mode and practice mode?', 'Exam mode follows the real CAT: each section is timed (60 minutes for 2017–2019 papers, 40 minutes for 2020) and you cannot return to a finished section. Practice mode has no timer and lets you move freely.'],
  ['Which CAT previous year papers are available?', `CAT 2020 Slot 2 and Slot 3, CAT 2019 Slot 1 and Slot 2, and CAT 2017 Slot 1 and Slot 2, each with VARC, DILR and QA sections.`],
];

export default function Home() {
  const varcCount = (['rc', 'pj', 'sum', 'odd'] as const).reduce((n, k) => n + varcQuestions(k).length, 0);
  const paperQ = official.reduce((n, p) => n + p.total, 0);
  const modules = [
    { href: '/varc/', name: 'VARC preparation', sub: 'Reading comprehension, para jumbles, summary, odd one out', what: `${TOPICS.length} guides`, extra: `${varcCount} past questions` },
    { href: '/qa/', name: 'QA preparation', sub: 'Quant from zero: concepts, shortcuts, traps, graded practice', what: `${CHAPTERS.length} chapters`, extra: '30 practice questions each' },
    { href: '/dilr/', name: 'DILR preparation', sub: 'Set types, choosing sets, a solving method, every past set', what: 'Guide', extra: 'all past DILR sets' },
    { href: '/papers/', name: 'Question papers & answers', sub: 'Answer every question and check it against the official key', what: `${official.length} papers`, extra: `${paperQ} questions` },
    { href: '/percentile/', name: 'Percentile calculator', sub: 'Score vs percentile for CAT 2017, 2019 and 2020', what: '3 years', extra: 'sectional 99th cut-offs' },
  ];
  return (
    <main className="dash">
      <div className="dhead">
        <div>
          <Greeting />
          <h1>Free CAT Mock Tests from Previous Year Papers</h1>
          <p className="sub">
            Attempt actual CAT previous year question papers as timed online mock tests, with the official answer keys.
            Get your sectional score, a full answer review and an estimated percentile. Free, no login.
          </p>
        </div>
        <Link className="btn primary" href="#papers">Choose a paper</Link>
      </div>

      <div className="grid g-main" style={{ marginBottom: 12 }}>
        <NextUp />
        <div className="stack"><DailyCard /><GoalCard /></div>
      </div>

      <Dashboard middle={
        <div className="grid g-main" style={{ marginBottom: 12 }}>
          <Mastery />
          <Activity />
        </div>
      } />

      <div className="grid g-main" style={{ marginBottom: 12 }}>
        <section className="card">
          <div className="chead"><div><h2>Prep modules</h2><p>Learn the method, then practise on real CAT questions.</p></div></div>
          <div style={{ overflowX: 'auto' }}>
            <table className="mtbl">
              <thead><tr><th>Module</th><th>Inside</th><th className="hide-sm">Practice</th><th><span className="sr-only">Open</span></th></tr></thead>
              <tbody>
                {modules.map(m => (
                  <tr key={m.href}>
                    <td><Link href={m.href} style={{ color: 'inherit', textDecoration: 'none' }}><b>{m.name}</b></Link><small>{m.sub}</small></td>
                    <td>{m.what}</td>
                    <td className="hide-sm">{m.extra}</td>
                    <td style={{ width: 50 }}><Link className="round" href={m.href} aria-label={m.name}><IconArrow /></Link></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="card">
          <div className="chead"><div><h2>CAT previous year papers with answers</h2><p>Read any paper with its answer key.</p></div></div>
          <table className="tbl">
            <tbody>
              <tr><th>Paper</th><th>Answer key</th></tr>
              {official.map(p => (
                <tr key={p.id}>
                  <td><Link href={`/test/${p.id}/`}><b>{shortTitle(p)}</b></Link><br /><span className="note">{YEAR_INFO[p.year].date}</span></td>
                  <td><Link href={`/papers/${p.id}/`}>View paper</Link></td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </div>

      <div className="grid g-2" style={{ marginBottom: 12 }}>
        <section className="card">
          <h2>Why practise with actual CAT papers?</h2>
          <p>Coaching mocks imitate the CAT; previous year papers <em>are</em> the CAT. They show the real difficulty mix, the length of reading comprehension passages, the style of DILR sets and the topics IIMs actually test in quantitative ability.</p>
          <ul>
            <li><b>Real exam interface:</b> question palette, mark for review, section timers and TITA questions.</li>
            <li><b>Official answer keys</b> from IIM response sheets, not crowd-sourced answers.</li>
            <li><b>Section-wise analysis:</b> correct, wrong and skipped questions with scores for VARC, DILR and QA.</li>
            <li><b>Percentile estimate</b> on the same year&apos;s scale. See the <Link href="/percentile/">CAT score vs percentile calculator</Link>.</li>
          </ul>
        </section>
        <section className="card">
          <h2>How it works</h2>
          <ul>
            <li><b>Exam mode</b>: timed per section, in order, like the real CAT.</li>
            <li><b>Practice mode</b>: no timer, move freely between sections.</li>
            <li>Marking: +3 correct, −1 wrong multiple-choice, 0 wrong type-in answer.</li>
            <li>Progress is saved in this browser, so you can close the tab and resume.</li>
          </ul>
          <p className="note" style={{ marginTop: 12 }}>New to the sections? Start with <Link href="/varc/">VARC</Link>, <Link href="/dilr/">DILR</Link> or <Link href="/qa/">QA preparation</Link>.</p>
        </section>
      </div>

      <Faq items={FAQ} />
    </main>
  );
}
