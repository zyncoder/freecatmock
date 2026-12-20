'use client';
import { useEffect, useState } from 'react';
import { loadProgress, onProgress, type Progress } from '@/lib/progress';

/** The progress record, kept in sync with changes from any page or tab. Null until hydrated. */
export function useProgress(): Progress | null {
  const [p, setP] = useState<Progress | null>(null);
  useEffect(() => {
    const r = () => setP(loadProgress());
    r();
    return onProgress(r);
  }, []);
  return p;
}
