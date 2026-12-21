import Link from 'next/link';
import { notFound } from 'next/navigation';
import QuestionCard from '@/components/QuestionCard';
import LessonHeader from '@/components/LessonHeader';
import LessonFooter from '@/components/LessonFooter';
import { qid } from '@/lib/topics';
import { Lesson, LESSON_TOC, REASONING } from '@/components/VarcLessons';
import { TOPICS, topicBySlug } from '@/lib/varc';
import { paper, rcPassages, varcQuestions, VARC_PAPERS } from '@/lib/varc-server';
import { paperMeta } from '@/lib/papers';
import { breadcrumbs, jsonLd, pageMeta, shortTitle } from '@/lib/seo';
import { abs, SITE_NAME } from '@/lib/site';
import QaNodes from '@/components/QaNodes';
import PracticeSets from '@/components/PracticeSets';
import { lessonSlugs, readLesson } from '@/lib/lessons';

/** Guides written as lesson files (content/varc), shown at /varc/<slug>/ next to the question-type pages. */
const VARC_GUIDES = ['rc-passage-types', 'vocabulary-for-cat', 'varc-study-plan'];

function Guide({ slug }: { slug: string }) {
  const l = readLesson('varc', slug)!;
  const i = VARC_GUIDES.indexOf(slug);
  const prev = VARC_GUIDES[i - 1], next = VARC_GUIDES[i + 1];
  const n = l.sets.reduce((k, s) => k + s.qs.length, 0);
  return (
    <main className="page">
      <p className="crumbs"><Link href="/">Home</Link> › <Link href="/varc/">CAT VARC preparation</Link> › {l.title}</p>
      <h1>{l.title}</h1>
      <p className="sub">{l.description}</p>
      <LessonHeader path={`/varc/${slug}/`} title={l.title} topic={slug === 'rc-passage-types' ? 'rc' : undefined} mins={l.mins} practice={n ? `${n} practice questions` : undefined} />
      <article className="card qa-body"><QaNodes nodes={l.nodes} /></article>
      {n > 0 && <section className="card qa-body" id="practice"><h2>Practice</h2><PracticeSets sets={l.sets} /></section>}
      <LessonFooter section="varc" hub={{ href: '/varc/', title: 'All VARC lessons' }}
        prev={prev ? { href: `/varc/${prev}/`, title: readLesson('varc', prev)!.title } : { href: '/varc/odd-sentence-out/', title: 'Odd sentence out' }}
        next={next ? { href: `/varc/${next}/`, title: readLesson('varc', next)!.title } : { href: '/dilr/', title: 'DILR preparation' }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbs([['Home', '/'], ['CAT VARC preparation', '/varc/'], [l.title, `/varc/${slug}/`]], abs))} />
    </main>
  );
}

export const dynamicParams = false;
export function generateStaticParams() {
  return [...TOPICS.map(t => ({ slug: t.slug })), ...VARC_GUIDES.filter(s => lessonSlugs('varc').includes(s)).map(slug => ({ slug }))];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const slug = (await params).slug;
  const t = topicBySlug(slug);
  if (!t) {
    const l = readLesson('varc', slug);
    return l ? pageMeta({ title: l.seoTitle, description: l.description, path: `/varc/${slug}/`, keywords: l.keywords }) : {};
  }
  return pageMeta({ title: t.seoTitle, description: t.description, path: `/varc/${t.slug}/`, keywords: t.keywords });
}

function rcStats() {
  const ps = rcPassages();
  const words = ps.map(p => p.words);
  const rc = varcQuestions('rc').length;
  const all = (['rc', 'pj', 'sum', 'odd'] as const).reduce((s, k) => s + varcQuestions(k).length, 0);
  return {
    passages: ps.length,
    questions: rc,
    minWords: Math.round(Math.min(...words) / 10) * 10,
    maxWords: Math.round(Math.max(...words) / 10) * 10,
    avgWords: Math.round(words.reduce((a, b) => a + b, 0) / words.length / 10) * 10,
    share: Math.round((rc / all) * 100),
  };
}

