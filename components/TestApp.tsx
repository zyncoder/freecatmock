'use client';
import Link from 'next/link';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { Attempt, Paper, Question } from '@/lib/types';
import { BASE, type PaperMeta } from '@/lib/papers';
import { loadAttempt, saveAttempt } from '@/lib/storage';
import { grade, points, type Grade } from '@/lib/scoring';
import PercentileCard from './PercentileCard';
import ShareResult from './ShareResult';
import AdSlot from './AdSlot';
import { IconBack, IconNext } from './Icons';
import PaperTabs from './PaperTabs';
import { qid, topicById, topicOf, TOPIC_LIST, type TopicId } from '@/lib/topics';
import { loadProgress, recordAnswers, visit as visitPage } from '@/lib/progress';
import { estimatePercentile, marksFor } from '@/lib/percentile';

const SEC_KEYS = ['varc', 'dilr', 'qa'];
const storeKey = (id: string, a: { only?: number }) => (a.only !== undefined ? `${id}:s${a.only}` : id);

type View = 'start' | 'exam' | 'results';
type Modal = { title: string; body: string; ok?: () => void; alertOnly?: boolean; okLabel?: string; cancelLabel?: string } | null;

// passages and stems are stored as light HTML, with blank lines between paragraphs
const para = (h: string | undefined) =>
  (h || '').split('\n\n').filter(Boolean).map(p => (p.startsWith('<img') ? p : `<p>${p}</p>`)).join('');
const Html = ({ html, className, onClick }: { html: string; className?: string; onClick?: (e: React.MouseEvent) => void }) => (
  <div className={className} onClick={onClick} dangerouslySetInnerHTML={{ __html: html }} />
);
const hasResp = (S: Attempt, n: number) => S.resp[n] !== undefined && S.resp[n] !== '';

export type PaperSummary = { h1: string; source?: string; sections: { name: string; mins: number; count: number }[] };

