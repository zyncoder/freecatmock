import { ADSENSE_CLIENT } from '@/lib/site';

export const dynamic = 'force-static';

/** Authorised ad sellers (https://iabtechlab.com/ads-txt/). Filled in from NEXT_PUBLIC_ADSENSE_CLIENT. */
export function GET() {
  const pub = ADSENSE_CLIENT.replace(/^ca-/, '');
  const body = pub ? `google.com, ${pub}, DIRECT, f08c47fec0942fa0\n` : '# Ads are not set up yet.\n';
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
