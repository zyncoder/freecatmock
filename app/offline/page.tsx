import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Offline', robots: { index: false, follow: false } };

export default function Offline() {
  return (
    <main className="page">
      <h1>You&apos;re offline</h1>
      <p className="sub">This page hasn&apos;t been saved on this device yet. Pages and papers you have opened before still work offline.</p>
      <div className="row"><Link className="btn primary" href="/">Dashboard</Link><Link className="btn" href="/papers/">Papers</Link></div>
    </main>
  );
}
