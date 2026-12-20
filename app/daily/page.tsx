import Link from 'next/link';
import DailyQuestion from '@/components/DailyQuestion';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'CAT Question of the Day: Daily Practice',
  description: 'One actual CAT question every day from previous year papers, VARC and QA, with the official answer. Build a daily practice streak. Free, no login.',
  path: '/daily/',
  keywords: ['CAT question of the day', 'daily CAT practice', 'CAT daily question', 'CAT previous year questions'],
});

export default function Daily() {
  return (
    <main className="page">
      <p className="crumbs"><Link href="/">Dashboard</Link> › Question of the day</p>
      <h1>CAT question of the day</h1>
      <p className="sub">One actual CAT question a day, from a previous year paper, checked against the official key. Answer it daily to build a streak.</p>
      <DailyQuestion />
      <div className="card">
        <h2>How it works</h2>
        <ul>
          <li>A new question appears at midnight, your time. Everyone gets the same question that day.</li>
          <li>Questions are standalone VARC (para jumbles, summaries, odd sentence out) and QA questions from past CAT papers.</li>
          <li>Your first answer of the day counts towards your streak and your topic accuracy on the dashboard.</li>
          <li>Want more? Take a <Link href="/papers/">full mock</Link> or practise a topic in <Link href="/varc/">VARC</Link>, <Link href="/dilr/">DILR</Link> or <Link href="/qa/">QA</Link>.</li>
        </ul>
      </div>
    </main>
  );
}
