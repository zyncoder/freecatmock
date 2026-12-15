'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { PAPERS } from '@/lib/papers';
import { statusText } from '@/lib/storage';

export default function PaperList() {
  const [st, setSt] = useState<Record<string, string>>({});
  useEffect(() => setSt(Object.fromEntries(PAPERS.map(p => [p.id, statusText(p.id)]))), []);
  return (
    <div className="plist">
      {PAPERS.map(p => (
        <Link key={p.id} className="pcard" href={`/test/${p.id}/`}>
          <b>{p.title}</b>
          <span>{p.total} questions · {p.mins} min per section</span>
          {p.note && <span>{p.note}</span>}
          <span className="st">{st[p.id] || ''}</span>
        </Link>
      ))}
    </div>
  );
}
