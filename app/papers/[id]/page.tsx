import Link from 'next/link';
import { notFound } from 'next/navigation';
import Nav from '@/components/Nav';
import { PAPERS, YEAR_INFO, paperMeta } from '@/lib/papers';
import { breadcrumbs, canonicalPaperId, jsonLd, pageMeta, shortTitle } from '@/lib/seo';
import { readPaper } from '@/lib/server-papers';
import { seoHtml } from '@/lib/html';
import { abs } from '@/lib/site';

export const dynamicParams = false;
export function generateStaticParams() {
  return PAPERS.map(p => ({ id: p.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const m = paperMeta(id);
  if (!m) return {};
  const t = shortTitle(m);
  const P = readPaper(id);
  const counts = P.sections.map((s, i) => `${P.questions.filter(q => q.sec === i).length} ${s.short}`).join(', ');
  return pageMeta({
    title: `${t} Question Paper with Answers`,
    description: `${t} question paper with official answer key: all ${m.total} questions (${counts}) online, free. Also available as a timed mock test.`,
    path: `/papers/${id}/`,
    canonical: `/papers/${canonicalPaperId(m)}/`,
    keywords: [`${t} question paper`, `${t} answer key`, `${t} question paper with solutions`, `CAT ${m.year} question paper`, `CAT ${m.year} VARC`, `CAT ${m.year} DILR`, `CAT ${m.year} QA`],
  });
}

const optLabel = (i: number) => String(i + 1);

export default async function PaperAnswers({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const m = paperMeta(id);
  if (!m) notFound();
  const P = readPaper(id);
  const t = shortTitle(m);
  const seen = new Set<string>();

  const resource = {
    '@context': 'https://schema.org',
    '@type': 'LearningResource',
    name: `${t} Question Paper with Answers`,
    url: abs(`/papers/${canonicalPaperId(m)}/`),
    learningResourceType: 'Practice exam',
    educationalLevel: 'Postgraduate entrance',
    inLanguage: 'en',
    isAccessibleForFree: true,
    about: ['Common Admission Test', 'Verbal Ability and Reading Comprehension', 'Data Interpretation and Logical Reasoning', 'Quantitative Ability'],
    educationalAlignment: { '@type': 'AlignmentObject', alignmentType: 'educationalSubject', targetName: 'CAT (Common Admission Test)' },
  };

  return (
    <main className="page">
      <Nav on="answers" />
      <p className="crumbs"><Link href="/">Home</Link> › <Link href="/papers/">Question papers</Link> › {t}</p>
      <h1>{t} Question Paper with Answers</h1>
      <p className="sub">
        All {m.total} questions from {t}, held on {YEAR_INFO[m.year].date} and conducted by {YEAR_INFO[m.year].iim}, with the official answer key.
        Format: {YEAR_INFO[m.year].format}. {m.note ? `${m.note}.` : ''}
      </p>
      <div className="cta">
        <Link className="btn primary" href={`/test/${id}/`}>Take {t} as a timed mock test</Link>
        <Link className="btn" href={`/percentile/${m.year}/`}>CAT {m.year} score vs percentile</Link>
      </div>
      <nav className="toc" aria-label="Sections">
        {P.sections.map((s, i) => <a key={i} className="chip" href={`#${s.short.toLowerCase()}`}>{s.short} · {P.questions.filter(q => q.sec === i).length} questions</a>)}
      </nav>
      <p className="note">Answers are hidden: open &ldquo;Show answer&rdquo; under each question. Marking: +3 correct, −1 wrong multiple-choice, no negative marking for type-in (TITA) answers.</p>

      {P.sections.map((s, si) => (
        <section key={si} id={s.short.toLowerCase()} className="card">
          <h2>{t} {s.name} ({s.short})</h2>
          {P.questions.filter(q => q.sec === si).map(q => {
            const g = q.g !== null && q.g !== undefined ? String(q.g) : null;
            const first = g !== null && !seen.has(g);
            if (g !== null) seen.add(g);
            const members = g !== null ? P.questions.filter(x => String(x.g) === g) : [];
            const alt = `${t} ${s.short} question ${q.n}`;
            return (
              <div key={q.n}>
                {first && (
                  <div className="setctx">
                    <b>{si === 0 ? 'Read the passage' : 'Read the information'} and answer questions {members[0].n}–{members[members.length - 1].n}</b>
                    <div dangerouslySetInnerHTML={{ __html: seoHtml(P.groups[g!], `${t} ${s.short} ${si === 0 ? 'passage' : 'set'} for questions ${members[0].n}–${members[members.length - 1].n}`) }} />
                  </div>
                )}
                <article className="qa" id={`q${q.n}`}>
                  <h3>Question {q.n} <span className="note">· {q.type === 'mcq' ? 'Multiple choice' : 'Type in the answer (TITA)'}</span></h3>
                  <div className="stem" dangerouslySetInnerHTML={{ __html: seoHtml(q.stem, alt) }} />
                  {q.type === 'mcq' && (
                    <div className="opts">
                      {q.opts.map((o, i) => (
                        <div key={i} className="opt"><span className="k">{optLabel(i)}</span><span dangerouslySetInnerHTML={{ __html: seoHtml(o, `${alt} option ${optLabel(i)}`).replace(/^<p>|<\/p>$/g, '') }} /></div>
                      ))}
                    </div>
                  )}
                  <details className="ans">
                    <summary>Show answer</summary>
                    <p>Correct answer: <b>{q.type === 'mcq' ? `Option ${optLabel(q.ans as number)}` : String(q.ans)}</b></p>
                  </details>
                </article>
              </div>
            );
          })}
        </section>
      ))}

      <div className="cta">
        <Link className="btn primary" href={`/test/${id}/`}>Attempt {t} as a mock test</Link>
        <Link className="btn" href="/papers/">More CAT previous year papers</Link>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(resource)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbs([['Home', '/'], ['Question papers', '/papers/'], [t, `/papers/${id}/`]], abs))} />
    </main>
  );
}
