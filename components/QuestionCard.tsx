'use client';
import Link from 'next/link';
import { useEffect, useState, type ReactNode } from 'react';
import type { Question } from '@/lib/types';
import type { TopicId } from '@/lib/topics';
import { loadProgress, recordAnswers, type Grade } from '@/lib/progress';
import { seoHtml } from '@/lib/html';

const optLabel = (i: number) => String(i + 1);

/**
 * One past CAT question you can answer: pick an option (or type the answer), check it, and the result goes into the
 * progress record under its topic. The official answer stays in the page (in a <details>) for readers and search engines.
 */
export default function QuestionCard({ q, id, topic, alt, heading, source, reasoning, onCheck }: {
  q: Question; id: string; topic: TopicId; alt: string; heading: ReactNode; source?: { href: string; label: string }; reasoning?: ReactNode;
  onCheck?: (g: Grade) => void;
}) {
  const [pick, setPick] = useState<number | null>(null);
  const [typed, setTyped] = useState('');
  const [result, setResult] = useState<Grade | null>(null);
  const [before, setBefore] = useState<Grade | null>(null);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const a = loadProgress().answers[id];
    if (a && a.g !== 'skip') setBefore(a.g);
  }, [id]);

  const check = () => {
    const g: Grade = q.type === 'mcq'
      ? (pick === q.ans ? 'ok' : 'bad')
      : (Number(typed) === Number(q.ans) || typed.trim() === String(q.ans) ? 'ok' : 'bad');
    setResult(g);
    setOpen(true);
    recordAnswers([{ id, g, t: topic }], 'practice');
    onCheck?.(g);
  };
  const reset = () => { setPick(null); setTyped(''); setResult(null); setOpen(false); };
  const ready = q.type === 'mcq' ? pick !== null : typed.trim() !== '';

  return (
    <article className="qa" id={`q${q.n}`}>
      <h3>
        {heading} <span className="note">· {q.type === 'mcq' ? 'Multiple choice' : 'Type in the answer (TITA)'}</span>
        {before && result === null && <span className={`tag ${before === 'ok' ? 't-ok' : 't-bad'}`} style={{ marginLeft: 8 }}>{before === 'ok' ? 'You got this right' : 'You missed this before'}</span>}
      </h3>
      <div className="stem" dangerouslySetInnerHTML={{ __html: seoHtml(q.stem, alt) }} />
      {q.type === 'mcq' ? (
        <div className="opts">
          {q.opts.map((o, i) => {
            const cls = result === null ? (pick === i ? 'sel' : '') : i === q.ans ? 'right' : i === pick ? 'wrong' : '';
            return (
              <button key={i} type="button" className={`opt ${cls}`} disabled={result !== null} onClick={() => setPick(i)} aria-pressed={pick === i}>
                <span className="k">{optLabel(i)}</span>
                <span dangerouslySetInnerHTML={{ __html: seoHtml(o, `${alt} option ${optLabel(i)}`).replace(/^<p>|<\/p>$/g, '') }} />
              </button>
            );
          })}
        </div>
      ) : (
        <div className="tita">
          <label htmlFor={`t-${id}`}>Your answer</label>
          <input id={`t-${id}`} inputMode="decimal" autoComplete="off" value={typed} disabled={result !== null}
            onChange={e => setTyped(e.target.value.replace(/[^0-9.\-]/g, ''))} onKeyDown={e => { if (e.key === 'Enter' && ready) check(); }} />
        </div>
      )}
      <div className="row" style={{ marginTop: 12 }}>
        {result === null
          ? <button type="button" className="btn primary" disabled={!ready} onClick={check}>Check answer</button>
          : <>
              <span className={`tag ${result === 'ok' ? 't-ok' : 't-bad'}`} style={{ fontSize: 14, padding: '5px 12px' }}>{result === 'ok' ? 'Correct · +3' : q.type === 'mcq' ? 'Wrong · −1 in the exam' : 'Wrong · no penalty (TITA)'}</span>
              <button type="button" className="btn ghost" onClick={reset}>Try again</button>
            </>}
      </div>
      <details className="ans" open={open} onToggle={e => setOpen((e.target as HTMLDetailsElement).open)}>
        <summary>{reasoning ? 'Show answer and reasoning' : 'Show answer'}</summary>
        <p>Correct answer: <b>{q.type === 'mcq' ? `Option ${optLabel(q.ans as number)}` : String(q.ans)}</b> (official key)</p>
        {reasoning}
        {source && <p className="note"><Link href={source.href}>{source.label}</Link></p>}
      </details>
    </article>
  );
}
