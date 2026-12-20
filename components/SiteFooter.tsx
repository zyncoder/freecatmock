import Link from 'next/link';
import { SITE_NAME } from '@/lib/site';

export default function SiteFooter() {
  return (
    <footer className="sitefoot">
      <nav aria-label="Site">
        <Link href="/about/">About</Link>
        <Link href="/daily/">Question of the day</Link>
        <Link href="/papers/">Papers</Link>
        <Link href="/contact/">Contact</Link>
        <Link href="/privacy/">Privacy</Link>
        <Link href="/terms/">Terms</Link>
        <Link href="/disclaimer/">Disclaimer</Link>
      </nav>
      <p>© {new Date().getFullYear()} {SITE_NAME}. Not affiliated with the IIMs. Percentiles are estimates.</p>
    </footer>
  );
}
