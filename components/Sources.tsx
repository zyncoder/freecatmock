import { SOURCES } from '@/lib/percentile';

export default function Sources() {
  return (
    <>
      <p className="note">IIM doesn&apos;t publish a marks-to-percentile table, and actual percentiles come from normalised scaled scores across slots. These figures are compiled from coaching-institute analyses and averaged where they disagree. Treat them as a guide only.</p>
      <ul className="note">
        {SOURCES.map(([t, u]) => <li key={u}><a href={u} target="_blank" rel="noreferrer nofollow">{t}</a></li>)}
      </ul>
    </>
  );
}
