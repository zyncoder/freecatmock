'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import Logo from './Logo';
import ThemeToggle from './ThemeToggle';
import { IconBook, IconCalc, IconChart, IconGrid, IconHome, IconMenu, IconSpark, IconText } from './Icons';
import { BASE } from '@/lib/papers';

const ITEMS = [
  { href: '/', label: 'Dashboard', icon: <IconHome />, match: (p: string) => p === '/' },
  { href: '/papers/', label: 'Papers', icon: <IconBook />, match: (p: string) => p.startsWith('/papers') || p.startsWith('/test/') },
  { href: '/varc/', label: 'VARC prep', icon: <IconText />, match: (p: string) => p.startsWith('/varc') },
  { href: '/dilr/', label: 'DILR prep', icon: <IconGrid />, match: (p: string) => p.startsWith('/dilr') },
  { href: '/qa/', label: 'QA prep', icon: <IconCalc />, match: (p: string) => p.startsWith('/qa') },
  { href: '/daily/', label: 'Daily question', icon: <IconSpark />, match: (p: string) => p.startsWith('/daily') },
  { href: '/percentile/', label: 'Percentile', icon: <IconChart />, match: (p: string) => p.startsWith('/percentile') },
];

export default function Sidebar() {
  const raw = usePathname() || '/';
  const path = BASE && raw.startsWith(BASE) ? raw.slice(BASE.length) || '/' : raw;
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [raw]);
  return (
    <>
      <header className="mbar">
        <Link href="/" className="brand"><Logo size={30} /><span>Free CAT Mock</span></Link>
        <button className="iconbtn" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(o => !o)}><IconMenu /></button>
      </header>
      <aside className={`sidebar${open ? ' open' : ''}`} aria-label="Main">
        <Link href="/" className="brand"><Logo /><span>Free CAT Mock</span></Link>
        <nav className="snav">
          {ITEMS.map(it => (
            <Link key={it.href} href={it.href} className={it.match(path) ? 'on' : ''} aria-current={it.match(path) ? 'page' : undefined}>
              {it.icon}<span>{it.label}</span>
            </Link>
          ))}
        </nav>
        <div className="sfoot">
          <ThemeToggle />
          <p>Actual CAT papers · official keys · free, no login</p>
        </div>
      </aside>
      {open && <div className="scrim" onClick={() => setOpen(false)} />}
    </>
  );
}
