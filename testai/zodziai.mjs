// Ar kortelių pavadinimai mažame telefone nelūžta per žodžio vidurį: sąraše ir paieškoje, visais raidžių dydžiais.
import assert from 'node:assert/strict';
import { chromium, serveris } from './bendra.mjs';
import { kortelesKrizei } from '../turinys/index.js';
const { srv, url } = await serveris(), nar = await chromium.launch(); let bedos = 0, n = 0;
const luzta = (p, rink) => p.evaluate((rink) => [...document.querySelectorAll(rink)].flatMap((el) => { const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), b = []; for (let t; (t = w.nextNode());) for (const m of t.data.matchAll(/[\p{L}\d]+/gu)) { const r = document.createRange(); r.setStart(t, m.index); r.setEnd(t, m.index + m[0].length); const y = new Set([...r.getClientRects()].map((x) => Math.round(x.top))); if (y.size > 1) b.push(m[0]); } if (el.scrollWidth > el.clientWidth + 1) b.push(`išlipa: ${el.innerText.slice(0, 30)}`); return b; }), rink);
try {
  await Promise.all([[320, 568], [360, 640], [390, 844]].flatMap((d) => ['vidutinis', 'didelis', 'didziausias'].map(async (sriftas) => {
    const p = await (await nar.newContext({ viewport: { width: d[0], height: d[1] }, reducedMotion: 'reduce' })).newPage(); p.setDefaultTimeout(15000);
    await p.addInitScript((s) => { localStorage['atrama.v1'] = JSON.stringify({ versija: 1, testas: { kada: 1 }, nustatymai: { sriftas: s } }); }, sriftas);
    const zyma = `${d.join('x')} ${sriftas}`, sakyk = (kur, b) => { if (b.length) { bedos++; console.log(`${zyma} ${kur}: ${[...new Set(b)].join(', ')}`); } };
    await p.goto(`${url}#/dabar`); await p.locator('.sos-tinklas').first().waitFor(); await p.evaluate(() => document.fonts.ready); sakyk('sąrašas', await luzta(p, '.sos-tinklas a span'));
    for (const k of kortelesKrizei) { await p.locator('.paieska').fill(k.v); await p.locator(`.rad-kr a[href="#/dabar/${k.id}"]`).waitFor(); sakyk(k.id, await luzta(p, '.rad-kr a')); n++; }
  })));
} finally { await nar.close(); srv.closeAllConnections?.(); srv.close(); }
console.log(`Žodžiai: patikrinta ${n}, bėdų ${bedos}`); assert.equal(bedos, 0);
