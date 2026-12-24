'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import QuestionCard from './QuestionCard';
import InstallButton from './InstallButton';
import { useProgress } from './useProgress';
import { BASE } from '@/lib/papers';
import { pickDaily, type DailyItem } from '@/lib/daily';
import { dailyStreak, recordDaily, today } from '@/lib/progress';
import { topicById } from '@/lib/topics';

export default function DailyQuestion() {
  const [item, setItem] = useState<DailyItem | null>(null);
  const [err, setErr] = useState(false);
  const [day] = useState(() => today());
  const p = useProgress();
  const { streak, doneToday, best } = dailyStreak(p);
  useEffect(() => {
    fetch(`${BASE}/daily.json`).then(r => r.json()).then((pool: DailyItem[]) => setItem(pickDaily(pool))).catch(() => setErr(true));
  }, []);
  const last14 = [...Array(14)].map((_, i) => { const d = new Date(); d.setDate(d.getDate() - 13 + i); return today(d); });
  const share = () => {
    const text = `I'm on a ${Math.max(streak, 1)}-day streak on the CAT question of the day. Try today's:`;
    const url = location.origin + `${BASE}/daily/`;
    if (navigator.share) navigator.share({ title: 'CAT question of the day', text, url }).catch(() => {});
    else window.open(`https://wa.me/?text=${encodeURIComponent(`${text} ${url}`)}`, '_blank', 'noopener');
  };

  return (
    <>
      <div className="card dailyhead">
        <div className="streak"><b>{streak}</b><span>day streak{best > streak ? ` · best ${best}` : ''}</span></div>
        <div className="dots" role="img" aria-label="Last 14 days">
          {last14.map(d => {
            const g = p?.daily?.[d];
            return <i key={d} className={g === 'ok' ? 'ok' : g ? 'bad' : d === day ? 'now' : ''} title={`${d}: ${g === 'ok' ? 'correct' : g ? 'answered' : 'missed'}`} />;
          })}
        </div>
        <div className="row">
          {doneToday && <button type="button" className="btn" onClick={share}>Share streak</button>}
          <InstallButton />
        </div>
      </div>
      {err && <p className="note">Couldn&apos;t load today&apos;s question. Check your connection and reload.</p>}
      {!item && !err && <p className="loading">Loading today&apos;s question…</p>}
      {item && (
        <>
          <div className="card">
          <h2 className="sr-only">Today&apos;s question</h2>
          <QuestionCard
            q={item.q} id={item.id} topic={item.topic} alt={`${item.title} figure`}
            heading={<>Today: {topicById(item.topic).label}</>}
            source={{ href: `/papers/${item.paper}/#q${item.q.n}`, label: `${item.title}, with the full paper` }}
            onCheck={g => recordDaily(day, g)}
          />
          </div>
          {doneToday && (
            <div className="card">
              <h2>Done for today{p?.daily?.[day] === 'ok' ? ', and correct' : ''}</h2>
              <p>A new question appears at midnight. Keep the streak going tomorrow. Meanwhile:</p>
              <div className="row">
                <Link className="btn primary" href={topicById(item.topic).href}>Read the {topicById(item.topic).lesson}</Link>
                <Link className="btn" href={`/test/${item.paper}/`}>Take the full {item.title.split(',')[0]} mock</Link>
              </div>
            </div>
          )}
        </>
      )}
    </>
  );
}
