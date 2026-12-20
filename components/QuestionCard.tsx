import Link from 'next/link';
import type { ReactNode } from 'react';
import type { Question } from '@/lib/types';
import { seoHtml } from '@/lib/html';

const optLabel = (i: number) => String(i + 1);

/** One question with its options and a collapsed official answer (server-rendered). */
export default function QuestionCard({ q, alt, heading, source, reasoning }: {
  q: Question; alt: string; heading: ReactNode; source?: { href: string; label: string }; reasoning?: ReactNode;
}) {
  return (
    <article className="qa">
      <h3>{heading} <span className="note">· {q.type === 'mcq' ? 'Multiple choice' : 'Type in the answer (TITA)'}</span></h3>
      <div className="stem" dangerouslySetInnerHTML={{ __html: seoHtml(q.stem, alt) }} />
      {q.type === 'mcq' && (
        <div className="opts">
          {q.opts.map((o, i) => (
            <div key={i} className="opt"><span className="k">{optLabel(i)}</span><span dangerouslySetInnerHTML={{ __html: seoHtml(o, `${alt} option ${optLabel(i)}`).replace(/^<p>|<\/p>$/g, '') }} /></div>
          ))}
        </div>
      )}
      <details className="ans">
        <summary>{reasoning ? 'Show answer and reasoning' : 'Show answer'}</summary>
        <p>Correct answer: <b>{q.type === 'mcq' ? `Option ${optLabel(q.ans as number)}` : String(q.ans)}</b> (official key)</p>
        {reasoning}
        {source && <p className="note"><Link href={source.href}>{source.label}</Link></p>}
      </details>
    </article>
  );
}
