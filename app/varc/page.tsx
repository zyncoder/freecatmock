import Link from 'next/link';
import { readLesson } from '@/lib/lessons';
import Faq from '@/components/Faq';
import { TOPICS } from '@/lib/varc';
import { rcPassages, varcPattern, varcQuestions } from '@/lib/varc-server';
import { MODELS } from '@/lib/percentile';
import { breadcrumbs, jsonLd, pageMeta, shortTitle } from '@/lib/seo';
import { abs } from '@/lib/site';

export const metadata = pageMeta({
  title: 'CAT VARC Preparation: Strategy & Past Questions',
  description: 'Free CAT VARC preparation: the section pattern by year, a study plan, and methods for RC, para jumbles, summary and odd sentence out, with past questions.',
  path: '/varc/',
  keywords: ['CAT VARC preparation', 'CAT VARC strategy', 'CAT VARC syllabus', 'CAT verbal ability', 'how to prepare VARC for CAT', 'CAT VARC previous year questions'],
});

export default function VarcHub() {
  const pattern = varcPattern();
  const counts = Object.fromEntries(TOPICS.map(t => [t.kind, t.kind === 'rc' ? rcPassages().length : varcQuestions(t.kind).length]));
  const rcQ = varcQuestions('rc').length;
  const allQ = rcQ + varcQuestions('pj').length + varcQuestions('sum').length + varcQuestions('odd').length;
  const p99 = Object.entries(MODELS).filter(([, m]) => m.sec99).map(([y, m]) => `${m.sec99!.VARC} marks in CAT ${y}`).join(' and ');

  const FAQ: [string, string][] = [
    ['How many RC passages are there in CAT VARC?', 'Four or five. The 2019 papers had 5 passages with 24 RC questions; the 2020 papers had 4 passages with 16 to 18 questions. RC is about 70% of the VARC section.'],
    ['Are grammar and vocabulary asked in CAT?', 'Not as separate questions. None of the 2017, 2019 or 2020 papers had a grammar, fill-in-the-blank or vocabulary question. Verbal ability is para jumbles, para summary and odd sentence out.'],
    ['Do para jumbles have negative marking in CAT?', 'No. Para jumbles and odd sentence out are type-in-the-answer (TITA) questions with no negative marking, so you should always attempt them. Para summary questions are multiple choice and do carry negative marking.'],
    ['What is a good VARC score for 99 percentile?', `Roughly ${p99}, according to published score-vs-percentile analyses. The cut-off changes every year with the paper's difficulty.`],
    ['How can I improve reading speed for CAT RC?', 'Read 30 to 45 minutes of long-form, argumentative writing every day on subjects you would not normally choose, and summarise each piece in two lines. Speed follows understanding; skimming tends to cost accuracy on inference questions.'],
  ];

  return (
    <main className="page">
      <p className="crumbs"><Link href="/">Home</Link> › CAT VARC preparation</p>
      <h1>CAT VARC Preparation: Pattern, Strategy and Past Questions</h1>
      <p className="sub">
        Verbal Ability and Reading Comprehension is the first section of the CAT. This guide shows what the section looks like in actual papers, how to approach each question type,
        and gives you every past VARC question from the official papers on this site, with answers.
      </p>

      <section className="card">
        <h2>Question types</h2>
        <div className="chap-grid">
          {TOPICS.map(t => (
            <Link key={t.slug} className="pcard" href={`/varc/${t.slug}/`}>
              <b>{t.title}</b>
              <span>{t.kind === 'rc' ? `Reading method, question types, ${counts.rc} past passages` : `Method, worked example, ${counts[t.kind]} past questions with answers`}</span>
            </Link>
          ))}
        </div>
        <h3>Guides</h3>
        <div className="chap-grid">
          {['rc-passage-types', 'vocabulary-for-cat', 'varc-study-plan'].map(g => readLesson('varc', g)).filter(Boolean).map(l => (
            <Link key={l!.slug} className="pcard" href={`/varc/${l!.slug}/`}>
              <b>{l!.title}</b>
              <span>{l!.description.split(':')[0]}.</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="card">
        <h2>CAT VARC pattern by year</h2>
        <p>Counted from the official papers. RC is {Math.round((rcQ / allQ) * 100)}% of all VARC questions across these papers.</p>
        <div style={{ overflowX: 'auto' }}>
          <table className="qtable">
            <thead><tr><th>Paper</th><th>Time</th><th>Questions</th><th>RC (passages)</th><th>Para jumbles</th><th>Para summary</th><th>Odd one out</th></tr></thead>
            <tbody>
              {pattern.map(r => (
                <tr key={r.meta.id}>
                  <td><Link href={`/papers/${r.meta.id}/#varc`}>{shortTitle(r.meta)}</Link></td>
                  <td>{r.mins} min</td><td>{r.total}</td><td>{r.rc} ({r.passages})</td><td>{r.pj}</td><td>{r.sum}</td><td>{r.odd}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <ul>
          <li><b>Marking:</b> +3 for a correct answer. RC and para summary are multiple choice with −1 for a wrong answer. Para jumbles and odd sentence out are TITA with no negative marking.</li>
          <li><b>No grammar or vocabulary questions</b> appear in any of these papers.</li>
        </ul>
      </section>

      <article className="card qa-body">
        <h2>A study plan from zero</h2>
        <ol>
          <li><b>Every day, start reading.</b> 30 to 45 minutes of long-form essays and opinion pieces in subjects you would not choose: philosophy, economics, science, sociology, art and history. Write two lines after each: the main claim and its strongest support. This is the habit that moves RC scores, and it needs months, so start now.</li>
          <li><b>Weeks 1–3: learn the methods.</b> Work through the <Link href="/varc/reading-comprehension/">RC guide</Link> and do one past passage a day, untimed, finding the line that proves each answer. Do the <Link href="/varc/para-jumbles/">para jumble</Link>, <Link href="/varc/para-summary/">summary</Link> and <Link href="/varc/odd-sentence-out/">odd-one-out</Link> methods and their worked examples.</li>
          <li><b>Weeks 4–8: timed practice.</b> Two RC passages a day at about 8–9 minutes each, plus five verbal ability questions. Keep an error log: for each miss, write the trap you fell for (too strong, out of scope, distortion, someone else&apos;s view).</li>
          <li><b>After that: full sections.</b> Take the VARC section of a <Link href="/">full past paper as a mock</Link> once a week, under the real section timer, and review every question, not just the wrong ones.</li>
        </ol>
        <aside className="qbox qbox-note">
          <div className="qbox-t">Attempt every TITA question</div>
          <p>Para jumbles and odd sentence out have no negative marking. Even when unsure, type your best answer before the section timer runs out.</p>
        </aside>
      </article>

      <Faq items={FAQ} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbs([['Home', '/'], ['CAT VARC preparation', '/varc/']], abs))} />
    </main>
  );
}
