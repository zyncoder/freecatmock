import { jsonLd } from '@/lib/seo';

export type QA = [string, string];

/** Visible FAQ plus FAQPage structured data from the same text. */
export default function Faq({ items, title = 'Frequently asked questions' }: { items: QA[]; title?: string }) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
  };
  return (
    <section className="card faq">
      <h2>{title}</h2>
      {items.map(([q, a]) => (
        <details key={q}>
          <summary>{q}</summary>
          <p>{a}</p>
        </details>
      ))}
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(data)} />
    </section>
  );
}
