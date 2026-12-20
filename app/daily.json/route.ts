import { PAPERS } from '@/lib/papers';
import { readPaper } from '@/lib/server-papers';
import { qid, topicOf } from '@/lib/topics';
import type { DailyItem } from '@/lib/daily';

export const dynamic = 'force-static';

/** Pool for the question of the day: standalone VARC and QA questions (no passage or set needed) from every paper. */
export function GET() {
  const pool: DailyItem[] = [];
  for (const m of PAPERS) {
    const P = readPaper(m.id);
    for (const q of P.questions) {
      if (q.g !== null || q.sec === 1) continue;
      pool.push({ id: qid(m.id, q.n), paper: m.id, title: `${m.title.replace(' · ', ' ')}, ${P.sections[q.sec].short} Q${q.n}`, topic: topicOf(m.id, q), q });
    }
  }
  return Response.json(pool);
}
