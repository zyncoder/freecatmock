'use client';
import { useState } from 'react';
import PercentileCard from './PercentileCard';
import { MODELS } from '@/lib/percentile';

export default function Calculator({ initialYear = 2020, fixedYear = false }: { initialYear?: number; fixedYear?: boolean }) {
  const [year, setYear] = useState(initialYear);
  const [score, setScore] = useState('');
  const m = MODELS[year];
  const n = score === '' ? null : Math.max(-m.max, Math.min(m.max, Number(score)));
  return (
    <>
      <div className="card">
        <h2>Score to percentile</h2>
        <div className="calc">
          {!fixedYear && <label>Exam year
            <select value={year} onChange={e => setYear(+e.target.value)}>
              {Object.values(MODELS).map(x => <option key={x.year} value={x.year}>CAT {x.year} (out of {x.max})</option>)}
            </select>
          </label>}
          <label>Your raw score
            <input inputMode="numeric" value={score} placeholder={`e.g. ${Math.round(m.max / 3)}`} onChange={e => setScore(e.target.value.replace(/[^0-9-]/g, ''))} />
          </label>
        </div>
      </div>
      {n !== null && !Number.isNaN(n) && <PercentileCard year={year} score={n} />}
    </>
  );
}
