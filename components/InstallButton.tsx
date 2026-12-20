'use client';
import { useEffect, useState } from 'react';

type BIP = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> };

/** "Install app" button, shown only when the browser offers installation (Chrome, Edge, Android). */
export default function InstallButton({ className = 'btn' }: { className?: string }) {
  const [evt, setEvt] = useState<BIP | null>(null);
  useEffect(() => {
    const h = (e: Event) => { e.preventDefault(); setEvt(e as BIP); };
    const done = () => setEvt(null);
    window.addEventListener('beforeinstallprompt', h);
    window.addEventListener('appinstalled', done);
    return () => { window.removeEventListener('beforeinstallprompt', h); window.removeEventListener('appinstalled', done); };
  }, []);
  if (!evt) return null;
  return <button type="button" className={className} onClick={async () => { await evt.prompt(); await evt.userChoice; setEvt(null); }}>Install the app</button>;
}
