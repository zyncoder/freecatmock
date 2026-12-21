import Link from 'next/link';
import QaNodes from '@/components/QaNodes';
import Faq from '@/components/Faq';
import { book, CHAPTERS } from '@/lib/qa';
import { QA_MODULES, QA_SYLLABUS } from '@/lib/syllabus';
import { PAPERS } from '@/lib/papers';
import { breadcrumbs, jsonLd, pageMeta, shortTitle } from '@/lib/seo';
import { abs } from '@/lib/site';

export const metadata = pageMeta({
  title: 'CAT Quant (QA) Preparation From Zero: Syllabus & Study Plan',
  description: 'Free CAT QA preparation for beginners: every quant topic ranked by how often CAT asks it, a study order, and chapters with concepts, shortcuts, traps and graded practice.',
  path: '/qa/',
  keywords: ['CAT QA preparation', 'CAT quant syllabus', 'CAT quantitative aptitude for beginners', 'CAT quant study plan', 'important topics for CAT quant'],
});

const FAQ: [string, string][] = [
  ['Which topics are most important for CAT quant?', 'Arithmetic (percentages, profit and loss, interest, ratio, averages, mixtures, time-speed-distance, time and work) and algebra together make up about 70% of the QA section. Geometry and mensuration add another 12–15%.'],
  ['How many questions are needed for 99 percentile in CAT QA?', 'Historically about 13–16 correct answers with very few wrong ones. Accuracy matters more than attempting every question.'],
  ['Can I prepare for CAT quant from zero?', 'Yes. Start with the foundation toolkit (tables, fractions, identities, divisibility), then follow the dependency order: percentages, profit and loss, interest, ratio, averages and so on.'],
  ['Is trigonometry asked in CAT?', 'Not as a topic. It only appears as an occasional height-and-distance setting inside a right-triangle question.'],
];

export default function QaHub() {
  const nodes = [...book.front, ...book.blueprint].filter(n => !(n.t === 'h1' && /How To Use This Book/i.test(n.html)));
  return (
    <main className="page">
      <p className="crumbs"><Link href="/">Home</Link> › CAT QA preparation</p>
      <h1>CAT Quant (QA) Preparation From Zero</h1>
      <p className="sub">A complete beginner&apos;s path through CAT Quantitative Aptitude: what the section looks like, which topics matter most, the order to study them in, and chapter-by-chapter lessons with graded practice.</p>

      <section className="card">
        <h2>Chapters</h2>
        {QA_MODULES.map((name, mi) => {
          const list = CHAPTERS.filter(c => QA_SYLLABUS.find(s => s.slug === c.slug)?.module === mi);
          return list.length ? (
            <div key={name}>
              <h3>{name}</h3>
              <div className="chap-grid">
                {list.map(c => (
                  <Link key={c.slug} className="pcard" href={`/qa/${c.slug}/`}>
                    <b>{c.num === 0 ? 'Module 0' : `Chapter ${c.num}`}: {c.title}</b>
                    <span>Concepts, worked examples, practice{c.real.length ? `, ${c.real.length} actual CAT questions` : ''}</span>
                  </Link>
                ))}
              </div>
            </div>
          ) : null;
        })}
        <p className="note">Then test yourself on the QA section of any past paper: {PAPERS.map((p, i) => <span key={p.id}>{i ? ', ' : ''}<Link href={`/papers/${p.id}/#qa`}>{shortTitle(p)} QA</Link></span>)}.</p>
      </section>

      <article className="card qa-body">
        <QaNodes nodes={nodes} />
      </article>

      <Faq items={FAQ} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbs([['Home', '/'], ['CAT QA preparation', '/qa/']], abs))} />
    </main>
  );
}
