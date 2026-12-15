import Nav from '@/components/Nav';
import Calculator from '@/components/Calculator';
import { MODELS, SOURCES } from '@/lib/percentile';

export const metadata = { title: 'Percentile calculator · Free CAT mock tests' };

export default function PercentilePage() {
  return (
    <main className="page">
      <Nav on="percentile" />
      <h1>Percentile calculator</h1>
      <p className="sub">Convert a raw CAT score into an approximate percentile using past results. Every test in this app also shows this estimate on its result page.</p>
      <Calculator />
      <div className="card">
        <h2>Data used</h2>
        {Object.values(MODELS).map(m => (
          <div key={m.year} style={{ marginBottom: 16 }}>
            <b>CAT {m.year}</b> <span className="note">(out of {m.max})</span>
            <table className="tbl">
              <tbody>
                <tr><th>Percentile</th><th>Marks</th><th>Basis</th></tr>
                {[...m.anchors].reverse().map(a => (
                  <tr key={a.pct}><td>{a.pct}</td><td>{a.marks}</td><td>{a.rough ? 'Extrapolated' : 'Published estimates'}</td></tr>
                ))}
              </tbody>
            </table>
            {m.sec99 && <p className="note">Sectional marks for ≈99th percentile: VARC {m.sec99.VARC}, DILR {m.sec99.DILR}, QA {m.sec99.QA}.</p>}
          </div>
        ))}
        <p className="note">IIM doesn&apos;t publish a marks-to-percentile table, and actual percentiles come from normalised scaled scores across slots. These figures are compiled from coaching-institute analyses and averaged where they disagree. Treat them as a guide only.</p>
        <ul className="note">
          {SOURCES.map(([t, u]) => <li key={u}><a href={u} target="_blank" rel="noreferrer">{t}</a></li>)}
        </ul>
      </div>
    </main>
  );
}
