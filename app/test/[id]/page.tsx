import Link from 'next/link';
import { notFound } from 'next/navigation';
import TestApp from '@/components/TestApp';
import { PAPERS, YEAR_INFO, paperMeta } from '@/lib/papers';
import { breadcrumbs, canonicalPaperId, jsonLd, pageMeta, shortTitle } from '@/lib/seo';
import { readPaper } from '@/lib/server-papers';
import { abs } from '@/lib/site';

export const dynamicParams = false;
export function generateStaticParams() {
  return PAPERS.map(p => ({ id: p.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const m = paperMeta(id);
  if (!m) return {};
  const t = shortTitle(m);
  return pageMeta({
    title: `${t} Mock Test: Actual Paper Online`,
    description: `Attempt ${t} as a free online mock test: the actual ${m.total}-question paper, ${m.mins}-min section timers, official answer key and percentile estimate.`,
    path: `/test/${id}/`,
    canonical: `/test/${canonicalPaperId(m)}/`,
    keywords: [`${t} mock test`, `${t} online test`, `CAT ${m.year} mock test`, 'CAT previous year paper mock test', 'free CAT mock test'],
  });
}

export default async function TestPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const meta = paperMeta(id);
  if (!meta) notFound();
  const P = readPaper(id);
  const t = shortTitle(meta);
  const summary = {
    h1: `${t} Mock Test`,
    source: P.source,
    sections: P.sections.map((s, i) => ({ name: s.name, mins: s.mins, count: P.questions.filter(q => q.sec === i).length })),
  };
  const y = YEAR_INFO[meta.year];
  return (
    <TestApp meta={meta} summary={summary}>
      <section className="card" style={{ marginTop: 20 }}>
        <h2>About the {t} paper</h2>
        <p>
          {t} was held on {y.date} and conducted by {y.iim}: {y.format}. This mock test uses the actual questions and the official answer key,
          so your score is directly comparable with real CAT {meta.year} scores.
        </p>
        <p>
          Prefer to read first? See the <Link href={`/papers/${id}/`}>{t} question paper with answers</Link>, or check the{' '}
          <Link href={`/percentile/${meta.year}/`}>CAT {meta.year} score vs percentile</Link> table.
        </p>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbs([['Home', '/'], [`${t} mock test`, `/test/${id}/`]], abs))} />
    </TestApp>
  );
}
