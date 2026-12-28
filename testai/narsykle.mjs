// Visas kelias tikroje naršyklėje: pirmas atidarymas, testas, pamoka, situacija, kartojimas, krizė, be ryšio.
// Paleidimas: node testai/narsykle.mjs [nuotraukų_aplankas]
import { createRequire } from 'node:module';
import { createServer } from 'node:http';
import { readFile, mkdir } from 'node:fs/promises';
import { extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';
const { chromium } = createRequire(import.meta.url)('playwright');
const saknis = fileURLToPath(new URL('..', import.meta.url));
const NUOTR = process.argv[2];
if (NUOTR) await mkdir(NUOTR, { recursive: true });
const TIPAI = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2', '.webmanifest': 'application/manifest+json' };
let gyvas = true;
const srv = createServer(async (q, a) => {
  if (!gyvas) return a.destroy();
  const f = decodeURIComponent(new URL(q.url, 'http://x').pathname);
  try { const d = await readFile(join(saknis, f.endsWith('/') ? `${f}index.html` : f)); a.writeHead(200, { 'content-type': TIPAI[extname(f) || '.html'] ?? 'application/octet-stream', 'cache-control': 'no-cache' }).end(d); } catch { a.writeHead(404).end(); }
});
await new Promise((r) => srv.listen(0, r));
const URLAS = `http://localhost:${srv.address().port}/`;

const nar = await chromium.launch();
const klaidos = [];
const ZIUR = { tel: { width: 390, height: 844 }, pc: { width: 1440, height: 900 } };

async function kelias(kur, tema) {
  const ctx = await nar.newContext({ viewport: ZIUR[kur], locale: 'lt-LT', timezoneId: 'Europe/Vilnius', colorScheme: tema, hasTouch: kur === 'tel', isMobile: kur === 'tel' });
  const p = await ctx.newPage();
  p.setDefaultTimeout(8000);
  p.on('pageerror', (e) => klaidos.push(`${kur}: ${e.message}`));
  p.on('console', (m) => m.type() === 'error' && gyvas && klaidos.push(`${kur} konsolė: ${m.text()}`));
  let nr = 0;
  const foto = async (v) => {
    await p.waitForTimeout(NUOTR ? 420 : 60);
    const plotis = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    assert.ok(plotis <= 0, `${kur} ${v}: ekranas platesnis ${plotis}px`);
    if (NUOTR) await p.screenshot({ path: `${NUOTR}/${kur}-${tema === 'dark' ? 'tamsi-' : ''}${String(++nr).padStart(2, '0')}-${v}.png` });
  };
  const eik = async (h) => { await p.evaluate((x) => { location.hash = x; }, h); await p.waitForTimeout(150); };
  const pirmyn = (v) => p.getByRole('button', { name: v, exact: true }).or(p.getByRole('link', { name: v, exact: true })).first().click();

  /** Pereina pamoką atsakydamas į viską; fotografuoja kiekvieną žingsnį, jei prašoma. */
  async function pamoka(id, fotkink) {
    await eik(`#/pamoka/${id}`);
    for (let i = 0; i < 40; i++) {
      if (await p.locator('.issinesk').count()) { if (fotkink) await foto(`${id}-pabaiga`); return; }
      if (fotkink) await foto(`${id}-${i}`);
      const buvo = await p.locator('.grot .zing').getAttribute('aria-label');
      const veike = await p.evaluate(() => {
        const g = document.querySelector('.grot-t');
        const v = g.querySelector('.var button, .tn button') ?? [...g.querySelectorAll('button')].find((b) => /^(Tikrinu|Spėju)$/.test(b.textContent));
        v?.click(); return Boolean(v);
      });
      if (fotkink && veike) await foto(`${id}-${i}b`);
      await p.locator('.grot-a .pag').click();
      assert.notEqual(await p.locator('.grot .zing').getAttribute('aria-label'), buvo, `${id}: žingsnis ${i} nejuda`);
    }
    assert.fail(`${id}: pamoka nesibaigia`);
  }

  await p.goto(URLAS);
  await p.getByRole('heading', { name: 'Gyvenimas be instrukcijos' }).waitFor();
  await foto('pradzia');
  await p.getByRole('button', { name: 'Pradedam' }).click();
  await foto('aktualu');
  await p.locator('.pasir button').nth(3).click();
  await pirmyn('Toliau');
  for (let i = 0; i < 7; i++) {
    if (i === 0) await foto('testas');
    await p.locator('.var button').first().click();
    if (i === 0) await foto('testas-ats');
    await pirmyn(i === 6 ? 'Rodyk planą' : 'Toliau');
  }
  await p.locator('.planas7 li').first().waitFor(); assert.equal(await p.locator('.planas7 li').count(), 7);
  await foto('planas');
  const planas = await p.evaluate(() => JSON.parse(localStorage['atrama.v1']).planas);
  assert.equal(new Set(planas.map((x) => x.split('-')[0])).size, 7, 'po vieną iš srities');
  await pirmyn('Vėliau');
  await foto('siandien');
  for (const [i, id] of planas.entries()) await pamoka(id, i === 0);
  const b = await p.evaluate(() => JSON.parse(localStorage['atrama.v1']));
  assert.equal(Object.keys(b.baigtos).length, 7);
  await eik('#/'); await foto('siandien-po');
  await eik('#/pazanga'); await foto('pazanga');
  await eik('#/sritys'); await foto('sritys');
  await eik('#/sritis/pagalba'); await foto('sritis');
  await eik('#/dabar'); await foto('dabar');
  await eik('#/dabar/nekvepuoja'); await foto('krize-1');
  await pirmyn('Toliau'); await pirmyn('Toliau'); await foto('krize-3');
  await pirmyn('Visi žingsniai'); await foto('krize-visi');
  await eik('#/situacija/igudziai-s1'); await foto('situacija');
  for (let i = 0; i < 12 && !(await p.locator('.salt').count()); i++) { await p.locator('.var button:not([disabled])').first().click(); await p.waitForTimeout(120); if (i === 0) await foto('situacija-2'); }
  await foto('situacija-pabaiga');
  await eik('#/nustatymai'); await foto('nustatymai');
  // kartojimas: perstumiam laiką tris dienas į priekį
  await p.clock.install({ time: Date.now() + 3 * 864e5 });
  await p.goto(`${URLAS}#/kartojimas`); await p.reload();
  await foto('kartojimas');
  return { ctx, p, eik, foto };
}

try {
  // Trys nepriklausomi keliai vienu metu; „be ryšio“ – pabaigoje, nes išjungia serverį visiems.
  const keliai = await Promise.all([['tel', 'light'], ['pc', 'light'], ['tel', 'dark']].map(async ([kur, tema]) => { const k = await kelias(kur, tema); console.log(`${kur} ${tema}: gerai`); return k; }));
  const { ctx, p, eik } = keliai[0];
  await p.evaluate(() => navigator.serviceWorker.ready);
  await p.waitForTimeout(800);
  gyvas = false; await ctx.setOffline(true);
  await p.goto(URLAS); await p.locator('main').first().waitFor();
  await eik('#/dabar/sirena'); await p.locator('.did').waitFor();
  await eik('#/pamoka/kunas-3'); await p.locator('.grot').waitFor();
  console.log('be ryšio: veikia');
} finally { await nar.close(); srv.closeAllConnections(); srv.close(); }
assert.deepEqual(klaidos, []);
console.log('Naršyklės kelias praėjo.');
