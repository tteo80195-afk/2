// „Didelės“ raidės krizės kortelėse: telpa, žodžiai nelūžta per vidurį, data nenukirsta, o raidės tikrai didesnės nei įprastos.
import assert from 'node:assert/strict';
import { chromium, serveris } from './bendra.mjs';
import { kortelesKrizei } from '../turinys/index.js';
const { srv, url } = await serveris(), nar = await chromium.launch(), out = process.argv[2], did = {};
const adresai = kortelesKrizei.filter((k) => !k.slapta).flatMap((k) => (k.id === 'vaikas' ? k.sakos.v.map((s) => [`vaikas.${s.id}`, s.z.length]) : k.sakos ? [] : [[k.id, k.z.length]]));
try {
  await Promise.all(['vidutinis', 'didelis', 'didziausias'].flatMap((sr) => [[390, 844], [360, 640]].map(async ([width, height]) => {
    const p = await (await nar.newContext({ viewport: { width, height }, reducedMotion: 'reduce' })).newPage(), bl = []; p.setDefaultTimeout(6000); let sum = 0, pies = 0, n = 0;
    await p.addInitScript((sriftas) => { localStorage['atrama.v1'] ??= JSON.stringify({ versija: 1, testas: { kada: 1 }, nustatymai: { sriftas } }); }, sr); await p.goto(url); await p.evaluate(() => document.fonts.ready);
    for (const [a, kiek] of adresai) {
      await p.evaluate((h) => { location.hash = h; }, `#/dabar/${a}`); await p.waitForFunction((h) => location.hash === h && document.querySelector('.krk .did'), `#/dabar/${a}`);
      for (let i = 0; i < kiek; i++) {
        const m = await p.evaluate(() => {
          const luzta = (e) => { const t = document.createTreeWalker(e, NodeFilter.SHOW_TEXT), r = document.createRange(), x = []; for (let q; (q = t.nextNode());) for (const z of q.data.matchAll(/[\p{L}]+/gu)) { r.setStart(q, z.index); r.setEnd(q, z.index + z[0].length); if (new Set([...r.getClientRects()].map((c) => Math.round(c.top))).size > 1) x.push(z[0]); } return x; };
          const s = document.querySelector('.is-kur'), pv = document.querySelector('.krk-t>.pies');
          return { per: document.documentElement.scrollHeight - innerHeight, l: [...document.querySelectorAll('.krk h1,.krk .did,.krk .pap')].flatMap(luzta), kirpta: s && s.scrollWidth > s.clientWidth + 1 ? s.textContent : '', d: parseFloat(getComputedStyle(document.querySelector('.did')).fontSize), pies: Boolean(pv && pv.getBoundingClientRect().height > 40) };
        });
        n++; sum += m.d; pies += m.pies; if (m.per > 0) bl.push(`${a} ${i + 1}: netelpa ${m.per}`); if (m.l.length) bl.push(`${a} ${i + 1}: lūžta ${m.l}`); if (m.kirpta) bl.push(`${a} ${i + 1}: nukirsta „${m.kirpta}“`);
        if (out) await p.screenshot({ path: `${out}/${sr}-${width}-${a}-${i + 1}.png` });
        if (i < kiek - 1) await p.evaluate(() => [...document.querySelectorAll('.krk-a .pag')].at(-1).click());
      }
    }
    did[`${sr}${width}`] = sum / n; console.log(`${width}x${height} ${sr}: ${n} žingsnių, antraštė vidutiniškai ${(sum / n).toFixed(1)} px, su piešiniu ${pies}, bėdų ${bl.length}`); if (bl.length) { console.log([...new Set(bl)].slice(0, 25).join('\n')); process.exitCode = 1; }
  })));
  assert.ok(did.didziausias390 > did.didelis390 * 1.03, '„Didžiausios“ turi būti dar didesnės'); assert.ok(did.didelis390 > did.vidutinis390 * 1.05, '„Didelės“ turi būti didesnės');
} finally { await nar.close(); srv.closeAllConnections(); srv.close(); }
