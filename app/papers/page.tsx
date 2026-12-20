import Link from 'next/link';
import { PAPERS, YEAR_INFO } from '@/lib/papers';
import { breadcrumbs, jsonLd, pageMeta, shortTitle } from '@/lib/seo';
import { abs } from '@/lib/site';

export const metadata = pageMeta({
  title: 'CAT Previous Year Papers with Answers (2017–2020)',
  description: 'Free CAT previous year question papers with official answer keys: CAT 2020, 2019 and 2017, all slots. Read every VARC, DILR and QA question or take it as a mock.',
  path: '/papers/',
  keywords: ['CAT previous year question papers', 'CAT question paper with answers', 'CAT previous year papers with solutions', 'CAT answer key'],
});

export default function PapersIndex() {
  const official = PAPERS.filter(p => !p.note);
  const years = [...new Set(official.map(p => p.year))];
  return (
    <main className="page">
      <p className="crumbs"><Link href="/">Home</Link> › Papers</p>
      <h1>CAT Previous Year Question Papers with Answers</h1>
      <p className="sub">Every question from the actual CAT papers, with the official answer key. Take any paper as a timed mock (full or one section), or answer its questions one by one and check them against the key.</p>
      {years.map(y => (
        <section className="card" key={y}>
          <h2>CAT {y} question papers</h2>
          <p className="note">Held on {YEAR_INFO[y].date}, conducted by {YEAR_INFO[y].iim}. {YEAR_INFO[y].format}.</p>
          <table className="mtbl">
            <tbody>
              {official.filter(p => p.year === y).map(p => (
                <tr key={p.id}>
                  <td><Link href={`/papers/${p.id}/`} style={{ color: 'inherit', textDecoration: 'none' }}><b>{shortTitle(p)} question paper with answers</b></Link><small>{p.total} questions · {p.mins} min per section</small></td>
                  <td style={{ textAlign: 'right' }}>
                    <span className="row" style={{ justifyContent: 'flex-end' }}>
                      <Link className="btn dark" href={`/test/${p.id}/`}>Take mock</Link>
                      <Link className="btn" href={`/papers/${p.id}/`}>Questions &amp; answers</Link>
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      ))}
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbs([['Home', '/'], ['Question papers', '/papers/']], abs))} />
    </main>
  );
}
