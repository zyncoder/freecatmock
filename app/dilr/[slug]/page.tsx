import Link from 'next/link';
import { notFound } from 'next/navigation';
import QaNodes from '@/components/QaNodes';
import QuestionCard from '@/components/QuestionCard';
import LessonHeader from '@/components/LessonHeader';
import LessonFooter from '@/components/LessonFooter';
import { DILR_TYPES, dilrTypeBySlug } from '@/lib/dilr-types';
import { readLesson } from '@/lib/lessons';
import { paperMeta } from '@/lib/papers';
import { readPaper, plain } from '@/lib/server-papers';
import { seoHtml } from '@/lib/html';
import { qid } from '@/lib/topics';
import { breadcrumbs, jsonLd, pageMeta, shortTitle } from '@/lib/seo';
import { abs, SITE_NAME } from '@/lib/site';
import { slugify } from '@/lib/qa';

export const dynamicParams = false;
export function generateStaticParams() {
  return DILR_TYPES.map(t => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const l = readLesson('dilr', (await params).slug);
  return l ? pageMeta({ title: l.seoTitle, description: l.description, path: `/dilr/${l.slug}/`, keywords: l.keywords }) : {};
}

/** A past set: its passage and every question that shares it. */
function pastSet(ref: string) {
  const [id, n] = ref.split(':');
  const P = readPaper(id);
  const first = P.questions.find(q => q.n === Number(n))!;
  const html = P.groups[String(first.g)] || '';
  const key = plain(html).slice(0, 200);
  const qs = P.questions.filter(q => q.sec === 1 && plain(P.groups[String(q.g)] || '').slice(0, 200) === key);
  return { id, html, qs, title: shortTitle(paperMeta(id)!) };
}

export default async function DilrTypePage({ params }: { params: Promise<{ slug: string }> }) {
  const slug = (await params).slug;
  const t = dilrTypeBySlug(slug);
  const l = readLesson('dilr', slug);
  if (!t || !l) notFound();
  const idx = DILR_TYPES.indexOf(t);
  const prev = DILR_TYPES[idx - 1], next = DILR_TYPES[idx + 1];
  const sets = t.sets.map(pastSet);
  const nq = sets.reduce((k, s) => k + s.qs.length, 0);
  const toc = l.nodes.filter(n => n.t === 'h2') as { t: 'h2'; html: string }[];
  const resource = {
    '@context': 'https://schema.org', '@type': 'LearningResource', name: `${t.title}: CAT DILR`, headline: l.seoTitle, description: l.description,
    url: abs(`/dilr/${slug}/`), learningResourceType: ['Lesson', 'Practice problems'], isAccessibleForFree: true, inLanguage: 'en',
    isPartOf: { '@type': 'Course', name: 'CAT DILR Preparation', url: abs('/dilr/'), provider: { '@type': 'Organization', name: SITE_NAME, url: abs('/') } },
  };
  return (
    <main className="page">
      <p className="crumbs"><Link href="/">Home</Link> › <Link href="/dilr/">CAT DILR preparation</Link> › {t.title}</p>
      <h1>{t.title} for CAT DILR</h1>
      <p className="sub">{l.description}</p>
      <LessonHeader path={`/dilr/${slug}/`} title={`${t.title} for CAT DILR`} topic="dilr" mins={l.mins}
        practice={`${sets.length} past CAT set${sets.length === 1 ? '' : 's'}, ${nq} questions`} />
      <nav className="card" aria-label="On this page">
        <h2 style={{ fontSize: 16 }}>On this page</h2>
        <ol className="toc2" style={{ listStyle: 'none', paddingLeft: 0 }}>
          {toc.map(h => <li key={h.html}><a href={`#${slugify(h.html)}`} dangerouslySetInnerHTML={{ __html: h.html }} /></li>)}
          <li><a href="#past-sets">Past CAT sets ({sets.length})</a></li>
        </ol>
      </nav>
      <article className="card qa-body"><QaNodes nodes={l.nodes} /></article>

      <section className="card" id="past-sets">
        <h2>Past CAT {t.short.toLowerCase()} sets</h2>
        <p className="note">Actual sets from past papers. Read the set, answer each question and check it against the official key. Your answers count towards your DILR accuracy. Aim for about 10–12 minutes a set.</p>
        {sets.map(s => (
          <div key={`${s.id}:${s.qs[0].n}`} className="dset">
            <h3>{s.title}, questions {s.qs[0].n}–{s.qs[s.qs.length - 1].n}</h3>
            <div className="setctx"><div dangerouslySetInnerHTML={{ __html: seoHtml(s.html, `${s.title} DILR set`) }} /></div>
            {s.qs.map(q => (
              <QuestionCard key={q.n} q={q} id={qid(s.id, q.n)} topic="dilr" alt={`${s.title} DILR question ${q.n}`}
                heading={<>Question {q.n}</>} source={{ href: `/papers/${s.id}/#q${q.n}`, label: 'See it in its paper' }} />
            ))}
          </div>
        ))}
      </section>

      <LessonFooter section="dilr" hub={{ href: '/dilr/', title: 'All DILR set types' }}
        prev={prev && { href: `/dilr/${prev.slug}/`, title: prev.title }}
        next={next ? { href: `/dilr/${next.slug}/`, title: next.title } : { href: '/qa/', title: 'QA preparation' }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(resource)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbs([['Home', '/'], ['CAT DILR preparation', '/dilr/'], [t.title, `/dilr/${slug}/`]], abs))} />
    </main>
  );
}
