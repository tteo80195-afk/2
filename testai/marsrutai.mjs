// Atidaro VISUS maršrutus, visas pamokas, situacijas ir korteles (ir kiekvieną šaką). Klaidų konsolėje – nė vienos, ekranas – netuščias.
// Naujas maršrutas js/app.js be įrašo čia – testas krenta: „#/spauda“ jau buvo tyliai lūžęs, o tą lapą žmogus spausdina krizei.
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { chromium, serveris } from './bendra.mjs';
import { RANKOMS } from '../turinys/rankoms.js';
import { visosPamokos, situacijos, kortelesKrizei, keliai, ATVEJAI } from '../turinys/index.js';
import { SRICIU_ID } from '../js/sritys.js';
import { rastai } from '../turinys/rastai.js';
const sakos = (v, kelias) => (v.sakos?.v ?? []).flatMap((s) => [[...kelias, s.id], ...sakos(s, [...kelias, s.id])]);
const M = { '': [''], sritys: [''], sritis: SRICIU_ID, kelias: keliai.map((k) => k.id), dabar: ['', ...kortelesKrizei.map((k) => k.id), ...kortelesKrizei.flatMap((k) => (k.sakos?.v ?? []).map((s) => `${k.id}.${s.id}`))],
  pazanga: [''], nustatymai: [''], pradzia: [''], pamoka: visosPamokos.map((p) => p.id), situacija: situacijos.map((s) => s.id), kartojimas: [''], rastai: ['', ...rastai.map((r) => r.id)], ritmas: [''], pratybos: [''], mano: [''],
  spauda: ['', 'seima'], seima: [''], paaiskink: keliai.map((k) => k.id), irodymas: [''], atvejis: ATVEJAI.map((x) => x.id), rankoms: ['', ...RANKOMS.map((x) => x.id)], riba: [''] };
const app = await readFile(new URL('../js/app.js', import.meta.url), 'utf8'), kodas = [...app.match(/const KELIAI = \{(.*)\};/)[1].matchAll(/(?:^|, )\s*'?(\w*)'?: \[(?:visi|dabar|pradzia),/g)].map((x) => x[1]);
assert.deepEqual([...kodas].sort(), Object.keys(M).sort(), 'maršrutai app.js ir teste skiriasi');
const adresai = Object.entries(M).flatMap(([k, ids]) => ids.map((id) => `#/${k}${id ? `/${id}` : ''}`)), { srv, url } = await serveris(), nar = await chromium.launch(), bedos = []; let n = 0;
const busena = { nauja: { versija: 1, testas: { kada: 1 } }, pilna: { versija: 1, testas: { kada: 1, atsakymai: {}, aktualu: [] }, baigtos: Object.fromEntries(visosPamokos.map((p) => [p.id, { kada: 1, kartai: 2 }])), situacijos: Object.fromEntries(situacijos.map((s) => [s.id, { kada: 1, pabaigos: [] }])), korteles: Object.fromEntries(visosPamokos.flatMap((p) => p.klausimai.map((_, i) => [`${p.id}.${i}`, { S: 1, D: 5, paskut: 1, kitas: 1, kartai: 1, klaidos: 0 }]))) } };
try {
  await Promise.all(Object.entries(busena).flatMap(([v, bus]) => [0, 1].map(async (d) => {
    const p = await (await nar.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' })).newPage(); p.setDefaultTimeout(6000); let kur = '';
    p.on('pageerror', (e) => bedos.push(`${v} ${kur}: ${e.message}`)); p.on('console', (m) => { if (['error', 'warning'].includes(m.type())) bedos.push(`${v} ${kur}: ${m.text()}`); }); p.on('dialog', (x) => x.dismiss());
    await p.addInitScript((x) => { if (location.protocol === 'http:') localStorage['atrama.v1'] ??= x; }, JSON.stringify(bus));
    for (const [i, a] of adresai.entries()) { if (i % 2 !== d) continue; kur = a;
      // Pusę maršrutų atveriam iš naujo (kaip nuoroda), pusę – einant programėle.
      if (i % 4 < 2) { await p.goto('about:blank'); await p.goto(url + a); } else await p.evaluate((h) => { location.hash = h; }, a);
      try { await p.waitForFunction(() => { const e = document.querySelector('main'); return e && e.textContent.trim().length > 20; }); await p.waitForTimeout(15); } catch { bedos.push(`${v} ${a}: tuščias ekranas`); continue; }
      const t = await p.evaluate(() => ({ nerasta: Boolean(document.querySelector('.nerasta')), undef: /undefined|NaN|\[object/.test(document.body.innerText) })); n++;
      if (t.nerasta) bedos.push(`${v} ${a}: „Tokio puslapio nėra“`); if (t.undef) bedos.push(`${v} ${a}: ekrane „undefined“ ar „NaN“`);
    }
  })));
  // Spaudos lape turi būti visos neslaptos kortelės ir kiekvienas jų žingsnis.
  const p = await nar.newPage(); await p.goto(`${url}#/spauda`); await p.locator('.sp-k').first().waitFor(); const visas = (await p.locator('main').innerText()).replace(/[\s\u2060]+/g, ' '), gr = (x) => x.replace(/\*\*/g, '').replace(/[\s\u2060]+/g, ' ');
  for (const k of kortelesKrizei.filter((x) => !x.slapta)) for (const z of k.atskirai ? k.atskirai.flatMap((x) => x.z) : k.z) if (!visas.includes(gr(z.d))) bedos.push(`spauda: trūksta „${k.v}“ – ${z.d}`);
  console.log(`Maršrutai: atidaryta ${n} (${adresai.length} adresų, dvi būsenos), bėdų ${bedos.length}`); if (bedos.length) console.log([...new Set(bedos)].slice(0, 40).join('\n')); assert.equal(bedos.length, 0);
} finally { await nar.close(); srv.closeAllConnections(); srv.close(); }
