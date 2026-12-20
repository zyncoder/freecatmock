import type { PracticeSet } from '@/lib/qa';

export default function PracticeSets({ sets }: { sets: PracticeSet[] }) {
  return (
    <>
      {sets.map(s => (
        <section key={s.name} className="pset">
          <h3>{s.name} <span className="note">{s.note ? `· ${s.note}` : ''}</span></h3>
          <ol className="pq-list">
            {s.qs.map(q => (
              <li key={q.n} value={q.n} id={`practice-${q.n}`}>
                <span dangerouslySetInnerHTML={{ __html: q.q }} />
                <details>
                  <summary>Show solution</summary>
                  <div dangerouslySetInnerHTML={{ __html: q.a }} />
                </details>
              </li>
            ))}
          </ol>
        </section>
      ))}
    </>
  );
}
