// Kiekviena pamoka, situacijos mazgas ir krizės žingsnis tikroje naršyklėje: ar niekas neišlipa už ekrano ir ar nėra klaidų.
// node testai/visi-ekranai.mjs [nuotraukų_aplankas] [390x844|1440x900|320x568] [didelis]
import { createRequire } from 'node:module';
import { createServer } from 'node:http';
import { readFile, mkdir } from 'node:fs/promises';
import { extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { pamokos, situacijos, kortelesKrizei } from '../turinys/index.js';
const { chromium } = createRequire(import.meta.url)('playwright');
const saknis = fileURLToPath(new URL('..', import.meta.url));
const [, , apl, dydis = '390x844', raides = 'vidutinis'] = process.argv;
const [width, height] = dydis.split('x').map(Number);
if (apl) await mkdir(apl, { recursive: true });
const TIPAI = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2' };
const srv = createServer(async (q, a) => { const f = new URL(q.url, 'http://x').pathname; try { const d = await readFile(join(saknis, f === '/' ? 'index.html' : f)); a.writeHead(200, { 'content-type': TIPAI[extname(f) || '.html'] ?? 'application/octet-stream' }).end(d); } catch { a.writeHead(404).end(); } });
await new Promise((r) => srv.listen(0, r));
const nar = await chromium.launch(), bedos = new Set(); let ekranu = 0;
const darbai = [...pamokos.map((p) => ['pamoka', p]), ...situacijos.map((s) => ['situacija', s]), ...kortelesKrizei.map((k) => ['dabar', k])];

async function darbininkas(n, is) {
  const p = await nar.newPage({ viewport: { width, height }, locale: 'lt-LT', reducedMotion: 'reduce' });
  p.on('pageerror', (e) => bedos.add(`klaida: ${e.message}`));
  await p.addInitScript((r) => { localStorage['atrama.v1'] = JSON.stringify({ versija: 1, testas: { kada: 1, atsakymai: {}, aktualu: [] }, nustatymai: { tema: 'sviesi', sriftas: r } }); }, raides);
  await p.goto(`http://localhost:${srv.address().port}/?be-sw`);
  const tikrink = async (v, foto = true) => {
    ekranu++;
    const b = await p.evaluate(() => {
      const r = []; if (document.documentElement.scrollWidth > innerWidth) r.push(`platesnis ${document.documentElement.scrollWidth - innerWidth}px`);
      for (const e of document.querySelectorAll('button,a,h1,h2,p,li')) if (!e.classList.contains('sr') && e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).display !== 'inline') r.push(`išlipa: ${e.textContent.slice(0, 40)}`);
      for (const t of document.querySelectorAll('.pies text')) { const x = t.getBBox(); if (!t.getAttribute('transform') && !t.parentElement.closest('g[transform]') && (x.x < 1 || x.x + x.width > 319)) r.push(`piešinio tekstas: ${t.textContent}`); }
      return r;
    });
    b.forEach((x) => bedos.add(`${v}: ${x}`));
    if (apl && foto) await p.screenshot({ path: `${apl}/${v}.png` });
  };
  for (let i = n; i < darbai.length; i += is) {
    const [t, x] = darbai[i];
    await p.evaluate((h) => { location.hash = h; }, `#/${t}/${x.id}`); await p.waitForFunction((h) => location.hash === h && document.querySelector('.grot,.krk'), `#/${t}/${x.id}`); await p.waitForTimeout(30);
    if (t === 'pamoka') for (let z = 0; z <= x.zingsniai.length; z++) {
      await p.evaluate(() => { const g = document.querySelector('.grot-t'); ([...g.querySelectorAll('.var button,.tn button')].at(-1) ?? [...g.querySelectorAll('button')].find((b) => /^(Tikrinu|Spėju)$/.test(b.textContent)))?.click(); });
      await tikrink(`${x.id}-${z}`); if (z < x.zingsniai.length) await p.evaluate(() => document.querySelector('.grot-a .pag').click());
    } else if (t === 'situacija') for (let z = 0; z < 9; z++) {
      await tikrink(`${x.id}-${z}`, z < 2); if (await p.locator('.salt').count()) break;
      await p.evaluate(() => document.querySelector('.var button').click());
    } else for (let z = 0; z < x.z.length; z++) { await tikrink(`dabar-${x.id}-${z}`); if (z < x.z.length - 1) await p.evaluate(() => document.querySelector('.krk-a .du .pag, .krk-a > div .pag').click()); }
  }
  await p.close();
}
await Promise.all([0, 1, 2, 3].map((n) => darbininkas(n, 4)));
await nar.close(); srv.close();
console.log(`${dydis} ${raides}: ${ekranu} ekranų, bėdų ${bedos.size}`); for (const b of bedos) console.log(' -', b);
process.exitCode = bedos.size ? 1 : 0;
