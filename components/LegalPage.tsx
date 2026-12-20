import Link from 'next/link';
import { UPDATED } from '@/lib/site';

export default function LegalPage({ title, intro, children }: { title: string; intro: string; children: React.ReactNode }) {
  return (
    <main className="page legal">
      <p className="crumbs"><Link href="/">Dashboard</Link> › {title}</p>
      <h1>{title}</h1>
      <p className="sub">{intro}</p>
      <div className="card">{children}</div>
      <p className="note">Last updated {UPDATED}. See also: <Link href="/about/">About</Link> · <Link href="/contact/">Contact</Link> · <Link href="/privacy/">Privacy</Link> · <Link href="/terms/">Terms</Link> · <Link href="/disclaimer/">Disclaimer</Link></p>
    </main>
  );
}
