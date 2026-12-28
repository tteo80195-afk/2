// Oro pavojaus kortelė: ≤3 paspaudimai iki veiksmo, viskas telpa be slinkimo, veikia be ryšio.
import assert from 'node:assert/strict';
import { chromium, serveris } from './bendra.mjs';
import { kortelePagal } from '../turinys/index.js';
const { srv, url } = await serveris();
const nar = await chromium.launch(), out = process.argv[2];
const dydziai = [[360, 640], [390, 844], [1440, 900], [320, 568]];
try {
  await Promise.all(dydziai.map(async ([width, height]) => {
    const c = await nar.newContext({ viewport: { width, height }, deviceScaleFactor: out ? 2 : 1, reducedMotion: 'reduce' }), p = await c.newPage();
    p.setDefaultTimeout(6000); const klaidos = []; p.on('pageerror', (e) => klaidos.push(e.message));
    const telpa = async (kur) => { await p.locator('.krk .did').waitFor(); await p.evaluate(() => document.fonts.ready); const per = await p.evaluate(() => Math.max(document.documentElement.scrollHeight - innerHeight, document.documentElement.scrollWidth - innerWidth)); if (out) await p.screenshot({ path: `${out}/oro-${width}-${kur}.png` }); if (height >= 640) assert.ok(per <= 1, `${width}x${height} ${kur}: netelpa ${per}px`); else if (per > 1) console.log(`${width}x${height} ${kur}: ${per}px žemiau`); };
    await p.goto(`${url}#/dabar`);
    const pradeti = async () => { await p.goto(`${url}#/dabar`); await p.locator('a[href="#/dabar/sirena"]').first().click(); await p.locator('.sakos').waitFor(); };
    const zingsniai = async (sak, kur) => { for (let i = 0; i < sak.z.length; i++) { assert.equal((await p.locator('.did').innerText()).replace(/\s+/g, ' '), sak.z[i].d); await telpa(`${kur}-${i + 1}`); if (i < sak.z.length - 1) await p.getByRole('button', { name: 'Toliau' }).click(); } };
    const rink = (v) => p.locator('.saka').filter({ has: p.locator('b', { hasText: new RegExp(`^${v}$`) }) }).click();
    const k = kortelePagal('sirena');
    for (const s of k.sakos.v.filter((x) => !x.nerodyk)) {
      await pradeti(); await telpa('spalva');
      await rink(s.v); // 2 paspaudimas
      if (s.z) { await zingsniai(s, s.id); continue; }
      await telpa('kur');
      for (const [i, v] of s.sakos.v.entries()) { if (i) { await pradeti(); await rink(s.v); } await rink(v.v); /* 3 */ await zingsniai(v, `${s.id}-${v.id}`); }
    }
    await pradeti(); await p.getByRole('button', { name: 'Kaukia sirena, o žinutės nėra' }).click(); assert.match(await p.locator('.did').innerText(), /LRT/); await p.getByRole('button', { name: 'Oro pavojus arba sprogimai' }).click(); assert.match(await p.locator('.did').innerText(), /Kur esi/);
    await p.getByRole('button', { name: 'Atgal, pasirinkti kitaip' }).click(); assert.match(await p.locator('.did').innerText(), /LRT/); await p.getByRole('button', { name: 'Atgal, pasirinkti kitaip' }).click(); assert.equal(await p.locator('.did').innerText(), 'Kokia spalva?');
    assert.deepEqual(klaidos, []); await c.close();
  }));
  console.log('Oro pavojus: gerai');
} finally { await nar.close(); srv.closeAllConnections(); srv.close(); }
