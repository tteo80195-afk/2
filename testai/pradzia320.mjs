// Pradžia siaurame telefone: kiekviename žingsnyje spaudžiam „Aa“ per visus tris dydžius. Niekas neslenka į šoną.
import assert from 'node:assert/strict';
import { chromium, serveris } from './bendra.mjs';
const { srv, url } = await serveris(), nar = await chromium.launch(), bedos = []; let n = 0, baige = 0;
const matuok = (p) => p.evaluate(() => { const w = innerWidth, d = document.scrollingElement; scrollTo(60, scrollY); const x = scrollX; scrollTo(0, scrollY); return d.scrollWidth > w || x ? `+${d.scrollWidth - w} px: ${[...document.querySelectorAll('main *')].filter((e) => !e.closest('svg') && e.getBoundingClientRect().right > w + 1).slice(-2).map((e) => `${e.tagName}.${e.className} „${e.textContent.slice(0, 24)}“`).join(' | ')}` : null; });
try {
  await Promise.all([320, 360].flatMap((W) => ['light', 'dark'].flatMap((colorScheme) => [0, 1, 2].map(async (ats) => {
    const p = await (await nar.newContext({ viewport: { width: W, height: 568 }, colorScheme, locale: 'lt-LT' })).newPage(); p.setDefaultTimeout(15000); p.on('pageerror', (e) => bedos.push(e.message));
    await p.goto(`${url}#/pradzia`); await p.locator('main').waitFor(); await p.evaluate(() => document.fonts.ready); let aa = 0;
    for (let z = 0; z < 30; z++) {
      for (let k = 0; k < 3; k++) {
        const s = await p.evaluate(() => document.documentElement.dataset.sriftas), b = await matuok(p); n++; if (b) bedos.push(`${W} ${colorScheme} ${s} žingsnis ${z}: ${b}`);
        aa += await p.evaluate(() => { const m = document.querySelector('.raides'); if (m) { m.click(); return 1; } const r = document.documentElement, d = ['vidutinis', 'didelis', 'didziausias']; r.dataset.sriftas = d[(d.indexOf(r.dataset.sriftas) + 1) % 3]; return 0; });
        await p.waitForTimeout(60);
      }
      if (!(await p.evaluate(() => location.hash)).startsWith('#/pradzia')) break;
      await p.evaluate((a) => { const g = [...document.querySelectorAll('main button:not([disabled]):not(.raides),main a.pag')].filter((e) => e.offsetParent), pag = g.filter((e) => e.matches('.pag')), var_ = g.filter((e) => e.closest('.var,.pasir') && e.getAttribute('aria-pressed') !== 'true'); (var_.length && !pag.length ? var_[a % var_.length] : pag[0] ?? var_[0] ?? g.at(-1))?.click(); }, ats);
      await p.waitForTimeout(120);
    }
    assert.ok(aa >= 3, '„Aa“ nerasta'); const h = await p.evaluate(() => location.hash + ' ' + document.querySelector('main').innerText.slice(0, 160).replace(/\n+/g, ' / ')); if (h.startsWith('#/pradzia')) console.log('   liko:', W, colorScheme, ats, h); if (!h.startsWith('#/pradzia')) baige++;
  }))));
} finally { await nar.close(); srv.closeAllConnections(); srv.close(); }
console.log(`Pradžia: ${n} vaizdų, iki pabaigos nuėjo ${baige} iš 12, bėdų ${bedos.length}`); for (const b of [...new Set(bedos)].slice(0, 20)) console.log(' -', b); assert.equal(bedos.length, 0); assert.equal(baige, 12);
