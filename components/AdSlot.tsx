'use client';
import { useEffect, useRef } from 'react';
import { ADSENSE_CLIENT, AD_SLOTS } from '@/lib/site';

declare global { interface Window { adsbygoogle?: unknown[] } }

/**
 * One responsive AdSense unit. Renders nothing until NEXT_PUBLIC_ADSENSE_CLIENT and an ad unit id are set,
 * so there is no empty box before ads are approved. Never place this inside the exam screen.
 */
export default function AdSlot({ place = 'default' }: { place?: 'default' | 'lesson' | 'result' | 'paper' }) {
  const slot = AD_SLOTS[place] || AD_SLOTS.default;
  const ref = useRef<HTMLModElement>(null);
  useEffect(() => {
    if (!ADSENSE_CLIENT || !slot || !ref.current || ref.current.dataset.adsbygoogleStatus) return;
    try { (window.adsbygoogle = window.adsbygoogle || []).push({}); } catch {}
  }, [slot]);
  if (!ADSENSE_CLIENT || !slot) return null;
  return (
    <aside className="adslot" aria-label="Advertisement">
      <span className="adlabel">Advertisement</span>
      <ins ref={ref} className="adsbygoogle" style={{ display: 'block' }} data-ad-client={ADSENSE_CLIENT} data-ad-slot={slot} data-ad-format="auto" data-full-width-responsive="true" />
    </aside>
  );
}
