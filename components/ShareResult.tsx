'use client';
import { useState } from 'react';
import { BASE } from '@/lib/papers';
import { SITE_NAME } from '@/lib/site';

type Props = {
  paper: string; // "CAT 2019 Slot 1"
  label?: string; // "VARC only"
  score: number; max: number; accuracy: number | null;
  pct?: string; // "≈ 94.5"
  rows: { short: string; sc: number }[];
  testPath: string; // "/test/2019-s1/"
};

/** Draws a square result card (1080×1080) for WhatsApp, Instagram and Telegram. */
function draw(p: Props): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = c.height = 1080;
  const x = c.getContext('2d')!;
  const g = x.createLinearGradient(0, 0, 1080, 1080);
  g.addColorStop(0, '#1f4e8c'); g.addColorStop(1, '#5b6cf0');
  x.fillStyle = g; x.fillRect(0, 0, 1080, 1080);
  const font = (w: number, s: number) => `${w} ${s}px "Plus Jakarta Sans", system-ui, -apple-system, "Segoe UI", Arial, sans-serif`;
  x.fillStyle = '#ffffffcc'; x.font = font(700, 34); x.fillText('MY CAT MOCK RESULT', 80, 130);
  x.fillStyle = '#fff'; x.font = font(800, 60); x.fillText(p.paper, 80, 210);
  if (p.label) { x.fillStyle = '#ffffffcc'; x.font = font(600, 36); x.fillText(p.label, 80, 262); }

  // score panel
  x.fillStyle = '#ffffff1f'; round(x, 80, 310, 920, 330, 36); x.fill();
  x.fillStyle = '#fff'; x.font = font(800, 170); x.fillText(String(p.score), 130, 500);
  const w = x.measureText(String(p.score)).width;
  x.fillStyle = '#ffffffb3'; x.font = font(600, 48); x.fillText(`/ ${p.max}`, 140 + w, 500);
  x.font = font(600, 36); x.fillText('score', 134, 570);
  if (p.pct) {
    x.textAlign = 'right'; x.fillStyle = '#fff'; x.font = font(800, 92); x.fillText(p.pct.replace('≈ ', ''), 950, 470);
    x.fillStyle = '#ffffffb3'; x.font = font(600, 34); x.fillText('estimated percentile', 950, 525);
    x.textAlign = 'left';
  }
  if (p.accuracy !== null) { x.fillStyle = '#ffffffb3'; x.font = font(600, 34); x.textAlign = 'right'; x.fillText(`${Math.round(p.accuracy * 100)}% accuracy`, 950, 590); x.textAlign = 'left'; }

  // sections
  const n = p.rows.length, gap = 24, bw = (920 - gap * (n - 1)) / Math.max(1, n);
  p.rows.forEach((r, i) => {
    const bx = 80 + i * (bw + gap);
    x.fillStyle = '#ffffff1f'; round(x, bx, 680, bw, 190, 28); x.fill();
    x.fillStyle = '#ffffffcc'; x.font = font(700, 34); x.fillText(r.short, bx + 32, 740);
    x.fillStyle = '#fff'; x.font = font(800, 84); x.fillText(String(r.sc), bx + 32, 840);
  });

  x.fillStyle = '#fff'; x.font = font(800, 40); x.fillText(SITE_NAME, 80, 980);
  x.fillStyle = '#ffffffcc'; x.font = font(600, 32);
  x.fillText(location.host + ' · actual CAT papers, free', 80, 1026);
  return c;
}

function round(x: CanvasRenderingContext2D, a: number, b: number, w: number, h: number, r: number) {
  x.beginPath(); x.moveTo(a + r, b); x.arcTo(a + w, b, a + w, b + h, r); x.arcTo(a + w, b + h, a, b + h, r); x.arcTo(a, b + h, a, b, r); x.arcTo(a, b, a + w, b, r); x.closePath();
}

export default function ShareResult(p: Props) {
  const [msg, setMsg] = useState('');
  const url = () => location.origin + BASE + p.testPath;
  const text = () => `I scored ${p.score}/${p.max}${p.pct ? ` (estimated ${p.pct.replace('≈ ', '')} percentile)` : ''} on the ${p.paper}${p.label ? ` ${p.label}` : ''} mock. Take it free:`;
  const blob = () => new Promise<Blob>((res, rej) => draw(p).toBlob(b => (b ? res(b) : rej()), 'image/png'));

  const share = async () => {
    setMsg('');
    try {
      await document.fonts?.ready;
      const file = new File([await blob()], 'cat-mock-result.png', { type: 'image/png' });
      if (navigator.canShare?.({ files: [file] })) { await navigator.share({ files: [file], text: `${text()} ${url()}` }); return; }
      if (navigator.share) { await navigator.share({ title: 'My CAT mock result', text: text(), url: url() }); return; }
      download(file); setMsg('Image saved. Post it anywhere, with the link to the paper.');
    } catch (e) {
      if ((e as Error)?.name !== 'AbortError') setMsg('Sharing did not work here. Try "Save image".');
    }
  };
  const download = async (f?: Blob) => {
    const b = f || (await blob());
    const a = document.createElement('a');
    a.href = URL.createObjectURL(b); a.download = 'cat-mock-result.png'; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  };

  return (
    <div className="card sharecard">
      <div>
        <h2>Share your result</h2>
        <p className="note">A score card for WhatsApp, Instagram or Telegram, with a link so friends can take the same paper.</p>
      </div>
      <div className="row">
        <button type="button" className="btn primary" onClick={share}>Share result</button>
        <button type="button" className="btn" onClick={() => window.open(`https://wa.me/?text=${encodeURIComponent(`${text()} ${url()}`)}`, '_blank', 'noopener')}>WhatsApp</button>
        <button type="button" className="btn" onClick={() => download()}>Save image</button>
      </div>
      {msg && <p className="note" role="status">{msg}</p>}
    </div>
  );
}
