import Link from 'next/link';
import Nav from '@/components/Nav';

export const metadata = { title: 'Page not found', robots: { index: false }, alternates: { canonical: null } };

export default function NotFound() {
  return (
    <main className="page">
      <Nav />
      <h1>Page not found</h1>
      <p className="sub">That page doesn&apos;t exist. Try one of these:</p>
      <ul>
        <li><Link href="/">Free CAT mock tests</Link></li>
        <li><Link href="/papers/">CAT previous year question papers with answers</Link></li>
        <li><Link href="/percentile/">CAT percentile calculator</Link></li>
      </ul>
    </main>
  );
}
