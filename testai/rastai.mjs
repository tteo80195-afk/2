// Raštai naršyklėje: pildom, kopijuojam, išvalom; niekas neina į tinklą.
import assert from 'node:assert/strict';
import { chromium, serveris } from './bendra.mjs';
import { rastai } from '../turinys/rastai.js';
import { tekstu, iso } from '../js/rastai.js';
const { srv, url } = await serveris(), out = process.argv[2];
const V = { vardas: 'Rūta Rūtaitė', menuo: 'lapkritį', suma: '1250', data: '2026-12-31', padaviau: iso(new Date()), adresas: 'Liepų g. 3-12', sutarties: '2025-03-01', vieta: 'Taikos g. 5 kieme', nuoKada: 'nuo lapkričio pradžios', kas: 'nedega trys žibintai', prasau: 'pakeisti lempas', kontaktas: 'ruta@pavyzdys.lt', rasiau: '2026-12-01', nr: 'S-12', preke: 'Ausinės „Tylu“', uzsakymas: '77', gauta: iso(new Date()), pirkta: '2026-04-02', nutiko: 'negroja', iki: '2027-01-11' };
const narsykles = [];
try {
  await Promise.all([[390, 844], [1440, 900]].map(async ([width, height]) => {
    const nar = await chromium.launch(); narsykles.push(nar); // kiekvienam langui sava iškarpinė
    const kt = await nar.newContext({ viewport: { width, height }, deviceScaleFactor: out ? 2 : 1, permissions: ['clipboard-read', 'clipboard-write'], locale: 'lt-LT', reducedMotion: 'reduce' }), p = await kt.newPage(); p.setDefaultTimeout(6000);
    const kls = [], svetimos = []; p.on('pageerror', (e) => kls.push(e.message)); 
    await p.addInitScript(() => { localStorage['atrama.v1'] ??= JSON.stringify({ versija: 1, testas: { kada: 1 } }); }); await p.goto(url); await p.locator('h1').first().waitFor();
    await p.evaluate(() => { location.hash = '#/sritys'; }); await p.locator('a[href="#/rastai"]').click(); await p.locator('.sarasas a').first().waitFor(); assert.equal(await p.locator('.sarasas a').count(), rastai.length);
    if (out) await p.screenshot({ path: `${out}/rs-${width}.png` });
    await p.waitForTimeout(400); p.on('request', (q) => svetimos.push(q.url()));
    for (const r of rastai) {
      await p.evaluate((id) => { location.hash = `#/rastai/${id}`; }, r.id); await p.locator('h1', { hasText: r.v }).waitFor();
      if (r.id === 'alga') { assert.match(await p.locator('.laiskas').innerText(), /\[įrašyk sumą\]/); await p.getByRole('button', { name: 'Kopijuoti' }).click(); await p.getByText('Bet dar įrašyk').waitFor(); if (out) await p.screenshot({ path: `${out}/rt-${width}.png` }); }
      for (const l of r.laukai) await p.locator(`[data-k=${l.k}]`).fill(V[l.k]);
      if (r.ar) await p.locator(`[data-k=${r.ar.k}]`).check();
      const laukta = tekstu(r, { ...V, moku: 'taip' }, iso(new Date()));
      assert.equal(await p.locator('.laiskas').evaluate((e) => e.textContent), laukta);
      await p.getByRole('button', { name: 'Kopijuoti' }).click(); await p.getByText('Nukopijuota.').waitFor(); if (width === 390) assert.equal(await p.evaluate(() => navigator.clipboard.readText()), laukta);
      assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${r.id}: platesnis`);
      if (out && ['alga', 'nuoma', 'grazinu'].includes(r.id)) await p.screenshot({ path: `${out}/r-${width}-${r.id}.png`, fullPage: true });
    }
    await p.evaluate(() => { location.hash = '#/rastai/grazinu'; }); await p.locator('[data-k=gauta]').fill('2020-01-01'); await p.getByText('Terminas praėjo').waitFor(); await p.locator('.ats a', { hasText: 'Prekė sugedo' }).click(); await p.locator('[data-k=nutiko]').waitFor();
    assert.equal(await p.locator('[data-k=preke]').inputValue(), V.preke, 'prekės antrą kartą rašyti nereikia');
    assert.deepEqual(svetimos, [], 'į tinklą – nieko'); p.removeAllListeners('request');
    await p.reload(); await p.locator('[data-k=preke]').waitFor(); assert.equal(await p.locator('[data-k=preke]').inputValue(), V.preke);
    await p.getByRole('button', { name: 'Išvalyti' }).click(); assert.equal(await p.locator('[data-k=preke]').inputValue(), ''); assert.ok(!(await p.evaluate(() => localStorage['atrama.v1'])).includes('Rūta'));
    assert.deepEqual(kls, []);
  }));
  console.log('Raštai: gerai');
} finally { await Promise.all(narsykles.map((n) => n.close())); srv.closeAllConnections(); srv.close(); }
