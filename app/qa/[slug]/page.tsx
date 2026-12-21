import Link from 'next/link';
import { notFound } from 'next/navigation';
import QaNodes from '@/components/QaNodes';
import PracticeSets from '@/components/PracticeSets';
import QuestionCard from '@/components/QuestionCard';
import LessonHeader from '@/components/LessonHeader';
import LessonFooter from '@/components/LessonFooter';
import { qid, type TopicId } from '@/lib/topics';
import { CHAPTERS, chapterBySlug, plainText, slugify } from '@/lib/qa';
import { paperMeta } from '@/lib/papers';
import { readPaper } from '@/lib/server-papers';
import { breadcrumbs, jsonLd, pageMeta, shortTitle } from '@/lib/seo';
import { abs, SITE_NAME } from '@/lib/site';

export const dynamicParams = false;
export function generateStaticParams() {
  return CHAPTERS.map(c => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const r = chapterBySlug((await params).slug);
  if (!r) return {};
  return pageMeta({ title: r.meta.seoTitle, description: r.meta.description, path: `/qa/${r.meta.slug}/`, keywords: r.meta.keywords });
}

function realQuestions(refs: string[]) {
  const cache: Record<string, ReturnType<typeof readPaper>> = {};
  return refs.map(ref => {
    const [id, n] = ref.split(':');
    const P = (cache[id] ??= readPaper(id));
    const q = P.questions.find(x => x.n === Number(n))!;
    return { id, q, label: `${shortTitle(paperMeta(id)!)} · Question ${n}` };
  });
}

export default async function ChapterPage({ params }: { params: Promise<{ slug: string }> }) {
  const r = chapterBySlug((await params).slug);
  if (!r) notFound();
  const { meta, ch } = r;
  const idx = CHAPTERS.indexOf(meta);
  const prev = CHAPTERS[idx - 1], next = CHAPTERS[idx + 1];
  const toc = ch.nodes.filter(n => n.t === 'h2') as { t: 'h2'; html: string }[];
  const real = realQuestions(meta.real);
  const label = meta.num === 0 ? 'Module 0' : `Module ${ch.module} · Chapter ${meta.num}`;
  const nPractice = ch.sets.reduce((n, s) => n + s.qs.length, 0);
  const article = {
    '@context': 'https://schema.org',
    '@type': 'LearningResource',
    name: `${meta.title}: CAT QA`,
    headline: meta.seoTitle,
    description: meta.description,
    url: abs(`/qa/${meta.slug}/`),
    learningResourceType: ['Lesson', 'Practice problems'],
    educationalLevel: 'Beginner',
    teaches: toc.map(t => plainText(t.html).replace(/^\d+\.\d+\s*/, '')),
    isAccessibleForFree: true,
    inLanguage: 'en',
    isPartOf: { '@type': 'Course', name: 'CAT Quant (QA) Preparation From Zero', url: abs('/qa/'), provider: { '@type': 'Organization', name: SITE_NAME, url: abs('/') } },
  };
  return (
    <main className="page">
      <p className="crumbs"><Link href="/">Home</Link> › <Link href="/qa/">CAT QA preparation</Link> › {meta.title}</p>
      <p className="note" style={{ margin: '0 0 4px' }}>{label}</p>
      <h1>{meta.title} for CAT</h1>
      <p className="sub">{meta.description}</p>
      <LessonHeader path={`/qa/${meta.slug}/`} title={`${meta.title} for CAT`} topic={meta.real.length ? (`qa-${meta.slug}` as TopicId) : undefined}
        mins={meta.mins ?? 45} practice={`${nPractice} practice questions${real.length ? ` + ${real.length} past CAT questions` : ''}`} />

      {toc.length > 0 && (
        <nav className="card" aria-label="In this chapter">
          <h2 style={{ fontSize: 16 }}>In this chapter</h2>
          <ol className="toc2" style={{ listStyle: 'none', paddingLeft: 0 }}>
            {toc.map(t => <li key={t.html}><a href={`#${slugify(t.html)}`} dangerouslySetInnerHTML={{ __html: t.html }} /></li>)}
            <li><a href="#practice">Practice set ({nPractice} questions)</a></li>
            {real.length > 0 && <li><a href="#actual-cat-questions">Actual CAT questions</a></li>}
          </ol>
        </nav>
      )}

      <article className="card qa-body">
        <QaNodes nodes={ch.nodes} />
      </article>

      <section className="card qa-body" id="practice">
        <h2>Practice set</h2>
        <p>Do each set on paper before opening a solution. Warm-up untimed, Medium tracked, Exam-level at about 2.5 minutes per question.</p>
        <QaNodes nodes={ch.practice_intro} />
        <PracticeSets sets={ch.sets} />
        <QaNodes nodes={ch.after} />
      </section>

      {real.length > 0 && (
        <section className="card" id="actual-cat-questions">
          <h2>Actual CAT questions on {meta.title.toLowerCase()}</h2>
          <p className="note">From past CAT papers. Answer each one and check it against the official key; your results count towards your accuracy on this topic.</p>
          {real.map(({ id, q, label }) => (
            <QuestionCard key={`${id}:${q.n}`} q={q} id={qid(id, q.n)} topic={`qa-${meta.slug}` as TopicId} alt={`${label} QA`}
              heading={label} source={{ href: `/papers/${id}/#q${q.n}`, label: 'See it in its paper' }} />
          ))}
        </section>
      )}

      <LessonFooter section="qa" hub={{ href: '/qa/', title: 'All QA chapters' }}
        prev={prev && { href: `/qa/${prev.slug}/`, title: prev.title }}
        next={next ? { href: `/qa/${next.slug}/`, title: next.title } : { href: '/percentile/', title: 'Percentile calculator' }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(article)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbs([['Home', '/'], ['CAT QA preparation', '/qa/'], [meta.title, `/qa/${meta.slug}/`]], abs))} />
    </main>
  );
}
