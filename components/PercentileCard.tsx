import Link from 'next/link';
import { estimatePercentile, MODELS } from '@/lib/percentile';

export default function PercentileCard({ year, score, sections }: { year: number; score: number; sections?: { short: string; score: number }[] }) {
  const m = MODELS[year];
  const e = estimatePercentile(year, score);
  return (
    <div className="card">
      <h2>Estimated percentile (CAT {year} scale)</h2>
      <div className="score">
        <div>
          <div className="pct">{e.label}</div>
          <div className="note">percentile, for {score} / {m.max}</div>
        </div>
      </div>
      <div className="pbar"><i style={{ width: `${Math.max(0, Math.min(100, e.pct))}%` }} /></div>
      {sections && m.sec99 && (
        <table className="tbl" style={{ marginTop: 14 }}>
          <tbody>
            <tr><th>Section</th><th>Your score</th><th>≈ needed for 99th</th></tr>
            {sections.map(s => (
              <tr key={s.short}><td>{s.short}</td><td>{s.score}</td><td>{m.sec99![s.short as 'VARC' | 'DILR' | 'QA'] ?? '—'}</td></tr>
            ))}
          </tbody>
        </table>
      )}
      <p className="note" style={{ marginTop: 12 }}>
        {e.rough ? 'Rough estimate: published data only goes down to about the 90th percentile, so values outside that range are extrapolated. ' : 'Approximate: '}
        IIM doesn&apos;t publish a marks-to-percentile table and uses normalised scores across slots. This is based on coaching-institute analyses of the {year} results. <Link href="/percentile/">Sources and table</Link>.
      </p>
    </div>
  );
}
