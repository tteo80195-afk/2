// Vieno failo versija per file://: testas, pamoka, krizės kortelė, raštas, kelias, pažanga po perkrovimo. Tinklo užklausų – 0.
import { readFileSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { chromium } from './bendra.mjs';
import { versija } from '../irankiai/vienas.mjs';
const kelias = fileURLToPath(new URL('../dist/atrama.html', import.meta.url)), url = `file://${kelias}`, blogai = [];
const ok = (x, t) => { if (!x) blogai.push(t); };
ok(statSync(kelias).size < 2e6, 'didesnis nei 2 MB'); ok(readFileSync(kelias, 'utf8').includes(versija()), 'pasenęs: paleisk npm run vienas');
const nar = await chromium.launch();
await Promise.all([[390, 844], [1440, 900]].map(async ([width, height]) => {
  const c = await nar.newContext({ viewport: { width, height }, reducedMotion: 'reduce', locale: 'lt-LT' }), p = await c.newPage(), v = `${width}: `; p.setDefaultTimeout(8000);
  p.on('pageerror', (e) => blogai.push(v + e.message)); p.on('request', (r) => { if (!/^(file|data|blob):/.test(r.url())) blogai.push(`${v}užklausa ${r.url()}`); });
  p.on('console', (m) => { if (m.type() === 'error') blogai.push(v + m.text()); });
  await p.goto(url); await p.waitForFunction(() => location.hash === '#/pradzia'); await p.waitForTimeout(150);
  for (let i = 0; i < 60 && !(await p.evaluate(() => JSON.parse(localStorage['atrama.v1'] ?? '{}').testas && location.hash === '#/')); i++) {
    await p.evaluate(() => { const m = [...document.querySelectorAll('#app button:not([disabled]):not([hidden]),#app a.pag')].filter((x) => x.offsetParent && !x.matches('.ikona') && !/112|dabar/i.test(x.textContent)); (m.find((x) => x.matches('.pag')) ?? m[0])?.click(); }); await p.waitForTimeout(60);
  }
  ok(await p.evaluate(() => Boolean(JSON.parse(localStorage['atrama.v1'] ?? '{}').testas)), `${v}pradinis testas nesibaigia`);
  const eik = async (h, rask) => { await p.evaluate((x) => { location.hash = x; }, h); await p.waitForSelector(rask).catch(() => blogai.push(`${v}${h}: nėra ${rask}`)); };
  await eik('#/', '.nav'); await p.screenshot({ path: `${process.env.FOTO ?? '/tmp'}/vienas-${width}.png` });
  await eik('#/pamoka/pagalba-1', '.grot');
  for (let i = 0; i < 60 && !(await p.locator('.gale').count()); i++) await p.evaluate(() => { const t = document.querySelector('.grot-a .pag'); if (t && !t.disabled) return t.click(); const g = document.querySelector('.grot-t'); ([...g.querySelectorAll('.var button,.tn button')].at(-1) ?? [...g.querySelectorAll('button')].find((x) => /^(Tikrinu|Spėju)$/.test(x.textContent)))?.click(); });
  ok(await p.evaluate(() => Boolean(JSON.parse(localStorage['atrama.v1']).baigtos['pagalba-1'])), `${v}pamoka nebaigta`);
  await eik('#/dabar/nekvepuoja', '.krk .did'); await eik('#/rastai', '.lapas a'); await eik('#/kelias/lastele', 'ol li'); await eik('#/pamoka/lastele-8', '.grot .pies'); await eik('#/nustatymai', '.seg');
  ok(await p.getByText('Čia vieno failo versija').count(), `${v}nėra sakinio apie pažangą`);
  ok(await p.evaluate(() => document.fonts.check('16px Bricolage')), `${v}šriftas neįsikrovė`);
  await p.goto('about:blank'); await p.goto(`${url}#/pazanga`); await p.waitForSelector('.atm-e').catch(() => blogai.push(`${v}pažanga po perkrovimo dingo`));
  await c.close();
}));
await nar.close(); console.log(blogai.length ? `BLOGAI:\n - ${[...new Set(blogai)].join('\n - ')}` : 'Vienas failas: viskas gerai, užklausų 0'); process.exitCode = blogai.length ? 1 : 0;
