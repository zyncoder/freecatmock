import Script from 'next/script';
import { ADSENSE_CLIENT, CF_ANALYTICS_TOKEN, GA_ID } from '@/lib/site';

/** Third-party scripts, each loaded only when its build variable is set. */
export default function Analytics() {
  return (
    <>
      {CF_ANALYTICS_TOKEN && (
        <Script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon={JSON.stringify({ token: CF_ANALYTICS_TOKEN })} strategy="afterInteractive" />
      )}
      {GA_ID && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
          <Script id="ga" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${GA_ID}');`}</Script>
        </>
      )}
      {ADSENSE_CLIENT && (
        <Script async src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`} crossOrigin="anonymous" strategy="afterInteractive" />
      )}
    </>
  );
}
