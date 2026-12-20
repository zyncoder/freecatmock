import Link from 'next/link';
import Nav from '@/components/Nav';
import PaperList from '@/components/PaperList';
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
  return (
    <main className="page">
      <Nav on="papers" />
      <h1>Free CAT Mock Tests from Previous Year Papers</h1>
      <p className="sub">
        Attempt actual CAT previous year question papers as timed online mock tests, with the official answer keys.
        Get your sectional score, a full answer review and an estimated percentile. Free, no login.
      </p>
      <PaperList />

      <section className="card">
        <h2>CAT previous year papers with answers</h2>
        <table className="tbl">
          <tbody>
            <tr><th>Paper</th><th>Exam date</th><th>Mock test</th><th>Questions &amp; answers</th></tr>
            {official.map(p => (
              <tr key={p.id}>
                <td>{shortTitle(p)}</td>
                <td>{YEAR_INFO[p.year].date}</td>
                <td><Link href={`/test/${p.id}/`}>Take mock</Link></td>
                <td><Link href={`/papers/${p.id}/`}>View paper</Link></td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="card">
        <h2>CAT VARC preparation</h2>
        <p>The <Link href="/varc/">CAT VARC guide</Link> shows the section pattern year by year and how to approach each question type, with every past question and its answer: <Link href="/varc/reading-comprehension/">reading comprehension</Link>, <Link href="/varc/para-jumbles/">para jumbles</Link>, <Link href="/varc/para-summary/">para summary</Link> and <Link href="/varc/odd-sentence-out/">odd sentence out</Link>.</p>
      </section>

      <section className="card">
        <h2>CAT quant preparation from zero</h2>
        <p>New to QA? Start with the <Link href="/qa/">CAT QA preparation course</Link>: every quant topic ranked by how often CAT asks it, then lessons with shortcuts, traps and graded practice, starting with the <Link href="/qa/foundation-toolkit/">foundation toolkit</Link>, <Link href="/qa/percentages/">percentages</Link> and <Link href="/qa/profit-loss-discount/">profit, loss &amp; discount</Link>.</p>
      </section>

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
      </section>

      <Faq items={FAQ} />
    </main>
  );
}
