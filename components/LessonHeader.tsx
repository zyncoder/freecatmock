'use client';
import { IconCheck } from './Icons';
import { useEffect } from 'react';
import { setLessonDone, topicStats, visit } from '@/lib/progress';
import type { TopicId } from '@/lib/topics';
import { useProgress } from './useProgress';
import { IconClock } from './Icons';

/** Same strip on every lesson: your accuracy on the topic, reading time, and a done toggle. Also records the visit. */
export default function LessonHeader({ path, title, topic, mins, practice }: { path: string; title: string; topic?: TopicId; mins: number; practice?: string }) {
  const p = useProgress();
  useEffect(() => { visit(path, title); }, [path, title]);
  const st = p && topic ? topicStats(p)[topic] : undefined;
  const done = !!p?.lessons[path]?.done;
  const acc = st?.acc ?? null;
  return (
    <div className="lhead">
      <div className="lstat">
        <span className="lk">Your accuracy</span>
        <b style={{ color: acc === null ? 'var(--muted)' : acc >= 0.7 ? 'var(--ok)' : acc >= 0.5 ? 'var(--warn)' : 'var(--bad)' }}>
          {p === null ? '…' : acc === null ? 'Not practised yet' : `${Math.round(acc * 100)}%`}
        </b>
        {st && <span className="note">on {st.n} question{st.n === 1 ? '' : 's'}</span>}
      </div>
      <div className="lstat"><span className="lk">Time</span><b><IconClock size={15} /> about {mins} min</b>{practice && <span className="note">{practice}</span>}</div>
      <button type="button" className={`btn ${done ? 'done' : ''}`} aria-pressed={done} onClick={() => setLessonDone(path, !done)}>
        {done ? <><IconCheck />Done</> : 'Mark as done'}
      </button>
    </div>
  );
}
