import Link from 'next/link';
import Nav from '@/components/Nav';
import Calculator from '@/components/Calculator';
import Faq from '@/components/Faq';
import PercentileTable from '@/components/PercentileTable';
import Sources from '@/components/Sources';
import { MODELS } from '@/lib/percentile';
import { breadcrumbs, jsonLd, pageMeta } from '@/lib/seo';
import { abs } from '@/lib/site';

export const metadata = pageMeta({
  title: 'CAT Percentile Calculator: Score vs Percentile',
  description: 'Free CAT percentile calculator: enter your raw score to estimate your percentile, and see the marks needed for 90, 95 and 99 percentile in past CATs.',
  path: '/percentile/',
  keywords: ['CAT percentile calculator', 'CAT score vs percentile', 'CAT percentile predictor', 'CAT marks vs percentile', 'marks needed for 99 percentile in CAT'],
});

const FAQ: [string, string][] = [
  ['How many marks are needed for 99 percentile in CAT?', 'It depends on the year\'s difficulty. Published estimates put the 99th percentile at about 173 out of 300 in CAT 2017, about 158 out of 300 in CAT 2019, and about 101 out of 228 in CAT 2020.'],
  ['How is the CAT percentile calculated?', 'IIMs normalise raw scores across slots into scaled scores, rank all candidates by scaled score, and convert rank to percentile. The marks-to-percentile table is not published, so calculators like this one use score-vs-percentile data reported after each result.'],
  ['How accurate is this CAT percentile calculator?', 'It is an estimate. Between the 90th and 99th percentile it interpolates published data points; below the 90th percentile it is a rough extrapolation, and it is labelled as such.'],
  ['What is a good CAT score?', 'For the older IIMs, candidates typically target the 95th–99th percentile. Use the year tables below to see the raw marks that corresponded to those percentiles.'],
];

export default function PercentilePage() {
  return (
    <main className="page">
      <Nav on="percentile" />
      <h1>CAT Percentile Calculator</h1>
      <p className="sub">Convert a raw CAT score into an estimated percentile using previous years&apos; score vs percentile data. Every mock test on this site also shows this estimate on its result page.</p>
      <Calculator />
      <section className="card">
        <h2>CAT score vs percentile by year</h2>
        {Object.values(MODELS).map(m => (
          <div key={m.year} style={{ marginBottom: 18 }}>
            <h3 style={{ margin: '0 0 6px', fontSize: 16 }}><Link href={`/percentile/${m.year}/`}>CAT {m.year} score vs percentile</Link></h3>
            <PercentileTable year={m.year} />
          </div>
        ))}
        <Sources />
      </section>
      <Faq items={FAQ} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbs([['Home', '/'], ['CAT percentile calculator', '/percentile/']], abs))} />
    </main>
  );
}
