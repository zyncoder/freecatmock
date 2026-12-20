import { MODELS } from '@/lib/percentile';

export default function PercentileTable({ year }: { year: number }) {
  const m = MODELS[year];
  return (
    <>
      <table className="tbl">
        <tbody>
          <tr><th>Percentile</th><th>Marks (out of {m.max})</th><th>Basis</th></tr>
          {[...m.anchors].reverse().map(a => (
            <tr key={a.pct}><td>{a.pct}</td><td>{a.marks}</td><td>{a.rough ? 'Extrapolated' : 'Published estimates'}</td></tr>
          ))}
        </tbody>
      </table>
      {m.sec99 && <p className="note" style={{ marginTop: 10 }}>Sectional marks for about the 99th percentile in CAT {year}: VARC {m.sec99.VARC}, DILR {m.sec99.DILR}, QA {m.sec99.QA}.</p>}
    </>
  );
}