export default async function VarcTopicPage({ params }: { params: Promise<{ slug: string }> }) {
  const slug = (await params).slug;
  const t = topicBySlug(slug);
  if (!t) {
    if (VARC_GUIDES.includes(slug) && readLesson('varc', slug)) return <Guide slug={slug} />;
    notFound();
  }
  const idx = TOPICS.indexOf(t);
  const prev = TOPICS[idx - 1], next = TOPICS[idx + 1];
  const toc = LESSON_TOC[t.kind];
  const qs = t.kind === 'rc' ? [] : varcQuestions(t.kind).filter(x => !(t.example && x.id === t.example.id && x.q.n === t.example.n));
  const passages = t.kind === 'rc' ? rcPassages() : [];
  const ex = t.example ? { id: t.example.id, q: paper(t.example.id).questions.find(q => q.n === t.example!.n)! } : null;
  const total = t.kind === 'rc' ? passages.length : qs.length + (ex ? 1 : 0);

  const resource = {
    '@context': 'https://schema.org',
    '@type': 'LearningResource',
    name: `${t.title}: CAT VARC`,
    headline: t.seoTitle,
    description: t.description,
    url: abs(`/varc/${t.slug}/`),
    learningResourceType: ['Lesson', 'Practice problems'],
    teaches: toc.map(([, h]) => h),
    isAccessibleForFree: true,
    inLanguage: 'en',
    isPartOf: { '@type': 'Course', name: 'CAT VARC Preparation', url: abs('/varc/'), provider: { '@type': 'Organization', name: SITE_NAME, url: abs('/') } },
  };

  return (
    <main className="page">
      <p className="crumbs"><Link href="/">Home</Link> › <Link href="/varc/">CAT VARC preparation</Link> › {t.title}</p>
      <h1>{t.title} for CAT</h1>
      <p className="sub">{t.description}</p>
      <LessonHeader path={`/varc/${t.slug}/`} title={`${t.title} for CAT`} topic={t.kind} mins={t.kind === 'rc' ? 15 : 10}
        practice={t.kind === 'rc' ? `${total} past passages` : `${total} past questions to answer`} />

      <nav className="card" aria-label="On this page">
        <h2 style={{ fontSize: 16 }}>On this page</h2>
        <ol className="toc2" style={{ listStyle: 'none', paddingLeft: 0 }}>
          {toc.map(([id, h]) => <li key={id}><a href={`#${id}`}>{h}</a></li>)}
          {ex && <li><a href="#worked-example">Worked example from {shortTitle(paperMeta(ex.id)!)}</a></li>}
          <li><a href="#actual-cat-questions">{t.kind === 'rc' ? `All ${total} past CAT RC passages` : `All ${total} past CAT ${t.title.toLowerCase()} questions`}</a></li>
        </ol>
      </nav>

      <article className="card qa-body">
        <Lesson kind={t.kind} stats={rcStats()} />
      </article>

      {ex && (
        <section className="card" id="worked-example">
          <h2>Worked example</h2>
          <p className="note">Try it first, then open the reasoning.</p>
          <QuestionCard
            q={ex.q}
            id={qid(ex.id, ex.q.n)}
            topic={t.kind}
            alt={`${shortTitle(paperMeta(ex.id)!)} VARC question ${ex.q.n}`}
            heading={<>{shortTitle(paperMeta(ex.id)!)} · Question {ex.q.n}</>}
            reasoning={REASONING[t.kind]}
            source={{ href: `/papers/${ex.id}/#q${ex.q.n}`, label: `See it in the ${shortTitle(paperMeta(ex.id)!)} paper` }}
          />
        </section>
      )}

      {t.kind === 'rc' ? (
        <section className="card" id="actual-cat-questions">
          <h2>All past CAT RC passages with answers</h2>
          <p className="note">Each passage opens in its paper, where you can answer its questions and check them against the official key. Time yourself: about 9 minutes for a 5-question passage.</p>
          {VARC_PAPERS.map(p => {
            const list = passages.filter(x => x.id === p.id);
            return (
              <div key={p.id}>
                <h3>{shortTitle(p)} RC passages</h3>
                <ol className="realq">
                  {list.map(x => (
                    <li key={x.first}>
                      <Link href={`/papers/${p.id}/#q${x.first}`}><b>Questions {x.first}–{x.last}</b></Link> <span className="note">· {x.count} questions · about {Math.round(x.words / 10) * 10} words</span>
                      <br /><span className="note">{x.opening}</span>
                    </li>
                  ))}
                </ol>
              </div>
            );
          })}
        </section>
      ) : (
        <section className="card" id="actual-cat-questions">
          <h2>All past CAT {t.title.toLowerCase()} questions with answers</h2>
          <p className="note">Every {t.title.toLowerCase()} question from the official {VARC_PAPERS.map(p => shortTitle(p)).join(', ')} papers{ex ? ' (apart from the worked example)' : ''}, with the official answer under each.</p>
          {qs.map(({ id, q }) => {
            const st = shortTitle(paperMeta(id)!);
            return (
              <QuestionCard key={`${id}:${q.n}`} q={q} id={qid(id, q.n)} topic={t.kind} alt={`${st} VARC question ${q.n}`}
                heading={<>{st} · Question {q.n}</>}
                source={{ href: `/papers/${id}/#q${q.n}`, label: `See it in the ${st} paper` }} />
            );
          })}
        </section>
      )}

      <LessonFooter section="varc" hub={{ href: '/varc/', title: 'VARC overview' }}
        prev={prev && { href: `/varc/${prev.slug}/`, title: prev.title }}
        next={next ? { href: `/varc/${next.slug}/`, title: next.title } : { href: `/varc/${VARC_GUIDES[0]}/`, title: readLesson('varc', VARC_GUIDES[0])!.title }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(resource)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbs([['Home', '/'], ['CAT VARC preparation', '/varc/'], [t.title, `/varc/${t.slug}/`]], abs))} />
    </main>
  );
}
