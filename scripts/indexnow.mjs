// Notify Bing, Yandex and other IndexNow engines that the site's pages changed.
// Run after a deploy:  NEXT_PUBLIC_SITE_URL=https://your.site npm run indexnow
// The key file public/1652712edd3f67d4966ffdeb38ca06ad.txt must be live at the site root.
const KEY = '1652712edd3f67d4966ffdeb38ca06ad';
const site = (process.env.NEXT_PUBLIC_SITE_URL || '').replace(/\/+$/, '');
if (!site) { console.error('Set NEXT_PUBLIC_SITE_URL'); process.exit(1); }

const xml = await (await fetch(`${site}/sitemap.xml`)).text();
const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: new URL(site).host, key: KEY, keyLocation: `${site}/${KEY}.txt`, urlList }),
});
console.log(`IndexNow: submitted ${urlList.length} URLs → HTTP ${res.status}`);
