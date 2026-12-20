import Link from 'next/link';
import { BASE } from '@/lib/papers';

/** One paper, three views: take it as a mock, read it with answers, or see your last result. */
export default function PaperTabs({ id, on }: { id: string; on: 'mock' | 'answers' | 'result' }) {
  const tabs: [typeof on, string, string][] = [
    ['mock', 'Take mock', `/test/${id}/`],
    ['answers', 'Questions & answers', `/papers/${id}/`],
    ['result', 'Your result', `/test/${id}/?view=result`],
  ];
  return (
    <nav className="ptabs" aria-label="Paper views">
      {tabs.map(([k, l, h]) =>
        // the result view is chosen by a query string, so load it as a full page
        k === 'result'
          ? <a key={k} href={BASE + h} rel="nofollow" className={k === on ? 'on' : ''} aria-current={k === on ? 'page' : undefined}>{l}</a>
          : <Link key={k} href={h} className={k === on ? 'on' : ''} aria-current={k === on ? 'page' : undefined}>{l}</Link>,
      )}
    </nav>
  );
}
