import { notFound } from 'next/navigation';
import TestApp from '@/components/TestApp';
import { PAPERS, paperMeta } from '@/lib/papers';

export function generateStaticParams() {
  return PAPERS.map(p => ({ id: p.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return { title: `${paperMeta(id)?.title ?? 'Test'} · Free CAT mock tests` };
}

export default async function TestPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const meta = paperMeta(id);
  if (!meta) notFound();
  return <TestApp meta={meta} />;
}
