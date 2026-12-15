import Link from 'next/link';

export default function Nav({ on }: { on: 'papers' | 'percentile' }) {
  return (
    <nav className="nav">
      <Link href="/" className={on === 'papers' ? 'on' : ''}>Papers</Link>
      <Link href="/percentile/" className={on === 'percentile' ? 'on' : ''}>Percentile calculator</Link>
    </nav>
  );
}
