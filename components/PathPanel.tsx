'use client';
import Link from 'next/link';
import { IconNext } from './Icons';
import { useEffect, useState } from 'react';
import { PAPERS, type PaperMeta } from '@/lib/papers';
import { loadAttempt } from '@/lib/storage';
import { GOALS, MODELS, marksFor } from '@/lib/percentile';
import { dailyStreak, setGoal, today, topicStats, type Progress } from '@/lib/progress';
import { sectionOf, TOPIC_LIST, type Topic } from '@/lib/topics';
import type { Attempt } from '@/lib/types';
import { useProgress } from './useProgress';

type Step = 'goal' | 'baseline' | 'learn' | 'practise' | 'retest';
const STEPS: [Step, string, string][] = [
  ['goal', 'Set a goal', 'Pick a target percentile'],
  ['baseline', 'Baseline mock', 'One full paper, timed'],
  ['learn', 'Learn', 'Lessons for weak topics'],
  ['practise', 'Practise', 'Topic questions with checks'],
  ['retest', 'Test again', 'A section or a full mock'],
];
type Next = { step: Step; title: string; why: string; cta: { href: string; label: string }; alt?: { href: string; label: string } };

const official = PAPERS;

function useAttempts() {
  const [a, setA] = useState<{ p: PaperMeta; a: Attempt | null }[]>([]);
  useEffect(() => setA(official.map(p => ({ p, a: loadAttempt(p.id) }))), []);
  return a;
}

/** Weakest topic with enough answers to judge, below 75% accuracy. */
function weakest(p: Progress): { t: Topic; acc: number; n: number } | null {
  const st = topicStats(p);
  const ranked = TOPIC_LIST.map(t => ({ t, s: st[t.id] })).filter(x => x.s && x.s.n >= 3 && x.s.acc !== null && x.s.acc < 0.75)
    .sort((a, b) => a.s!.acc! - b.s!.acc!);
  return ranked[0] ? { t: ranked[0].t, acc: ranked[0].s!.acc!, n: ranked[0].s!.n } : null;
}

const practiceAnchor = (t: Topic) => t.href + (t.id === 'dilr' ? '#past-sets' : t.id === 'rc' ? '#actual-cat-questions' : t.id === 'qa' ? '' : '#actual-cat-questions');

function nextStep(p: Progress, atts: { p: PaperMeta; a: Attempt | null }[]): Next {
  const fresh = atts.find(x => !x.a)?.p;
  const going = atts.find(x => x.a && !x.a.finished);
  const finished = atts.filter(x => x.a?.finished);
  if (!p.goal) return {
    step: 'goal', title: 'Set your target percentile',
    why: 'Pick the percentile you are aiming for. Every score on the site is then measured against it.',
    cta: { href: '#goal', label: 'Choose a goal' },
  };
  if (going) return {
    step: finished.length ? 'retest' : 'baseline', title: `Resume ${going.p.title}`,
    why: `You have an unfinished ${going.a!.mode} attempt with ${Object.keys(going.a!.resp).length} answers saved.`,
    cta: { href: `/test/${going.p.id}/`, label: 'Resume mock' },
  };
  const answered = Object.values(topicStats(p)).reduce((n, x) => n + x.n, 0);
  // a full mock is the usual baseline; enough section-mock or practice answers also count
  if (!finished.length && answered < 20) {
    const base = official.find(x => x.id === '2020-s2')!;
    return {
      step: 'baseline', title: `Take a baseline mock: ${base.title}`,
      why: 'One full paper shows where you stand in every topic. The 2020 papers are the shortest (two hours).',
      cta: { href: `/test/${base.id}/`, label: 'Start the baseline' }, alt: { href: '/papers/', label: 'Pick another paper' },
    };
  }
  const w = weakest(p);
  if (w) {
    const done = !!p.lessons[w.t.href]?.done;
    const pct = Math.round(w.acc * 100);
    if (!done) return {
      step: 'learn', title: `Read the ${w.t.lesson}`,
      why: `${w.t.label} is your weakest topic: ${pct}% accuracy over ${w.n} questions. Learn the method, then practise.`,
      cta: { href: w.t.href, label: 'Open the lesson' }, alt: w.t.id === 'qa' ? undefined : { href: practiceAnchor(w.t), label: 'Practise questions' },
    };
    const paper = fresh || official[0];
    return {
      step: 'practise', title: `Test ${w.t.label.toLowerCase()} in a section mock`,
      why: `You've read the lesson; accuracy is ${pct}% over ${w.n} questions. A timed ${sectionOf(w.t.id).toUpperCase()} section of ${paper.title} will show whether it stuck.`,
      cta: { href: `/test/${paper.id}/?section=${sectionOf(w.t.id)}`, label: `Start ${sectionOf(w.t.id).toUpperCase()} section` },
      alt: { href: practiceAnchor(w.t), label: 'More practice first' },
    };
  }
  if (fresh) return {
    step: 'retest', title: `Take your next full mock: ${fresh.title}`,
    why: 'No topic is below 75% accuracy. A fresh paper is the best check of where you stand against your goal.',
    cta: { href: `/test/${fresh.id}/`, label: 'Start mock' },
  };
  return {
    step: 'retest', title: 'Retake your weakest paper',
    why: 'You have finished every paper. Retaking the one you scored lowest on, in exam mode, tests your timing.',
    cta: { href: `/test/${[...finished].sort((a, b) => (a.a!.score ?? 0) / a.p.total - (b.a!.score ?? 0) / b.p.total)[0].p.id}/`, label: 'Retake' },
  };
}

