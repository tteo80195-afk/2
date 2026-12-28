// „Paaiškink draugui“: abu keliai nuo klausimo iki išvados. Rašau, lyginu, žymiu, grįžtu taisyti; po perkrovimo viskas likę.
import assert from 'node:assert/strict';
import { chromium, serveris } from './bendra.mjs';
import { PAAISKINK } from '../turinys/paaiskink.js';
import { keliai } from '../turinys/index.js';
const { srv, url } = await serveris(), nar = await chromium.launch(), out = process.argv[2];
try {
  for (const [width, height] of [[390, 844], [1440, 900], [320, 568]]) {
    const c = await nar.newContext({ viewport: { width, height }, reducedMotion: 'reduce', deviceScaleFactor: out ? 2 : 1 }), p = await c.newPage(), klaidos = []; p.setDefaultTimeout(8000);
    p.on('pageerror', (e) => klaidos.push(e.message)); const foto = (v) => out && p.screenshot({ path: `${out}/pd-${width}-${v}.png` });
    await p.addInitScript(() => { localStorage['atrama.v1'] ??= JSON.stringify({ versija: 1, testas: { kada: 1 } }); });
    for (const k of keliai) {
      // Paskutinės kelio pamokos gale kviečia pats kelias.
      const gal = k.pamokos.at(-1); await p.goto(url); await p.evaluate(async ([id, i, kiti]) => { const { b, zymekZingsni } = await import('./js/busena.js'); for (const x of kiti) b.baigtos[x] = { kada: Date.now() - 864e5, kartai: 1 }; zymekZingsni(id, i); location.hash = `#/pamoka/${id}`; }, [gal.id, gal.zingsniai.length - 1, k.pamokos.slice(0, -1).map((x) => x.id)]);
      await p.locator('.grot-a .pag').waitFor({ state: 'attached' }); await p.evaluate(() => { document.querySelector('.grot-t .var button, .grot-t .tn button')?.click(); [...document.querySelectorAll('.grot-t button')].find((b) => /^Tikrinu$/.test(b.textContent))?.click(); document.querySelector('.grot-a .pag').click(); });
      await foto(`${k.id}-galas`); await p.getByRole('link', { name: 'Paaiškink draugui' }).click(); await p.waitForURL(/#\/paaiskink\//);
      const kl = PAAISKINK[k.id], viso = kl.reduce((s, q) => s + q.m.length, 0);
      await p.goto(`${url}#/kelias/${k.id}`); await p.reload(); await p.getByRole('link', { name: 'Pabandyti' }).click();
      for (let i = 0; i < kl.length; i++) {
        await p.getByRole('heading', { name: kl[i].k.slice(0, 30) }).waitFor();
        const lyg = p.getByRole('button', { name: 'Palyginti su pavyzdžiu' }); assert.ok(await lyg.isDisabled(), 'tuščio nelygina');
        if (!i) await foto(`${k.id}-klausimas`);
        if (i === 2) await p.getByRole('button', { name: 'Paaiškinau balsu' }).click(); // trečią – garsiai
        else {
          await p.getByLabel('Tavo paaiškinimas').fill(`Mano žodžiai ${i} <b>ne kodas</b>`); await lyg.click(); await p.getByText(`Mano žodžiai ${i} <b>ne kodas</b>`).waitFor();
          if (!i) { await p.getByRole('button', { name: 'Pataisyti savo atsakymą' }).click(); assert.match(await p.getByLabel('Tavo paaiškinimas').inputValue(), /^Mano žodžiai/); await lyg.click(); }
        }
        assert.equal(await p.locator('.pd-m input').count(), kl[i].m.length); await p.locator('.pd-m input').first().check();
        if (!i) await foto(`${k.id}-greta`);
        await p.locator('.grot-a .pag').click();
      }
      await p.getByRole('heading', { name: `Paminėjai 3 iš ${viso}` }).waitFor(); assert.equal(await p.locator('.pd-liko a').count(), viso - 3); await foto(`${k.id}-isvada`);
      assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'nieko nekyšo į šoną');
      await p.reload(); await p.getByRole('heading', { name: `Paminėjai 3 iš ${viso}` }).waitFor();
      await p.locator('.pd-liko a').first().click(); await p.waitForURL(/#\/pamoka\//);
      await p.goto(`${url}#/kelias/${k.id}`); await p.getByText(`Paminėjai 3 iš ${viso}.`).waitFor(); await foto(`${k.id}-kelias`);
    }
    assert.deepEqual(klaidos, []); await c.close();
  }
  console.log('Paaiškink draugui: abu keliai, trys dydžiai – gerai');
} finally { await nar.close(); srv.closeAllConnections(); srv.close(); }
