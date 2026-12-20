import Link from 'next/link';
import { notFound } from 'next/navigation';
import Nav from '@/components/Nav';
import Calculator from '@/components/Calculator';
import Faq from '@/components/Faq';
import PercentileTable from '@/components/PercentileTable';
import Sources from '@/components/Sources';
import { MODELS } from '@/lib/percentile';
import { PAPERS, YEAR_INFO } from '@/lib/papers';
import { breadcrumbs, jsonLd, pageMeta, shortTitle } from '@/lib/seo';
import { abs } from '@/lib/site';

export const dynamicParams = false;
export function generateStaticParams() {
  return Object.keys(MODELS).map(year => ({ year }));
}

const at = (y: number, pct: number) => MODELS[y].anchors.find(a => a.pct === pct)?.marks;

export async function generateMetadata({ params }: { params: Promise<{ year: string }> }) {
  const y = Number((await params).year);
  const m = MODELS[y];
  if (!m) return {};
  return pageMeta({
    title: `CAT ${y} Score vs Percentile Table`,
    description: `CAT ${y} score vs percentile: about ${at(y, 99)} marks for 99 percentile, ${at(y, 95)} for 95 and ${at(y, 90)} for 90 (out of ${m.max}). Free percentile calculator.`,
    path: `/percentile/${y}/`,
    keywords: [`CAT ${y} score vs percentile`, `CAT ${y} marks vs percentile`, `CAT ${y} percentile calculator`, `CAT ${y} 99 percentile score`],
  });
}

export default async function YearPercentile({ params }: { params: Promise<{ year: string }> }) {
  const y = Number((await params).year);
  const m = MODELS[y];
  if (!m) notFound();
  const info = YEAR_INFO[y];
  const papers = PAPERS.filter(p => p.year === y && !p.note);
  const faq: [string, string][] = [
    [`How many marks were needed for 99 percentile in CAT ${y}?`, `About ${at(y, 99)} out of ${m.max}, based on published score vs percentile data for CAT ${y}.${m.sec99 ? ` Sectionally, roughly VARC ${m.sec99.VARC}, DILR ${m.sec99.DILR} and QA ${m.sec99.QA}.` : ''}`],
    [`What score gave 95 percentile in CAT ${y}?`, `About ${at(y, 95)} out of ${m.max}. The 90th percentile was about ${at(y, 90)}.`],
    [`What was the CAT ${y} exam pattern?`, `CAT ${y} was held on ${info.date} and conducted by ${info.iim}: ${info.format}, with +3 for a correct answer and −1 for a wrong multiple-choice answer.`],
  ];
  return (
    <main className="page">
      <Nav on="percentile" />
      <p className="crumbs"><Link href="/">Home</Link> › <Link href="/percentile/">Percentile calculator</Link> › CAT {y}</p>
      <h1>CAT {y} Score vs Percentile</h1>
      <p className="sub">Raw marks that corresponded to each percentile in CAT {y} (out of {m.max}), and a calculator for your own score. CAT {y} was held on {info.date}: {info.format}.</p>
      <Calculator initialYear={y} fixedYear />
      <section className="card">
        <h2>CAT {y} marks vs percentile table</h2>
        <PercentileTable year={y} />
        <Sources />
      </section>
      <section className="card">
        <h2>Practise with the actual CAT {y} papers</h2>
        <ul>
          {papers.map(p => (
            <li key={p.id}><Link href={`/test/${p.id}/`}>{shortTitle(p)} mock test</Link> · <Link href={`/papers/${p.id}/`}>question paper with answers</Link></li>
          ))}
        </ul>
        <p className="note">Other years: {Object.keys(MODELS).filter(k => +k !== y).map((k, i) => <span key={k}>{i ? ', ' : ''}<Link href={`/percentile/${k}/`}>CAT {k} score vs percentile</Link></span>)}.</p>
      </section>
      <Faq items={faq} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbs([['Home', '/'], ['CAT percentile calculator', '/percentile/'], [`CAT ${y}`, `/percentile/${y}/`]], abs))} />
    </main>
  );
}
