/* Offline support. Pages: network first, falling back to the last copy seen.
   Build files, paper data and images: served from cache once fetched (paper data refreshed in the background). */
const V = 'catmock-v1';
const PAGES = V + '-pages', ASSETS = V + '-assets';
const BASE = new URL(self.registration.scope).pathname.replace(/\/$/, '');
const PRECACHE = ['/', '/papers/', '/daily/', '/offline/'].map(p => BASE + p);

self.addEventListener('install', e => {
  e.waitUntil(caches.open(PAGES).then(c => c.addAll(PRECACHE)).catch(() => {}).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => !k.startsWith(V)).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

const put = (name, req, res) => { if (res && res.ok && res.type === 'basic') caches.open(name).then(c => c.put(req, res)); };

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return; // ads, analytics: never cached
  const p = url.pathname.slice(BASE.length);

  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req).then(res => { put(PAGES, req, res.clone()); return res; })
        .catch(() => caches.match(req, { ignoreSearch: true }).then(r => r || caches.match(BASE + '/offline/')))
    );
    return;
  }
  if (p.startsWith('/_next/static/') || p.startsWith('/img/') || /\.(png|svg|woff2?)$/.test(p)) {
    e.respondWith(caches.match(req).then(r => r || fetch(req).then(res => { put(ASSETS, req, res.clone()); return res; })));
    return;
  }
  if (p.startsWith('/papers/') && p.endsWith('.json') || p === '/daily.json') {
    e.respondWith(caches.match(req).then(r => {
      const net = fetch(req).then(res => { put(ASSETS, req, res.clone()); return res; });
      return r ? (net.catch(() => {}), r) : net;
    }));
  }
});
