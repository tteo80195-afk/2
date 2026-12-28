// Sudurtiniai atvejai ir išbandymai rankoms tikroje naršyklėje: visi keliai iki pabaigos, rezultatas išlieka, kortelė „Šiandien“ ekrane keičiasi. Ribos puslapis – vienas ekranas.
import assert from 'node:assert/strict';
import { chromium, serveris } from './bendra.mjs';
import { ATVEJAI, visosPamokos } from '../turinys/index.js';
import { RANKOMS } from '../turinys/rankoms.js';
const { srv, url } = await serveris(), nar = await chromium.launch(), D = 864e5;
const B = (o = {}) => ({ versija: 1, testas: { kada: Date.now() - 5 * D, atsakymai: {}, aktualu: [] }, baigtos: Object.fromEntries(visosPamokos.slice(0, 4).map((p) => [p.id, { kada: Date.now() - 2 * D, kartai: 1 }])), ...o });
const naujas = async (w, h, bus) => { const p = await (await nar.newContext({ viewport: { width: w, height: h }, reducedMotion: 'reduce', locale: 'lt-LT' })).newPage(); p.setDefaultTimeout(15000); p.on('pageerror', (e) => { throw e; }); await p.addInitScript((x) => { localStorage['atrama.v1'] ??= x; }, JSON.stringify(bus)); await p.goto(url); return p; };
const bukle = (p) => p.evaluate(() => JSON.parse(localStorage['atrama.v1'])), eik = (p, a) => p.evaluate((x) => { location.hash = x; }, a), myg = (p, t) => p.getByRole('button', { name: t, exact: true }).click();
try {
  await Promise.all([
    (async () => { // kiekvienas atvejis: trumpiausias kelias iki kiekvienos pabaigos
      const p = await naujas(390, 844, B()); let n = 0;
      for (const a of ATVEJAI) { const keliai = {}, eile = [['pradzia', []]]; while (eile.length) { const [m, k] = eile.shift(); if (keliai[m]) continue; keliai[m] = k; for (const v of a.mazgai[m].v ?? []) eile.push([v.i, [...k, v.t]]); }
        for (const [m, k] of Object.entries(keliai)) { if (!a.mazgai[m].pabaiga) continue; await eik(p, '#/riba'); await p.locator('.riba').waitFor(); await eik(p, `#/atvejis/${a.id}`); await p.getByRole('heading', { name: a.v }).first().waitFor({ state: 'attached' }); for (const t of k) await p.locator('.var button').filter({ hasText: t }).first().click(); await p.getByText('Iš ko tai sudėta').waitFor(); assert.equal(await p.locator('.is-ko a').count(), 3); n++; }
        assert.ok((await bukle(p)).situacijos[a.id].rasta.length >= 5, a.id); }
      console.log(`Atvejai: ${n} pabaigų pasiekta`); assert.equal(n, ATVEJAI.flatMap((a) => Object.values(a.mazgai)).filter((m) => m.pabaiga).length); await eik(p, '#/'); await p.locator('.eiga3').waitFor(); assert.equal(await p.getByText('Savaitės atvejis').count(), 0, 'visi matyti – nebesiūlom'); })(),
    (async () => {
      const p = await naujas(390, 844, B({ situacijos: { 'atvejis-1': { kada: Date.now() - 2 * D, pabaiga: 'gera', kartai: 1, rasta: ['gera'] } } }));
      await p.getByText(RANKOMS[0].v).waitFor(); // šią savaitę atvejis jau buvo – siūlom rankas
      for (const [i, r] of RANKOMS.entries()) { await eik(p, `#/rankoms/${r.id}`); await myg(p, 'Įsidėmėjau. Padedu telefoną'); await p.locator('.laikm').waitFor(); await myg(p, 'Padaryta'); for (const [j, [k, geras]] of r.tikrink.entries()) { await p.getByRole('heading', { name: k }).waitFor(); await myg(p, (i === 0 && j === 1) !== geras ? 'Taip' : 'Ne'); } await p.getByText('Užtruko').waitFor(); }
      await p.getByRole('link', { name: 'Kiti išbandymai' }).click(); await p.locator('.r-k').first().waitFor(); assert.equal(await p.getByText('Verta pakartoti').count(), 1);
      await p.reload(); await p.locator('.r-k').first().waitFor(); const r = (await bukle(p)).rankos; assert.equal(Object.keys(r).length, 5); assert.deepEqual(r.sonas[0].ne, [1]); console.log('Rankoms: penki išbandymai, rezultatai išliko'); })(),
    (async () => { for (const [w, h] of [[390, 844], [360, 640]]) { const p = await naujas(w, h, B()); await eik(p, '#/riba'); await p.locator('.riba').waitFor(); await p.evaluate(() => document.fonts.ready); const x = await p.evaluate(() => document.querySelector('.riba').getBoundingClientRect().bottom - document.querySelector('.nav').getBoundingClientRect().top); assert.ok(x <= 0, `riba ${w}x${h}: ${Math.round(x)} px po meniu`); } console.log('Riba: vienas ekranas'); })(),
  ]);
} finally { await nar.close(); srv.closeAllConnections(); srv.close(); }
