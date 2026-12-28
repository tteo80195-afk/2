// Sugeneruota iš irankiai/sw-sablonas.js (npm run sw). Ranka netaisyk.
const VERSIJA = 'atrama-90345ffb9130';
const FAILAI = [
 "./",
 "css/app.css",
 "ikonos/ikona-180.png",
 "ikonos/ikona-192.png",
 "ikonos/ikona-512.png",
 "ikonos/ikona-maskable.png",
 "ikonos/ikona.svg",
 "index.html",
 "js/app.js",
 "js/balsas.js",
 "js/busena.js",
 "js/diegimas.js",
 "js/ekranai/darbas.js",
 "js/ekranai/grotuvas.js",
 "js/ekranai/irankiai.js",
 "js/ekranai/irodymas.js",
 "js/ekranai/issukis.js",
 "js/ekranai/kartojimas.js",
 "js/ekranai/kasdabar.js",
 "js/ekranai/kelias.js",
 "js/ekranai/kopija.js",
 "js/ekranai/mano.js",
 "js/ekranai/nustatymai.js",
 "js/ekranai/paaiskink.js",
 "js/ekranai/paieska.js",
 "js/ekranai/pamoka.js",
 "js/ekranai/pazanga.js",
 "js/ekranai/pradzia-testas.js",
 "js/ekranai/pradzia.js",
 "js/ekranai/pratybos.js",
 "js/ekranai/rankoms.js",
 "js/ekranai/rastai.js",
 "js/ekranai/riba.js",
 "js/ekranai/ritmas.js",
 "js/ekranai/saltiniai.js",
 "js/ekranai/seima.js",
 "js/ekranai/siandien.js",
 "js/ekranai/situacija.js",
 "js/ekranai/sritys.js",
 "js/ekranai/visi.js",
 "js/ekranai/zaisk.js",
 "js/ekranai/zingsniai.js",
 "js/garsas.js",
 "js/irodymas.js",
 "js/kartojimas.js",
 "js/kopijuok.js",
 "js/paieska.js",
 "js/piesiniai/bendri.js",
 "js/piesiniai/igudziai.js",
 "js/piesiniai/index.js",
 "js/piesiniai/istorijos.js",
 "js/piesiniai/korteles.js",
 "js/piesiniai/krize.js",
 "js/piesiniai/kunas.js",
 "js/piesiniai/mastymas.js",
 "js/piesiniai/pagalba.js",
 "js/piesiniai/pagrindas.js",
 "js/piesiniai/pinigai.js",
 "js/piesiniai/teises.js",
 "js/piesiniai/tylus.js",
 "js/piesiniai/zaislai.js",
 "js/planas.js",
 "js/rastai.js",
 "js/ritmas.js",
 "js/siandien-darbas.js",
 "js/sritys.js",
 "js/sveikinimai.js",
 "js/tema.js",
 "js/ui.js",
 "manifest.webmanifest",
 "sriftai/bricolage-grotesque-latin-ext-opsz-normal.woff2",
 "sriftai/bricolage-grotesque-latin-opsz-normal.woff2",
 "sriftai/shantell-sans-latin-ext-wght-normal.woff2",
 "sriftai/shantell-sans-latin-wght-normal.woff2",
 "turinys/apie.js",
 "turinys/atvejai.js",
 "turinys/igudziai.js",
 "turinys/index.js",
 "turinys/irodymas.js",
 "turinys/issukiai.js",
 "turinys/keliai.js",
 "turinys/kelias-lastele.js",
 "turinys/kelias-valstybe.js",
 "turinys/korteles.js",
 "turinys/krize.js",
 "turinys/krizes.js",
 "turinys/kunas.js",
 "turinys/mastymas.js",
 "turinys/paaiskink.js",
 "turinys/pagalba.js",
 "turinys/pinigai.js",
 "turinys/raktazodziai.js",
 "turinys/rankoms.js",
 "turinys/rastai.js",
 "turinys/saltiniai.js",
 "turinys/situacijos1.js",
 "turinys/teises.js",
 "turinys/testas.js",
 "turinys/trumpai.js"
];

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