export default function TestApp({ meta, summary, children }: { meta: PaperMeta; summary: PaperSummary; children?: React.ReactNode }) {
  const [P, setP] = useState<Paper | null>(null);
  const [err, setErr] = useState(false);
  const [S, setS] = useState<Attempt | null>(null);
  const [saved, setSaved] = useState<Attempt | null>(null);
  const [view, setView] = useState<View>('start');
  const [mode, setMode] = useState<'exam' | 'practice' | 'section'>('exam');
  const [pick, setPick] = useState(0);
  const [noResult, setNoResult] = useState(false);
  const [savedSec, setSavedSec] = useState<(Attempt | null)[]>([]);
  const [modal, setModal] = useState<Modal>(null);
  const [zoom, setZoom] = useState<{ src: string; w: number } | null>(null);
  const [sideOpen, setSideOpen] = useState(false);
  const [pCollapsed, setPCollapsed] = useState(false);
  const [rfilter, setRfilter] = useState<'all' | Grade>('all');
  const passageRef = useRef<HTMLDivElement>(null);
  const qpaneRef = useRef<HTMLDivElement>(null);
  const sRef = useRef<Attempt | null>(null);
  sRef.current = S;

  // ---------- load paper
  useEffect(() => {
    let live = true;
    fetch(`${BASE}/papers/${meta.id}.json`)
      .then(r => r.json())
      .then((p: Paper) => {
        const fix = (h: string) => h.replace(/src="img\//g, `src="${BASE}/img/`);
        p.questions.forEach(q => { q.stem = fix(q.stem); q.opts = q.opts.map(fix); });
        for (const g in p.groups) p.groups[g] = fix(p.groups[g]);
        if (!live) return;
        setP(p);
        const full = loadAttempt(meta.id);
        setSaved(full);
        setSavedSec(p.sections.map((_, i) => loadAttempt(`${meta.id}:s${i}`)));
        // deep links: ?section=varc opens a single-section mock, ?view=result the last result
        const qs = new URLSearchParams(window.location.search);
        const sec = SEC_KEYS.indexOf((qs.get('section') || '').toLowerCase());
        if (sec >= 0 && sec < p.sections.length) { setMode('section'); setPick(sec); }
        if (qs.get('view') === 'result') { if (full?.finished) { setS(full); setView('results'); } else setNoResult(true); }
      })
      .catch(() => live && setErr(true));
    return () => { live = false; };
  }, [meta.id]);

  const QS = P?.questions ?? [];
  const secQs = useCallback((s: number) => QS.filter(q => q.sec === s), [QS]);

  // persist every change
  useEffect(() => { if (S) saveAttempt(storeKey(meta.id, S), S); }, [S, meta.id]);
  useEffect(() => { visitPage(`/test/${meta.id}/`, summary.h1); }, [meta.id, summary.h1]);
  // the exam screen takes the whole window: hide the site sidebar while it is open
  useEffect(() => {
    document.body.classList.toggle('exam-on', view === 'exam');
    return () => document.body.classList.remove('exam-on');
  }, [view]);

  // ---------- state transitions (pure)
  const visit = (a: Attempt, i: number): Attempt =>
    a.status[QS[i].n] ? a : { ...a, status: { ...a.status, [QS[i].n]: 'na' } };

  const prepare = (a: Attempt): Attempt | 'finished' => {
    let x = { ...a };
    if (x.mode === 'exam') {
      const sec = x.done.indexOf(false);
      if (sec < 0) return 'finished';
      x.sec = sec;
      if (QS[x.cur].sec !== sec) x.cur = secQs(sec)[0].n - 1;
    }
    return visit(x, x.cur);
  };

  // a single-section attempt is an exam-mode attempt with the other sections already closed
  const fresh = (m: 'exam' | 'practice' | 'section', only?: number): Attempt => ({
    mode: m === 'practice' ? 'practice' : 'exam', cur: 0, sec: 0, resp: {}, status: {},
    left: P!.sections.map(x => x.mins * 60), done: P!.sections.map((_, i) => m === 'section' && i !== only),
    started: Date.now(), finished: false,
    ...(m === 'section' ? { only } : {}),
  });

  const finish = useCallback((a: Attempt) => {
    setS({ ...a, finished: true, ended: Date.now() });
    setView('results');
    setRfilter('all');
    window.scrollTo(0, 0);
  }, []);

  const startExam = (a: Attempt) => {
    const x = prepare(a);
    if (x === 'finished') return finish(a);
    setS(x); setView('exam'); setSideOpen(false);
  };

  const go = (i: number) => {
    if (!S) return;
    if (S.mode === 'exam' && QS[i].sec !== S.sec) return;
    setS(visit({ ...S, cur: i, sec: QS[i].sec }, i));
  };

  const step = (a: Attempt, d: number) => {
    const q = QS[a.cur];
    const list = a.mode === 'exam' ? secQs(q.sec) : QS;
    const j = list.indexOf(q) + d;
    if (j < 0 || j >= list.length) return a;
    const i = list[j].n - 1;
    return visit({ ...a, cur: i, sec: QS[i].sec }, i);
  };

  const endSection = useCallback((a: Attempt, timeUp: boolean) => {
    if (a.mode !== 'exam') return finish(a);
    const done = a.done.map((d, i) => (i === a.sec ? true : d));
    const nxt = done.indexOf(false);
    if (nxt < 0) return finish({ ...a, done });
    const cur = QS.find(q => q.sec === nxt)!.n - 1;
    const x: Attempt = { ...a, done, sec: nxt, cur, status: a.status[QS[cur].n] ? a.status : { ...a.status, [QS[cur].n]: 'na' } };
    setS(x);
    if (timeUp) setModal({ title: 'Time up', body: `Moving on to ${P!.sections[nxt].name}.`, alertOnly: true, okLabel: 'Continue' });
  }, [QS, P, finish]);

  // ---------- timer
  const ticking = view === 'exam' && S?.mode === 'exam';
  useEffect(() => {
    if (!ticking) return;
    const t = setInterval(() => {
      setS(a => (a ? { ...a, left: a.left.map((v, i) => (i === a.sec ? Math.max(0, v - 1) : v)) } : a));
    }, 1000);
    return () => clearInterval(t);
  }, [ticking]);
  useEffect(() => {
    if (ticking && S && S.left[S.sec] <= 0) endSection(S, true);
  }, [ticking, S, endSection]);

  // scroll resets
  const q: Question | undefined = S ? QS[S.cur] : undefined;
  useEffect(() => { if (passageRef.current) passageRef.current.scrollTop = 0; }, [q?.g]);
  useEffect(() => { if (qpaneRef.current) qpaneRef.current.scrollTop = 0; }, [S?.cur]);

  // results: remember the score for the paper list
  const results = useMemo(() => {
    if (!P || !S || view !== 'results') return null;
    let tot = 0, ok = 0, att = 0;
    const scope = S.only !== undefined ? [S.only] : P.sections.map((_, i) => i);
    const rows = scope.map(s => {
      const sec = P.sections[s];
      let sc = 0, c = 0, w = 0, sk = 0;
      secQs(s).forEach(x => { const g = grade(x, S); sc += points(x, g); if (g === 'ok') c++; else if (g === 'bad') w++; else sk++; });
      tot += sc; ok += c; att += c + w;
      return { name: sec.name, short: sec.short, c, w, sk, sc };
    });
    const qs = QS.filter(x => scope.includes(x.sec));
    // per-topic breakdown for this attempt
    const byTopic: Record<string, { ok: number; bad: number; skip: number }> = {};
    qs.forEach(x => { const t = topicOf(meta.id, x), g = grade(x, S); (byTopic[t] ??= { ok: 0, bad: 0, skip: 0 })[g]++; });
    const topics = TOPIC_LIST.filter(t => byTopic[t.id]).map(t => {
      const b = byTopic[t.id], n = b.ok + b.bad;
      return { t, ...b, acc: n ? b.ok / n : null };
    });
    return { rows, tot, ok, att, qs, topics, max: qs.length * 3 };
  }, [P, S, view, secQs, QS, meta.id]);
  useEffect(() => {
    if (!results || !S) return;
    if (S.score !== results.tot || !S.logged) {
      if (!S.logged) recordAnswers(results.qs.map(x => ({ id: qid(meta.id, x.n), g: grade(x, S), t: topicOf(meta.id, x) })), 'mock');
      setS({ ...S, score: results.tot, logged: true });
    }
  }, [results, S, meta.id]);

  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') setZoom(null); };
    document.addEventListener('keydown', k);
    return () => document.removeEventListener('keydown', k);
  }, []);

  const onImgClick = (e: React.MouseEvent) => {
    const t = e.target as HTMLElement;
    if (t.tagName !== 'IMG') return;
    const im = t as HTMLImageElement;
    // the site may be rendered at a CSS zoom below 1 on large screens; size the overlay image in the page's own units
    const z = parseFloat(getComputedStyle(document.documentElement).zoom) || 1;
    setZoom({ src: im.src, w: Math.min(window.innerWidth / z - 32, Math.max(im.naturalWidth * 1.6, im.clientWidth * 1.8)) });
  };

  // ---------- render
  if (err) return <main className="page"><p>Could not load this paper. <Link href="/">All papers</Link></p></main>;
  const overlays = (
    <>
      {zoom && (
        <div className="zoom" onClick={() => setZoom(null)}>
          <button className="x">Close</button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={zoom.src} alt="" style={{ width: zoom.w }} />
        </div>
      )}
      {modal && (
        <div className="modal">
          <div className="card">
            <h2>{modal.title}</h2>
            <p style={{ margin: '0 0 16px' }}>{modal.body}</p>
            <div className="row" style={{ justifyContent: 'flex-end' }}>
              {!modal.alertOnly && <button className="btn" onClick={() => setModal(null)}>{modal.cancelLabel || 'Cancel'}</button>}
              <button className="btn primary" onClick={() => { const ok = modal.ok; setModal(null); ok?.(); }}>{modal.okLabel || 'OK'}</button>
            </div>
          </div>
        </div>
      )}
    </>
  );

  if (view === 'start' || !S) {
    const isSec = mode === 'section';
    const cur = isSec ? savedSec[pick] ?? null : saved;
    const n = cur ? Object.keys(cur.resp).length : 0;
    return (
      <main className="page">
        <p className="crumbs"><Link href="/">Dashboard</Link> › <Link href="/papers/">Papers</Link> › {summary.h1.replace(/ Mock Test$/, '')}</p>
        <h1>{summary.h1}</h1>
        <p className="sub">{summary.source}</p>
        <PaperTabs id={meta.id} on="mock" />
        {noResult && <p className="card" style={{ padding: '14px 18px' }}>You haven&apos;t finished a full attempt of this paper yet. Take it below and your result will appear here.</p>}
        <div className="card">
          <table className="tbl">
            <tbody>
              <tr><th>Section</th><th>Questions</th><th>Time (exam mode)</th></tr>
              {summary.sections.map((x, i) => <tr key={i}><td>{x.name}</td><td>{x.count}</td><td>{x.mins} min</td></tr>)}
            </tbody>
          </table>
        </div>
        <div className="card">
          <h2>Mode</h2>
          <div className="modes modes3">
            <button className="mode" aria-pressed={mode === 'exam'} onClick={() => setMode('exam')}>
              <b>Full exam</b><span>{summary.sections[0].mins} minutes per section, in order. You can&apos;t go back to a finished section, same as the real CAT.</span>
            </button>
            <button className="mode" aria-pressed={isSec} onClick={() => setMode('section')}>
              <b>One section</b><span>Just VARC, DILR or QA, timed like the real section. Good for testing a topic you&apos;ve just studied.</span>
            </button>
            <button className="mode" aria-pressed={mode === 'practice'} onClick={() => setMode('practice')}>
              <b>Practice</b><span>No timer. Move freely between sections. Submit whenever you&apos;re done.</span>
            </button>
          </div>
          {isSec && (
            <div className="filters" style={{ marginTop: 14, marginBottom: 0 }} role="group" aria-label="Section">
              {summary.sections.map((x, i) => (
                <button key={i} className={`chip ${pick === i ? 'on' : ''}`} onClick={() => setPick(i)}>{x.name} · {x.count} Qs · {x.mins} min</button>
              ))}
            </div>
          )}
        </div>
        <div className="row startrow">
          <button className="btn primary big" disabled={!P} onClick={() => startExam(fresh(mode, pick))}>
            {!P ? 'Loading paper…' : isSec ? `Start ${P.sections[pick].short} section · ${summary.sections[pick].mins} min` : mode === 'exam' ? `Start full exam · ${summary.sections.reduce((t, x) => t + x.mins, 0)} min` : 'Start practice'}
          </button>
          {cur && !cur.finished && <button className="btn" onClick={() => startExam(cur)}>Resume saved attempt</button>}
          {cur?.finished && <button className="btn" onClick={() => { setS(cur); setView('results'); }}>View last result</button>}
        </div>
        {cur && !cur.finished && <p className="resume">You have an unfinished {isSec ? 'section' : cur.mode} attempt ({n} answered). Starting again will discard it.</p>}
        <div className="card">
          <h2>Marking</h2>
          <ul>
            <li>Correct answer: <b>+3</b></li>
            <li>Wrong multiple-choice answer: <b>−1</b></li>
            <li>Wrong type-in answer (no options): <b>0</b>, no negative marking</li>
            <li>Unanswered: 0</li>
          </ul>
        </div>
{children}
        {overlays}
      </main>
    );
  }

  if (!P) return <main className="page"><p className="loading">Loading paper…</p></main>;

  if (view === 'results' && results) {
    const mins = S.ended ? Math.round((S.ended - S.started) / 60000) : null;
    const fmt = (x: Question, r: number | string | undefined) => (r === undefined || r === '' ? '—' : x.type === 'mcq' ? `Option ${(r as number) + 1}` : r);
    const list = results.qs.filter(x => rfilter === 'all' || grade(x, S) === rfilter);
    const secOnly = S.only !== undefined;
    const goal = loadProgress().goal;
    const goalMarks = goal ? marksFor(meta.year, goal) : null;
    const target = goalMarks === null ? null : secOnly ? Math.round(goalMarks * (results.qs.length / QS.length)) : goalMarks;
    const weak = [...results.topics].sort((a, b) => (a.acc ?? 2) - (b.acc ?? 2));
    return (
      <main className="page">
        <p className="crumbs"><Link href="/">Dashboard</Link> › <Link href={`/test/${meta.id}/`}>{summary.h1.replace(/ Mock Test$/, '')}</Link> › Result</p>
        <h1>Your result{secOnly ? `: ${P.sections[S.only!].short}` : ''}</h1>
        <p className="sub">{P.title} · {secOnly ? `${P.sections[S.only!].name} only` : S.mode === 'exam' ? 'Exam mode' : 'Practice mode'} · attempted {results.att} of {results.qs.length}{mins !== null ? ` · ${mins} min` : ''}</p>
        {!secOnly && <PaperTabs id={meta.id} on="result" />}
        <div className="card">
          <div className="score">
            <div><div className="big">{results.tot}</div><div style={{ color: 'var(--muted)' }}>score out of {results.max}</div></div>
            <div><div className="big" style={{ fontSize: 32 }}>{results.att ? Math.round((100 * results.ok) / results.att) + '%' : '—'}</div><div style={{ color: 'var(--muted)' }}>accuracy</div></div>
          </div>
        </div>
        <div className="card">
          <table className="tbl">
            <tbody>
              <tr><th>Section</th><th>Correct</th><th>Wrong</th><th>Skipped</th><th>Score</th></tr>
              {results.rows.map(r => <tr key={r.name}><td>{r.name}</td><td>{r.c}</td><td>{r.w}</td><td>{r.sk}</td><td><b>{r.sc}</b></td></tr>)}
            </tbody>
          </table>
        </div>
        <div className="card">
          <h2>What to work on</h2>
          <p className="note">Your accuracy by topic in this attempt, weakest first. Each topic links to its lesson and to practice on past CAT questions.</p>
          <table className="tbl">
            <tbody>
              <tr><th>Topic</th><th>Correct</th><th>Wrong</th><th>Skipped</th><th>Accuracy</th><th aria-label="Next step" /></tr>
              {weak.map(({ t, ok, bad, skip, acc }) => (
                <tr key={t.id}>
                  <td>{t.label}<br /><span className="note">{t.sec}</span></td>
                  <td>{ok}</td><td>{bad}</td><td>{skip}</td>
                  <td><b style={{ color: acc === null ? 'var(--muted)' : acc >= 0.7 ? 'var(--ok)' : acc >= 0.5 ? 'var(--warn)' : 'var(--bad)' }}>{acc === null ? '—' : `${Math.round(acc * 100)}%`}</b></td>
                  <td><Link href={t.href}>{t.lesson}</Link></td>
                </tr>
              ))}
            </tbody>
          </table>
          {weak[0] && (weak[0].acc ?? 0) < 0.7 && (
            <p style={{ marginTop: 14 }}>
              Next step: read the <Link href={topicById(weak[0].t.id as TopicId).href}>{weak[0].t.lesson}</Link>, then test it again with a single-section mock of another paper.
            </p>
          )}
        </div>
        <ShareResult
          paper={P.title.replace(' · ', ' ')} label={secOnly ? `${P.sections[S.only!].short} only` : undefined}
          score={results.tot} max={results.max} accuracy={results.att ? results.ok / results.att : null}
          pct={secOnly ? undefined : estimatePercentile(meta.year, results.tot).label}
          rows={results.rows.map(r => ({ short: r.short, sc: r.sc }))} testPath={`/test/${meta.id}/`}
        />
        {target !== null && (
          <div className="card">
            <h2>Against your goal</h2>
            <p>Your goal is the <b>{goal}th percentile</b>, roughly <b>{target}</b> marks {secOnly ? `in ${P.sections[S.only!].short} (a proportional share)` : `out of ${results.max}`} on the CAT {meta.year} scale. You scored <b>{results.tot}</b>{results.tot >= target ? ', which meets it.' : `, ${target - results.tot} short.`}</p>
            <div className="pbar"><i style={{ width: `${Math.max(0, Math.min(100, (results.tot / Math.max(1, target)) * 100))}%` }} /></div>
          </div>
        )}
        {secOnly ? (
          <div className="card">
            <h2>Section percentile</h2>
            <p className="note">IIMs publish section percentiles, but not the marks behind them. For a rough guide, see the <Link href={`/percentile/${meta.year}/`}>CAT {meta.year} score vs percentile</Link> page, which lists the marks needed for the 99th percentile in each section.</p>
          </div>
        ) : (
          <PercentileCard year={meta.year} score={results.tot} sections={results.rows.map(r => ({ short: r.short, score: r.sc }))} />
        )}
        <AdSlot place="result" />
        <div className="card">
          <h2>Review</h2>
          <div className="filters">
            {([['all', 'All'], ['bad', 'Wrong'], ['skip', 'Skipped'], ['ok', 'Correct']] as const).map(([k, l]) => (
              <button key={k} className={`chip ${rfilter === k ? 'on' : ''}`} onClick={() => setRfilter(k)}>{l}</button>
            ))}
          </div>
          {list.length === 0 && <p style={{ color: 'var(--muted)' }}>Nothing here.</p>}
          {list.map(x => {
            const g = grade(x, S), r = S.resp[x.n];
            const tag = { ok: ['t-ok', '+3'], bad: ['t-bad', x.type === 'mcq' ? '−1' : '0'], skip: ['t-skip', 'Skipped'] }[g];
            const plain = x.stem.replace(/<[^>]+>/g, '').split('\n')[0] || '(see question)';
            const hasG = x.g !== null && x.g !== undefined;
            return (
              <details className="rv" key={x.n}>
                <summary>
                  <span className={`tag ${tag[0]}`}>{tag[1]}</span><b>Q{x.n}</b>
                  <span style={{ color: 'var(--muted)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{plain}</span>
                </summary>
                <div className="body">
                  {hasG && (
                    <details>
                      <summary style={{ color: 'var(--accent)', fontSize: 14, marginBottom: 10 }}>Show {x.sec === 0 ? 'passage' : 'set'}</summary>
                      <Html className="ctx" html={para(P.groups[String(x.g)])} onClick={onImgClick} />
                    </details>
                  )}
                  <Html className="stem" html={para(x.stem)} onClick={onImgClick} />
                  {x.type === 'mcq' ? (
                    <>
                      <div className="opts">
                        {x.opts.map((o, i) => (
                          <div key={i} className={`opt ${i === x.ans ? 'right' : ''} ${i === r && i !== x.ans ? 'wrong' : ''}`}>
                            <span className="k">{i + 1}</span><span dangerouslySetInnerHTML={{ __html: o }} />
                          </div>
                        ))}
                      </div>
                      <div className="rvline">Your answer: <b>{fmt(x, r)}</b> · Correct: <b style={{ color: 'var(--ok)' }}>Option {(x.ans as number) + 1}</b></div>
                    </>
                  ) : (
                    <div className="rvline">Your answer: <b>{fmt(x, r)}</b> · Correct answer: <b style={{ color: 'var(--ok)' }}>{x.ans}</b></div>
                  )}
                </div>
              </details>
            );
          })}
        </div>
        <div className="row">
          <button className="btn primary" onClick={() => startExam(fresh(secOnly ? 'section' : S.mode, S.only))}>Take this {secOnly ? 'section' : 'test'} again</button>
          <Link className="btn" href="/">Back to dashboard</Link>
        </div>
        {overlays}
      </main>
    );
  }

  // ---------- exam view
  const cq = q!;
  const list = secQs(cq.sec), idx = list.indexOf(cq);
  const hasG = cq.g !== null && cq.g !== undefined;
  const members = hasG ? QS.filter(x => x.g === cq.g) : [];
  const resp = S.resp[cq.n];
  const left = S.left[S.sec];
  const statusOf = (x: Question) => {
    const st = S.status[x.n], has = hasResp(S, x.n);
    if (!st) return 'nv';
    if (st === 'mk') return has ? 'am' : 'mk';
    return has ? 'an' : 'na';
  };
  const setResp = (v: number | string | undefined) => {
    const r = { ...S.resp };
    if (v === undefined || v === '') delete r[cq.n]; else r[cq.n] = v;
    setS({ ...S, resp: r });
  };
  const next = () => {
    const st = S.status[cq.n] === 'mk' ? { ...S.status, [cq.n]: 'na' as const } : S.status;
    setS(step({ ...S, status: st }, 1));
  };
  const mark = () => setS(step({ ...S, status: { ...S.status, [cq.n]: 'mk' } }, 1));
  const last = S.mode !== 'exam' || S.done.filter(d => !d).length <= 1;
  const submit = () => {
    const l = S.mode === 'exam' ? list : QS;
    const ans = l.filter(x => S.resp[x.n] !== undefined).length;
    setModal({
      title: last ? 'Submit the test?' : `Submit ${P.sections[cq.sec].short}?`,
      body: `You've answered ${ans} of ${l.length}. ${last ? 'Your score will be shown next.' : "You won't be able to come back to this section."}`,
      ok: () => sRef.current && endSection(sRef.current, false),
      okLabel: last ? 'Submit test' : `Submit ${P.sections[cq.sec].short}`,
      cancelLabel: 'Keep working',
    });
  };

  return (
    <section id="exam">
      <div className="top">
        <Link className="btn ghost" id="home" href="/" title="All papers" aria-label="Leave test: all papers"><IconBack /></Link>
        <span className="title">{P.title}</span>
        <div className="tabs">
          {P.sections.map((x, i) => (
            <button key={i} className={`tab ${i === cq.sec ? 'on' : ''}`} title={x.name}
              disabled={S.mode === 'exam' && i !== S.sec} onClick={() => go(secQs(i)[0].n - 1)}>{x.short}</button>
          ))}
        </div>
        <span className={`timer ${S.mode === 'exam' && left < 300 ? 'low' : ''}`}>
          {S.mode === 'exam' ? `${String(Math.floor(left / 60)).padStart(2, '0')}:${String(left % 60).padStart(2, '0')} left` : 'Practice'}
        </span>
        <button className="btn palbtn" onClick={() => setSideOpen(true)}>Questions</button>
      </div>
      <div className="main">
        <div className="work">
          {hasG && (
            <div className={`passage ${pCollapsed ? 'collapsed' : ''}`} ref={passageRef}>
              <div className="row" style={{ justifyContent: 'space-between' }}>
                <div className="ptitle">{cq.sec === 0 ? 'Passage' : 'Set'} · Q{members[0].n}–{members[members.length - 1].n}</div>
                <button className="btn ghost ptoggle" onClick={() => setPCollapsed(c => !c)}>{pCollapsed ? 'Show' : 'Hide'}</button>
              </div>
              <Html className="pbody" html={para(P.groups[String(cq.g)])} onClick={onImgClick} />
            </div>
          )}
          <div className="qpane" ref={qpaneRef}>
            <div className="qhead">
              <span>Question {cq.n}  ·  {idx + 1} of {list.length} in {P.sections[cq.sec].short}</span>
              <span>{cq.type === 'mcq' ? 'Multiple choice · −1 if wrong' : 'Type in answer · no negative'}</span>
            </div>
            <Html className="stem" html={para(cq.stem)} onClick={onImgClick} />
            {cq.type === 'mcq' ? (
              <div className="opts">
                {cq.opts.map((o, i) => (
                  <button key={i} className={`opt ${resp === i ? 'sel' : ''}`} onClick={() => setResp(i)}>
                    <span className="k">{i + 1}</span><span dangerouslySetInnerHTML={{ __html: o }} />
                  </button>
                ))}
              </div>
            ) : (
              <div className="tita">
                <label htmlFor="tin">Your answer</label>
                <input id="tin" key={cq.n} inputMode="decimal" autoComplete="off" value={(resp as string) ?? ''}
                  onChange={e => setResp(e.target.value.replace(/[^0-9.\-]/g, ''))}
                  onKeyDown={e => { if (e.key === 'Enter') next(); }} />
              </div>
            )}
          </div>
        </div>
        <aside className={`side ${sideOpen ? 'open' : ''}`}>
          <div className="legend">
            <div><i className="s-an" style={{ border: '1px solid #b6dcc3' }} />Answered</div>
            <div><i className="s-na" style={{ border: '1px solid #f0c4bd' }} />Not answered</div>
            <div><i className="s-nv" style={{ border: '1px solid var(--line)' }} />Not visited</div>
            <div><i className="s-mk" style={{ border: '1px solid #d4c4ea' }} />Marked for review</div>
            <div style={{ gridColumn: '1/3' }}><i className="s-am" style={{ border: '1px solid var(--ok)' }} />Answered &amp; marked (will be evaluated)</div>
          </div>
          <div className="palette">
            {list.map(x => (
              <button key={x.n} className={`pq s-${statusOf(x)} ${x === cq ? 'cur' : ''}`} onClick={() => { go(x.n - 1); setSideOpen(false); }}>{x.n}</button>
            ))}
          </div>
          <div className="sidefoot">
            <button className="btn" id="submitSec" onClick={submit}>{S.mode === 'exam' && !last ? 'Submit section' : 'Submit test'}</button>
            <button className="btn ghost palbtn" onClick={() => setSideOpen(false)}>Close</button>
          </div>
        </aside>
      </div>
      <div className="bottom">
        <button className="btn" disabled={idx === 0 && (S.mode === 'exam' || cq.sec === 0)} onClick={() => setS(step(S, -1))}><IconBack />Previous</button>
        <button className="btn" onClick={() => setResp(undefined)}>Clear response</button>
        <span className="sp" />
        <button className="btn" onClick={mark}>Mark for review &amp; next</button>
        <button className="btn primary" onClick={next}>{idx === list.length - 1 ? 'Save' : <>Save &amp; next<IconNext /></>}</button>
      </div>
      {overlays}
    </section>
  );
}
