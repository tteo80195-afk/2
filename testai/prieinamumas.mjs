// Prieinamumas: axe-core visiems ekranų tipams (šviesi ir tamsi tema), fokusas, ekrano skaitytuvo pranešimai.
// axe-core projekte nelaikom: AXE=/kelias/iki/axe.min.js node testai/prieinamumas.mjs
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { chromium, serveris } from './bendra.mjs';
import { pamokos, situacijos, kortelesKrizei } from '../turinys/index.js';
const kelias = process.env.AXE ?? 'node_modules/axe-core/axe.min.js';
const axe = await readFile(kelias, 'utf8').catch(() => { console.log(`Nerandu axe-core (${kelias}). Nurodyk AXE=…`); process.exit(2); });
const { srv, url } = await serveris(), nar = await chromium.launch(), bedos = new Map(); let n = 0;
const D = 864e5, dabar = Date.now(), baigtos = Object.fromEntries(pamokos.slice(0, 20).map((p) => [p.id, { kada: dabar - 3 * D, kartai: 1 }]));
const korteles = Object.fromEntries(pamokos.slice(0, 20).flatMap((p) => p.klausimai.map((_, i) => [`${p.id}.${i}`, { S: 2, D: 5, paskut: dabar - 3 * D, kitas: dabar - D, kartai: 1, klaidos: i ? 0 : 1 }])));
const busena = (tema) => ({ versija: 1, testas: { kada: 1 }, nustatymai: { tema, sriftas: 'vidutinis' }, baigtos, korteles, dienos: { '2026-12-27': 4000 }, mano: { v1: 'Rūta', t1: '112', alergijos: 'Nėra' }, ritmas: { tempas: 108, pataike: 27, is: 29, kada: 1 }, pratybos: [{ kada: dabar - 200 * D, sek: 70 }], darbai: { [pamokos[3].id]: { kada: dabar - D, b: 'vakare' } }, issukiai: [{ id: 'i-kun1', kada: dabar - 9 * D, pastaba: 'Pavyko' }] });
try {
  await Promise.all(['sviesi', 'tamsi'].flatMap((tema) => [0, 1, 2].map((d) => [tema, d])).map(async ([tema, d]) => {
    const p = await nar.newPage({ viewport: { width: 390, height: 844 }, locale: 'lt-LT', reducedMotion: 'reduce' }); p.setDefaultTimeout(6000);
    p.on('pageerror', (e) => bedos.set(`klaida: ${e.message}`, '')); await p.addInitScript(axe);
    await p.addInitScript((b) => { if (location.protocol !== 'about:' && !localStorage['atrama.v1'] && !sessionStorage.nauja) localStorage['atrama.v1'] = JSON.stringify(b); }, busena(tema));
    await p.goto(url); await p.locator('h1').first().waitFor();
    const tikr = async (v) => { n++; await p.waitForTimeout(30);
      const r = await p.evaluate(async () => (await axe.run(document, { resultTypes: ['violations'] })).violations.map((x) => [x.impact, x.id, x.nodes.length, x.nodes[0].html.slice(0, 160), x.nodes[0].any[0]?.message ?? x.help]));
      for (const [s, id, k, html, m] of r) if (!bedos.has(`${s} ${id} ${m}`)) bedos.set(`${s} ${id} ${m}`, `${tema} ${v} ×${k}: ${html}`); };
    const eik = async (h) => { await p.evaluate((x) => { location.hash = x; }, h); await p.waitForTimeout(60); };
    if (d === 0) {
      for (const h of ['#/', '#/sritys', '#/sritis/krize', '#/pazanga', '#/nustatymai', '#/dabar', '#/mano', '#/spauda', '#/seima', '#/spauda/seima', '#/kelias/lastele', '#/kelias/valstybe', '#/rastai', '#/rastai/alga', '#/rastai/nuoma', '#/rastai/pasirase', '#/ritmas', '#/pratybos', '#/neratokio']) { await eik(h); await tikr(h); }
      await eik('#/rastai/grazinu'); await p.locator('[data-k=gauta]').fill('2020-01-01'); await tikr('raštas, terminas praėjo');
      await eik('#/ritmas'); await p.getByRole('button', { name: 'Iškart be garso' }).click(); await tikr('ritmas eina'); for (let i = 0; i < 30; i++) { await p.keyboard.press(' '); await p.waitForTimeout(20); } await p.waitForTimeout(750); await tikr('ritmo pabaiga');
      await eik('#/pratybos'); await p.getByRole('button', { name: 'Pradėti tyliai' }).click(); await tikr('pratybos eina'); await p.getByRole('button', { name: 'Visi vietoje' }).click(); await tikr('pratybų klausimas'); for (const x of ['Ne', 'Ne', 'Taip']) await p.getByRole('button', { name: x, exact: true }).click(); await tikr('pratybų pabaiga');
      for (const q of ['dega', 'nuoma', 'zzzz']) { await eik('#/sritys'); await p.locator('.paieska').fill(q); await tikr(`paieška ${q}`); }
      await eik('#/kartojimas'); await tikr('kartojimas'); await p.getByRole('button', { name: 'Rodyk variantus' }).click(); assert.ok(await p.evaluate(() => document.activeElement.closest('.var')), 'fokusas variantuose'); await p.locator('.var button').first().click(); await p.waitForTimeout(150); assert.match(await p.locator('#balsas').textContent(), /^(Taip|Ne)\./); await tikr('kartojimas, atsakyta');
      for (const id of ['lastele', 'valstybe']) { await eik(`#/paaiskink/${id}`); await tikr(`paaiškink ${id}`); for (let i = 0; i < 3; i++) { await p.getByRole('button', { name: 'Paaiškinau balsu' }).click(); if (!i) await tikr('paaiškink, greta'); await p.locator('.grot-a .pag').click(); } await p.locator('.pd-liko').waitFor(); await tikr('paaiškink, išvada'); }
      await eik('#/irodymas'); await tikr('įrodymas'); for (let i = 0; i < 7; i++) { await p.locator('.var button').first().click(); if (!i) await tikr('įrodymas, atsakyta'); await p.locator('.grot-a .pag').click(); } await p.locator('.ir-l').waitFor(); await tikr('įrodymo galas');
      await p.evaluate(() => { sessionStorage.nauja = 1; localStorage.clear(); }); await p.goto('about:blank'); await p.goto(url); await p.getByText('Pradedam').first().waitFor(); await tikr('pradžia');
    } else if (d === 1) {
      for (const k of kortelesKrizei) { await eik(`#/dabar/${k.id}`); await tikr(`kortelė ${k.id}`); if (!k.sakos) { await p.getByRole('button', { name: 'Visi žingsniai' }).click({ timeout: 800 }).catch(() => {}); await tikr(`kortelė ${k.id}, visi`); } }
    } else {
      const matyti = new Set();
      for (const x of pamokos) { if (!x.zingsniai.some((z) => !matyti.has(z.tipas + (z.kas ?? '')))) continue; await eik(`#/pamoka/${x.id}`);
        for (let i = 0; i <= x.zingsniai.length; i++) { const z = x.zingsniai[i];
          assert.ok(await p.evaluate(() => /^H[12]$/.test(document.activeElement?.tagName)), `${x.id}-${i}: fokusas ne antraštėje`); await tikr(`${x.id}-${i}`); if (!z) break; matyti.add(z.tipas + (z.kas ?? ''));
          const ats = await p.evaluate(() => { const g = document.querySelector('.grot-t'), m = [...g.querySelectorAll('.var button,.tn button')].at(-1) ?? [...g.querySelectorAll('button')].find((b) => /^(Tikrinu|Spėju)$/.test(b.textContent)); m?.click(); return Boolean(m); });
          if (ats) { await p.waitForTimeout(120); assert.ok(await p.evaluate(() => [...document.querySelectorAll('[role=status]')].some((e) => e.textContent.length > 10)), `${x.id}-${i}: atsakymas nepaskelbtas`); assert.ok(await p.evaluate(() => document.activeElement !== document.body) || z.tipas === 'scena', `${x.id}-${i}: fokusas dingo`); await tikr(`${x.id}-${i}, atsakyta`); }
          await p.locator('.grot-a .pag').click(); } }
      for (const s of situacijos.slice(0, 3)) { await eik(`#/situacija/${s.id}`); for (let i = 0; i < 9; i++) { assert.ok(await p.evaluate(() => /^H[12]$/.test(document.activeElement?.tagName)), `${s.id}-${i}: fokusas`); await tikr(`${s.id}-${i}`); if (await p.locator('.salt').count()) break; await p.locator('.var button').first().click(); } }
    }
    await p.close();
  }));
  const rimtos = [...bedos].filter(([k]) => /^(serious|critical|klaida)/.test(k));
  for (const [k, v] of bedos) console.log('-', k, '|', v);
  console.log(`Prieinamumas: ${n} ekranų, rimtų bėdų ${rimtos.length}, smulkių ${bedos.size - rimtos.length}`); process.exitCode = rimtos.length ? 1 : 0;
} finally { await nar.close(); srv.closeAllConnections(); srv.close(); }
