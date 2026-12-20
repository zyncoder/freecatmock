import Link from 'next/link';
import LegalPage from '@/components/LegalPage';
import Contact from '@/components/Contact';
import { pageMeta } from '@/lib/seo';
import { PAPERS } from '@/lib/papers';
import { SITE_NAME } from '@/lib/site';

export const metadata = pageMeta({
  title: 'About Free CAT Mock',
  description: 'Free CAT Mock lets you take actual previous year CAT papers as timed mocks, with official answer keys, topic lessons and percentile estimates. Free, no login.',
  path: '/about/',
});

export default function About() {
  return (
    <LegalPage title={`About ${SITE_NAME}`} intro="Actual CAT papers, taken the way the exam is taken, for free.">
      <h2>What this is</h2>
      <p>{SITE_NAME} turns {PAPERS.length} previous year CAT papers into timed online mocks. Each paper runs section by section with the exam&apos;s timers, marking (+3, −1 for a wrong multiple-choice answer, no penalty for a wrong typed answer) and question palette. Answers are checked against the official IIM answer keys.</p>
      <p>Around the mocks are short lessons on each question type (reading comprehension, para jumbles, DILR sets, QA chapters), practice on past questions, a daily question, and an estimate of the percentile your score would have earned in that year.</p>
      <h2>Why it is free</h2>
      <p>Most CAT aspirants already pay for coaching or test series. Previous year papers are the best practice material there is, and they should be easy to take properly. The site is paid for by a small number of ads on lesson and result pages. There are never ads inside a test.</p>
      <h2>Your data</h2>
      <p>There is no sign-up. Your attempts, answers and progress are saved only in your own browser. See the <Link href="/privacy/">privacy policy</Link>.</p>
      <h2>Not affiliated with the IIMs</h2>
      <p>CAT is conducted by the Indian Institutes of Management. This site is independent and is not connected with or endorsed by any IIM. See the <Link href="/disclaimer/">disclaimer</Link>.</p>
      <h2>Found a mistake?</h2>
      <p>If an answer, a question or a percentile figure looks wrong, please <Contact subject="Correction" />. Corrections are usually made within a few days.</p>
    </LegalPage>
  );
}
