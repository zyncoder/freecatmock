import Link from 'next/link';

export default function Nav({ on }: { on?: 'papers' | 'answers' | 'qa' | 'percentile' }) {
  return (
    <nav className="nav" aria-label="Main">
      <Link href="/" className={on === 'papers' ? 'on' : ''}>Mock tests</Link>
      <Link href="/papers/" className={on === 'answers' ? 'on' : ''}>Question papers &amp; answers</Link>
      <Link href="/qa/" className={on === 'qa' ? 'on' : ''}>QA prep</Link>
      <Link href="/percentile/" className={on === 'percentile' ? 'on' : ''}>Percentile calculator</Link>
    </nav>
  );
}
