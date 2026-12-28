// Sugeneruota iš irankiai/sw-sablonas.js (npm run sw). Ranka netaisyk.
const VERSIJA = 'atrama-__VERSIJA__';
const FAILAI = __FAILAI__;

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSIJA).then((c) => c.addAll(FAILAI.map((f) => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((v) => Promise.all(v.filter((k) => k.startsWith('atrama-') && k !== VERSIJA).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
// Pirma iš talpyklos: programėlė atsidaro iškart ir be ryšio. Naujinama visa versija iš karto, ne po failą.
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(caches.open(VERSIJA).then(async (c) => {
    const yra = await c.match(e.request, { ignoreSearch: true });
    if (yra) return yra;
    try { return await fetch(e.request); } catch (k) {
      if (e.request.mode === 'navigate') return c.match('index.html');
      throw k;
    }
  }));
});
