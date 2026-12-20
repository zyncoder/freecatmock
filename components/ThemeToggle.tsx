'use client';
import { useEffect, useState } from 'react';
import { IconMoon, IconSun } from './Icons';

type Theme = 'light' | 'dark';

export default function ThemeToggle() {
  const [t, setT] = useState<Theme | null>(null);
  useEffect(() => setT((document.documentElement.dataset.theme as Theme) || 'light'), []);
  const pick = (v: Theme) => {
    document.documentElement.dataset.theme = v;
    try { localStorage.setItem('theme', v); } catch {}
    setT(v);
  };
  return (
    <div className="theme" role="group" aria-label="Colour theme">
      <button aria-pressed={t === 'light'} onClick={() => pick('light')} aria-label="Light theme"><IconSun /></button>
      <button aria-pressed={t === 'dark'} onClick={() => pick('dark')} aria-label="Dark theme"><IconMoon /></button>
    </div>
  );
}
