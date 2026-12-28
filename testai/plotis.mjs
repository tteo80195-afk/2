// 320 px ekrane niekas neslenka į šoną: visos raidžių ir temos poros, visi pagrindiniai ekranai, ir robotas, kuris spaudinėja bet ką.
// node testai/plotis.mjs [plotis]   ROBOTAS=60 – daugiau paspaudimų
import assert from 'node:assert/strict';
import { chromium, serveris } from './bendra.mjs';
import { visosPamokos, situacijos, keliai } from '../turinys/index.js';
import { SRICIU_ID } from '../js/sritys.js';
const W = Number(process.argv[2]) || 320, KIEK = Number(process.env.ROBOTAS) || 22, D = 86400000, now = Date.now();
const { srv, url } = await serveris(), nar = await chromium.launch(), bedos = new Set(); let n = 0;
const kort = (kitas) => ({ S: 1, D: 5, paskut: now - 3 * D, kitas, kartai: 1, klaidos: 0 });
const T = { kada: now - 4 * D, atsakymai: {}, aktualu: [] }, visos = (l) => Object.fromEntries(l.map((p, i) => [p.id, { kada: now - (i % 9 + 1) * D, kartai: 1 }]));
const BUSENOS = {
  nauja: {},
  trys: { testas: T, baigtos: visos(visosPamokos.slice(0, 3)), korteles: { 'pagalba-1.0': kort(now - 1), 'pagalba-1.1': kort(now - 1) }, darbai: { 'pagalba-1': { kada: now - D, b: 'vakare' } }, dienos: { '2026-12-27': 700 } },
  pilna: { testas: T, baigtos: visos(visosPamokos), situacijos: visos(situacijos), korteles: Object.fromEntries(visosPamokos.flatMap((p, i) => p.klausimai.map((_, j) => [`${p.id}.${j}`, kort(now + (i % 30) * D)]))), issukiai: [{ id: 'i-pag-1', kada: now - 9 * D, pastaba: 'Defibriliatorius kabo prie įėjimo į prekybos centrą, už žalios durelės' }], mano: { v1: 'Konstantinas Aleksandravičius-Paliepsnis', t1: '+37060000000' } },
};
const KELIAI = ['', 'pradzia', 'nustatymai', 'sritys', 'pazanga', 'dabar', 'kartojimas', 'rastai', 'ritmas', 'pratybos', 'mano', 'seima', 'irodymas', 'rankoms', 'riba', ...keliai.map((k) => `kelias/${k.id}`), ...SRICIU_ID.map((s) => `sritis/${s}`)];
const matuok = (p) => p.evaluate(() => { const w = innerWidth, d = document.scrollingElement, plotis = Math.max(d.scrollWidth, document.body.scrollWidth); scrollTo(60, scrollY); const x = scrollX; scrollTo(0, scrollY); if (plotis <= w && !x) return null;
  return `+${plotis - w}px (slenka ${x}) ` + [...document.querySelectorAll('body *')].filter((e) => e.getBoundingClientRect().right > w + 1).slice(-3).map((e) => `${e.tagName.toLowerCase()}.${String(e.className?.baseVal ?? e.className).slice(0, 24)}„${e.textContent.slice(0, 26)}“`).join(' | '); });
const darbai = ['vidutinis', 'didelis', 'didziausias'].flatMap((s) => ['sviesi', 'tamsi', 'auto'].flatMap((t) => Object.keys(BUSENOS).map((v) => [s, t, v])));
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const vienas = async ([sriftas, tema, v]) => {
  const k = await nar.newContext({ viewport: { width: W, height: 568 }, colorScheme: tema === 'auto' ? 'dark' : 'light', reducedMotion: 'reduce', locale: 'lt-LT' }), p = await k.newPage(); p.setDefaultTimeout(15000);
  p.on('dialog', (x) => x.dismiss()); p.on('pageerror', (e) => bedos.add(`${zyma}: ${e.message}`)); const zyma = `${sriftas}/${tema}/${v}`;
  await p.addInitScript((x) => { print = () => {}; localStorage['atrama.v1'] ??= x; }, JSON.stringify({ versija: 1, ...BUSENOS[v], nustatymai: { tema, sriftas } }));
  await p.goto(url); await p.locator('main').first().waitFor(); await p.evaluate(() => document.fonts.ready);
  const ziurek = async (kur) => { n++; const b = await matuok(p); if (b) bedos.add(`${zyma} ${kur}: ${b}`); };
  for (const a of KELIAI) {
    await p.evaluate((h) => { location.hash = h; }, `#/${a}`); await p.waitForTimeout(45); await ziurek(`#/${a}`);
    if (!['', 'pradzia', 'nustatymai', 'pazanga', 'mano', 'rankoms'].includes(a)) continue;
    let pask = '';
    for (let i = 0; i < KIEK; i++) { // robotas: raidžių ir temos nekeičia, nes porą tikrinam šią
      pask = await p.evaluate((r) => { const m = [...document.querySelectorAll('button,summary,input[type=checkbox],a[href^="#"]')].filter((e) => e.offsetParent && !e.disabled && !e.closest('.nav') && !/Ištrinti|Šviesi|Tamsi|Kaip telefone|Automat|^Aa$|Vidutin|Dideli|Didžiaus|Įprast/.test(e.textContent)); const e = m[Math.floor(r * m.length)]; e?.click(); return (e?.textContent || e?.getAttribute('aria-label') || '').slice(0, 30); }, rnd());
      await p.waitForTimeout(25); await ziurek(`#/${a} → „${pask}“ (${await p.evaluate(() => location.hash)})`);
    }
  }
  await k.close();
};
try { await Promise.all([0, 1, 2, 3].map(async () => { for (let d; (d = darbai.shift());) await vienas(d); })); } finally { await nar.close(); srv.closeAllConnections(); srv.close(); }
console.log(`Plotis ${W}: ${n} vaizdų, bėdų ${bedos.size}`); for (const b of [...bedos].slice(0, 40)) console.log(' -', b);
assert.equal(bedos.size, 0);
