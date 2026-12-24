import Link from 'next/link';
import { IconBack, IconNext } from './Icons';
import { PAPERS } from '@/lib/papers';
import AdSlot from './AdSlot';

/** Same ending on every lesson: next lesson, and a single-section mock to test what was just learned. */
export default function LessonFooter({ prev, next, section, hub }: {
  prev?: { href: string; title: string }; next?: { href: string; title: string }; section: 'varc' | 'dilr' | 'qa'; hub: { href: string; title: string };
}) {
  const paper = PAPERS.find(p => p.id === '2019-s2')!;
  const label = section.toUpperCase();
  return (
    <>
    <AdSlot place="lesson" />
    <section className="card lfoot">
      <div>
        <h2>Test it in a real paper</h2>
        <p className="note">Take only the {label} section of an actual CAT paper, timed like the exam. Your answers count towards your topic accuracy.</p>
        <div className="row">
          <Link className="btn primary" href={`/test/${paper.id}/?section=${section}`}>{label} of {paper.title}</Link>
          <Link className="btn" href={`/test/2020-s3/?section=${section}`}>{label} of CAT 2020 · Slot 3</Link>
        </div>
      </div>
      <div className="lnav">
        {prev && <Link className="btn" href={prev.href}><IconBack />{prev.title}</Link>}
        {next && <Link className="btn dark" href={next.href}>Next: {next.title}<IconNext /></Link>}
        <Link className="btn ghost" href={hub.href}>{hub.title}</Link>
      </div>
    </section>
    </>
  );
}
