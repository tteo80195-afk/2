// Pamokos pabaiga: „Padariau“, „Vakare primink“ ir šaltinių eilutė matosi be slinkimo visose pamokose.
import assert from 'node:assert/strict';
import { chromium, serveris } from './bendra.mjs';
import { pamokos } from '../turinys/index.js';
const { srv, url } = await serveris(), nar = await chromium.launch(), out = process.argv[2];
try {
  await Promise.all([[390, 844], [360, 640]].flatMap((d) => [0, 1].map((n) => [d, n])).map(async ([[width, height], n]) => {
    const p = await nar.newPage({ viewport: { width, height }, reducedMotion: 'reduce', deviceScaleFactor: out ? 2 : 1 }), blogai = []; p.setDefaultTimeout(6000);
    await p.addInitScript(() => { localStorage['atrama.v1'] = JSON.stringify({ versija: 1, testas: { kada: 1 } }); }); await p.goto(url); await p.locator('h1').first().waitFor();
    for (const x of pamokos.filter((_, i) => i % 2 === n)) {
      await p.evaluate(async ([id, i]) => { const { zymekZingsni } = await import('./js/busena.js'); zymekZingsni(id, i); location.hash = `#/pamoka/${id}`; }, [x.id, x.zingsniai.length - 1]);
      await p.locator('.grot-a .pag').waitFor({ state: 'attached' });
      await p.evaluate(() => { const g = document.querySelector('.grot-t'); ([...g.querySelectorAll('.var button,.tn button')].at(-1) ?? [...g.querySelectorAll('button')].find((b) => /^(Tikrinu|Spėju)$/.test(b.textContent)))?.click(); document.querySelector('.grot-a .pag').click(); }); await p.locator('.darbas').waitFor(); await p.waitForTimeout(40);
      const m = await p.evaluate(() => { const riba = Math.min(innerHeight, document.querySelector('.grot-a').getBoundingClientRect().top); return { m: [...document.querySelectorAll('.darbas button')].map((e) => Math.round(riba - e.getBoundingClientRect().bottom)), s: Math.round(riba - document.querySelector('.salt-d summary').getBoundingClientRect().bottom) }; });
      if (m.m.length !== 2 || m.m.some((v) => v < 0) || m.s < 0) blogai.push(`${x.id}: mygtukai ${m.m}, šaltiniai ${m.s}`);
      if (out && ['pinigai-1', 'teises-3', 'pagalba-8'].includes(x.id)) await p.screenshot({ path: `${out}/pab-${width}-${x.id}.png` });
      await p.evaluate(() => { location.hash = '#/sritys'; }); await p.locator('.paieska').waitFor();
    }
    if (blogai.length) console.log(`${width}x${height}: ${blogai.length} netelpa\n ${blogai.join('\n ')}`); assert.equal(blogai.length, 0);
  }));
  console.log('Pamokų pabaigos: telpa visos');
} finally { await nar.close(); srv.closeAllConnections(); srv.close(); }
