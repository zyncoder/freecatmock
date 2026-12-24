'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { PAPERS, YEAR_INFO, type PaperMeta } from '@/lib/papers';
import { loadAttempt } from '@/lib/storage';
import { estimatePercentile } from '@/lib/percentile';
import type { Attempt } from '@/lib/types';
import { useProgress } from './useProgress';
import { topicStats } from '@/lib/progress';
import { IconArrow, IconBook, IconCalendar, IconChart, IconClock, IconList, IconTimer } from './Icons';

type Row = { p: PaperMeta; a: Attempt | null; answered: number; max: number; pct?: number };

const short = (p: PaperMeta) => p.note ? '2019 S1*' : p.title.replace('CAT ', '').replace(' · Slot ', ' S');
const state = (r: Row) => (r.a?.finished ? 'done' : r.a ? 'prog' : 'new');

/** Greeting line, filled in on the client so it matches the reader's clock. */
export function Greeting() {
  const [g, setG] = useState('');
  useEffect(() => {
    const h = new Date().getHours();
    setG(h < 5 ? 'Studying late' : h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening');
  }, []);
  return <p className="eyebrow">{g ? `${g}. Here is your CAT prep at a glance.` : ''}</p>;
}

function useRows(): Row[] {
  const empty = PAPERS.map(p => ({ p, a: null, answered: 0, max: p.total * 3 }));
  const [rows, setRows] = useState<Row[]>(empty);
  useEffect(() => {
    setRows(PAPERS.map(p => {
      const a = loadAttempt(p.id);
      const answered = a ? Object.values(a.resp || {}).filter(v => v !== '' && v !== undefined).length : 0;
      const max = p.total * 3;
      const pct = a?.finished && a.score !== undefined ? estimatePercentile(p.year, a.score).pct : undefined;
      return { p, a, answered, max, pct };
    }));
  }, []);
  return rows;
}

export default function Dashboard({ middle }: { middle?: React.ReactNode }) {
  const rows = useRows();
  const prog_ = useProgress();
  const allAnswered = prog_ ? Object.values(topicStats(prog_)).reduce((n, x) => n + x.n, 0) : 0;
  const done = rows.filter(r => state(r) === 'done');
  const prog = rows.filter(r => state(r) === 'prog');
  const answered = rows.reduce((s, r) => s + r.answered, 0);
  const totalQ = rows.reduce((s, r) => s + r.p.total, 0);
  const best = done.reduce<Row | null>((b, r) => (r.pct !== undefined && (!b || r.pct > (b.pct ?? -1)) ? r : b), null);
  const next = prog[0] || rows.find(r => state(r) === 'new' && !r.p.note);

  return (
    <>
      {(allAnswered > 0 || answered > 0) && <div className="grid g-stats" style={{ marginBottom: 12 }}>
        <Stat icon={<IconTimer />} bg="var(--lav)" v={`${done.length}`} l={`of ${PAPERS.length} mocks finished`} />
        <Stat icon={<IconList />} bg="var(--sky)" v={allAnswered.toLocaleString('en-IN')} l="questions answered" />
        <Stat icon={<IconChart />} bg="var(--mint)" v={best ? `${best.a!.score}` : '—'} l={best ? `best score · ${short(best.p)}` : 'best score'} />
        <Stat icon={<IconBook />} bg="var(--peach)" v={best ? estimatePercentile(best.p.year, best.a!.score!).label : '—'} l="best percentile (est.)" />
      </div>}

      <div className="grid g-main" style={{ marginBottom: 12 }}>
        <section className="card fillcol">
          <div className="chead">
            <div><h2>Performance</h2><p>Your latest score on each paper, as a share of the maximum.</p></div>
            <Link className="round" href="/percentile/" aria-label="Percentile calculator"><IconArrow /></Link>
          </div>
          <div className="legend2"><span><i style={{ background: 'var(--g1)' }} />Finished</span><span><i style={{ background: 'var(--g2)' }} />In progress (answered)</span><span><i style={{ background: 'var(--bar)' }} />Not started</span></div>
          <div className="bars" role="img" aria-label="Scores by paper">
            <div className="yaxis" aria-hidden="true">{[25, 50, 75].map(y => <i key={y} style={{ bottom: `${y}%` }} />)}</div>
            {rows.map(r => {
              const s = state(r);
              const h = s === 'done' ? Math.max(4, ((r.a!.score ?? 0) / r.max) * 100) : s === 'prog' ? Math.max(4, (r.answered / r.p.total) * 100) : 6;
              return (
                <div className="col" key={r.p.id} tabIndex={0}>
                  <div className="tip">
                    <div>{r.p.title}</div>
                    {s === 'done' && <><b>{r.a!.score}</b> / {r.max}{r.pct !== undefined && <> · ≈{r.pct} %ile</>}</>}
                    {s === 'prog' && <><b>{r.answered}</b> / {r.p.total} answered</>}
                    {s === 'new' && <>Not started</>}
                  </div>
                  <div className={`b ${s === 'done' ? 'on' : s === 'prog' ? 'prog' : ''}`} style={{ height: `${h}%` }} />
                </div>
              );
            })}
          </div>
          <div className="blabels">{rows.map(r => <span key={r.p.id}>{short(r.p)}</span>)}</div>
          {done.length === 0 && <p className="note" style={{ margin: '12px 0 0' }}>Finish a mock and your score shows up here, with an estimated percentile on that year&apos;s scale.</p>}
        </section>

        <section className="card">
          <div className="chead"><div><h2>Progress</h2><p>Across all {PAPERS.length} papers.</p></div></div>
          <Donut done={done.length} prog={prog.length} total={rows.length} />
          <div className="dlegend">
            <div><span><i style={{ background: 'var(--g1)' }} />Finished</span><b>{done.length}</b></div>
            <div><span><i style={{ background: 'var(--g2)' }} />In progress</span><b>{prog.length}</b></div>
            <div><span><i style={{ background: 'var(--bar)' }} />Not started</span><b>{rows.length - done.length - prog.length}</b></div>
          </div>
          <div style={{ marginTop: 12 }}>
            <div className="mtext"><span>Answered in full mocks</span><span>{answered} / {totalQ}</span></div>
            <div className="meter green" style={{ marginTop: 6, background: 'var(--bar)' }}><i style={{ width: `${(answered / totalQ) * 100}%` }} /></div>
          </div>
          {next && (
            <Link className="btn dark" style={{ marginTop: 12, width: '100%', justifyContent: 'center' }} href={`/test/${next.p.id}/`}>
              {state(next) === 'prog' ? `Resume ${next.p.title}` : `Start ${next.p.title}`}
            </Link>
          )}
        </section>
      </div>

      {middle}

      <section className="card" id="papers" style={{ marginBottom: 12 }}>
        <div className="chead"><div><h2>Choose a paper</h2><p>Actual CAT papers with official answer keys. Your progress is saved in this browser.</p></div></div>
        <div className="tiles">
          {rows.map(r => {
            const s = state(r);
            return (
              <article className="tile" key={r.p.id}>
                <span className={`pill ${s}`}>{s === 'done' ? `Last score ${r.a!.score} / ${r.max}` : s === 'prog' ? `In progress · ${r.a!.mode}` : `${r.p.total} questions`}</span>
                <h3>{r.p.title}</h3>
                <div className="meta">
                  <span><IconCalendar size={15} />{YEAR_INFO[r.p.year].date}</span>
                  <span><IconClock size={15} />{r.p.mins} min / section</span>
                </div>
                {r.p.note && <div className="note" style={{ color: 'var(--ink-2)' }}>{r.p.note}</div>}
                <div>
                  <div className="mtext"><span>Answered</span><span>{r.answered} / {r.p.total}</span></div>
                  <div className={`meter ${s === 'done' ? 'green' : 'yellow'}`} style={{ marginTop: 5 }}><i style={{ width: `${(r.answered / r.p.total) * 100}%` }} /></div>
                </div>
                <div className="acts">
                  <Link className="btn dark" href={`/test/${r.p.id}/`}>{s === 'prog' ? 'Resume' : s === 'done' ? 'Retake' : 'Take mock'}</Link>
                  <Link className="btn" href={`/papers/${r.p.id}/`}>Answers</Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
}

function Stat({ icon, bg, v, l }: { icon: React.ReactNode; bg: string; v: string; l: string }) {
  return (
    <div className="card stat">
      <div className="ic" style={{ background: bg }}>{icon}</div>
      <div><div className="v">{v}</div><div className="l">{l}</div></div>
    </div>
  );
}

function Donut({ done, prog, total }: { done: number; prog: number; total: number }) {
  const R = 80, C = 2 * Math.PI * R, gap = total > 1 ? 6 : 0;
  const parts = [
    { n: done, c: 'var(--g1)' },
    { n: prog, c: 'var(--g2)' },
    { n: total - done - prog, c: 'var(--bar)' },
  ].filter(x => x.n > 0);
  let off = 0;
  return (
    <div className="donut">
      <svg width="200" height="200" viewBox="0 0 200 200" aria-hidden="true">
        {parts.map((x, i) => {
          const len = (x.n / total) * C;
          const el = <circle key={i} cx="100" cy="100" r={R} fill="none" stroke={x.c} strokeWidth="16" strokeLinecap="round"
            strokeDasharray={`${Math.max(0.1, len - (parts.length > 1 ? gap : 0))} ${C}`} strokeDashoffset={-off} />;
          off += len;
          return el;
        })}
      </svg>
      <div className="c"><b>{done}</b><span>of {total} finished</span></div>
    </div>
  );
}