export function NextUp() {
  const p = useProgress();
  const atts = useAttempts();
  if (!p || !atts.length) return <section className="card nextup" style={{ minHeight: 230 }} aria-label="Next up" />;
  const n = nextStep(p, atts);
  const idx = STEPS.findIndex(s => s[0] === n.step);
  return (
    <section className="card nextup" aria-live="polite" aria-label="Next up">
      <h2 className="ttl">{n.title}</h2>
      <p className="why">{n.why}</p>
      <div className="row">
        <Link className="btn" href={n.cta.href}>{n.cta.label}</Link>
        {n.alt && <Link className="btn ghost" href={n.alt.href}>{n.alt.label}</Link>}
      </div>
      <ol className="path" aria-label={`Study path: step ${idx + 1} of ${STEPS.length}`}>
        {STEPS.map(([k, l, d], i) => (
          <li key={k} className={i === idx ? 'on' : i < idx ? 'ok' : ''} aria-current={i === idx ? 'step' : undefined}>
            <span className="n" aria-hidden="true">{i < idx ? '' : i + 1}</span>
            <b>{l}</b>
            <small>{d}</small>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function GoalCard() {
  const p = useProgress();
  const goal = p?.goal;
  return (
    <section className="card" id="goal">
      <div className="chead"><div><h2>Your goal</h2><p>Target percentile. Scores across the site are compared with it.</p></div></div>
      <div className="goalsel" role="group" aria-label="Target percentile">
        {GOALS.map(g => <button key={g} className={`chip ${goal === g ? 'on' : ''}`} onClick={() => setGoal(goal === g ? undefined : g)}>{g}</button>)}
      </div>
      {goal ? (
        <>
          <table className="tbl">
            <tbody>
              <tr><th>Paper format</th><th>Marks needed</th><th>Per section</th></tr>
              {[2019, 2020].map(y => {
                const m = marksFor(y, goal);
                return <tr key={y}><td>CAT {y} ({MODELS[y].max} marks)</td><td><b>≈ {m}</b></td><td>≈ {Math.round(m / 3)}</td></tr>;
              })}
            </tbody>
          </table>
          <p className="note" style={{ marginTop: 10 }}>
            Rough: from published score-vs-percentile data{goal < 90 ? ', extrapolated below the 90th percentile' : ''}. Per-section figures split the total evenly.
            {goal >= 99 && MODELS[2020].sec99 && <> For the 99th in CAT 2020, sections needed about VARC {MODELS[2020].sec99.VARC}, DILR {MODELS[2020].sec99.DILR}, QA {MODELS[2020].sec99.QA}.</>}
          </p>
        </>
      ) : <p className="note">Not set yet. Pick one above; you can change it any time.</p>}
    </section>
  );
}

export function Mastery() {
  const p = useProgress();
  const st = p ? topicStats(p) : {};
  const total = Object.values(st).reduce((n, s) => n + s.n, 0);
  const [all, setAll] = useState(false);
  // practised topics first (weakest first), then the rest in course order
  const ranked = [...TOPIC_LIST].sort((x, y) => {
    const a = st[x.id]?.acc, b = st[y.id]?.acc;
    if (a === undefined || a === null) return b === undefined || b === null ? 0 : 1;
    if (b === undefined || b === null) return -1;
    return a - b;
  });
  const shown = all ? ranked : ranked.slice(0, 8);
  return (
    <section className="card">
      <div className="chead"><div><h2>Topic mastery</h2><p>Accuracy on every question you&apos;ve answered, in mocks and in practice{total ? ` (${total} so far)` : ''}.</p></div></div>
      <div className="mastery">
        {shown.map(t => {
          const s = st[t.id];
          const acc = s?.acc ?? null;
          const col = acc === null ? 'var(--muted)' : acc >= 0.7 ? 'var(--ok)' : acc >= 0.5 ? 'var(--warn)' : 'var(--bad)';
          return (
            <Link key={t.id} href={t.href} className="mt">
              <small>{t.sec}</small>
              <b>{t.label}</b>
              <span className="acc" style={{ color: col }}>{acc === null ? '—' : `${Math.round(acc * 100)}%`}</span>
              <span className="note"> {s ? `${s.ok}/${s.n} correct` : 'not answered yet'}</span>
              <div className={`meter ${acc !== null && acc >= 0.7 ? 'green' : 'yellow'}`}><i style={{ width: `${(acc ?? 0) * 100}%` }} /></div>
            </Link>
          );
        })}
      </div>
      {ranked.length > 8 && (
        <button type="button" className="btn ghost" style={{ marginTop: 10 }} onClick={() => setAll(v => !v)}>
          {all ? 'Show fewer' : `Show all ${ranked.length} topics`}
        </button>
      )}
    </section>
  );
}

export function Activity() {
  const p = useProgress();
  const days = [...Array(28)].map((_, i) => { const d = new Date(); d.setDate(d.getDate() - 27 + i); return today(d); });
  const counts = days.map(d => p?.days[d] || 0);
  const week = counts.slice(-7).reduce((a, b) => a + b, 0);
  const streak = (() => { let n = 0; for (let i = counts.length - 1; i >= 0 && counts[i] > 0; i--) n++; return n; })();
  const last = p?.last;
  const lvl = (c: number) => (c === 0 ? '' : c < 10 ? 'l1' : c < 30 ? 'l2' : 'l3');
  return (
    <section className="card">
      <div className="chead"><div><h2>Keep going</h2><p>Pick up where you left off.</p></div></div>
      {last ? (
        <Link className="cont" href={last.path}>
          <span><small>Last opened</small><b>{last.title}</b></span><span className="round" aria-hidden="true"><IconNext /></span>
        </Link>
      ) : <p className="note">Your last lesson or mock will appear here.</p>}
      <div className="mtext"><span>Questions answered, last 4 weeks</span><span>{week} this week{streak > 1 ? ` · ${streak}-day streak` : ''}</span></div>
      <div className="heat" role="img" aria-label={`Activity over the last 28 days: ${counts.reduce((a, b) => a + b, 0)} questions`}>
        {counts.map((c, i) => <i key={days[i]} className={lvl(c)} title={`${days[i]}: ${c}`} />)}
      </div>
    </section>
  );
}

/** Question of the day: today's status and the streak. */
export function DailyCard() {
  const p = useProgress();
  const { streak, doneToday } = dailyStreak(p);
  return (
    <section className="card dailycard">
      <div className="chead"><div><h2>Question of the day</h2><p>One actual CAT question a day. Takes 2 minutes.</p></div></div>
      <div className="row" style={{ justifyContent: 'space-between' }}>
        <div className="streak"><b>{streak}</b><span>day streak</span></div>
        <Link className="btn" href="/daily/">{doneToday ? 'Done today · see it' : "Answer today's question"}</Link>
      </div>
    </section>
  );
}
