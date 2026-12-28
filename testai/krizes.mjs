// Naujos krizių kortelės: telpa be slinkimo, 112 mygtukas nesiginča su sakiniu, „Greitai uždaryti“ tikrai uždaro.
import assert from 'node:assert/strict';
import { chromium, serveris } from './bendra.mjs';
import { kortelesKrizei } from '../turinys/index.js';
const { srv, url } = await serveris();
const nar = await chromium.launch(), out = process.argv[2];
try {
  await Promise.all([[360, 640], [390, 844], [1440, 900]].map(async ([width, height]) => {
    const c = await nar.newContext({ viewport: { width, height }, deviceScaleFactor: out ? 2 : 1, reducedMotion: 'reduce' }), p = await c.newPage();
    p.setDefaultTimeout(6000); const klaidos = []; p.on('pageerror', (e) => klaidos.push(e.message));
    const telpa = async (kur) => { await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(30); if (out) await p.screenshot({ path: `${out}/kr-${width}-${kur}.png` }); const per = await p.evaluate(() => document.documentElement.scrollHeight - innerHeight); assert.ok(per <= 1, `${width}x${height} ${kur}: netelpa ${per}px`); };
    const eik = async (id) => { await p.goto("about:blank"); await p.goto(`${url}#/dabar`); await p.locator('.sos-tinklas').first().waitFor(); await p.locator(`a[href="#/dabar/${id}"]`).first().click(); await p.locator('.krk .did').waitFor(); };
    const zingsniai = async (k, Z, kur) => { for (let i = 0; i < Z.length; i++) {
      assert.equal((await p.locator('.did').innerText()).replace(/\s+/g, ' '), Z[i].d);
      if (k.skambink) assert.equal(await p.locator('.krk-a a[href="tel:112"]').count(), Z[i].palauk ? 0 : 1, `${k.id} ${i + 1}`);
      for (const t of Z[i].tel ?? []) assert.ok(await p.locator(`a[href="tel:${t.nr}"]`).isVisible());
      await telpa(`${kur}-${i + 1}`); if (i < Z.length - 1) await p.getByRole('button', { name: 'Toliau' }).click();
    } };
    for (const id of ['dujos', 'smalkes', 'radinys', 'gaisras', 'skesta', 'srove', 'nuodai', 'namai', 'galva', 'luzis', 'perkaito', 'susalo', 'gyvate', 'avarija', 'dingo']) { const k = kortelesKrizei.find((x) => x.id === id); await eik(id); await zingsniai(k, k.z, id); }
    const sunku = kortelesKrizei.find((x) => x.id === 'sunku');
    for (const s of sunku.sakos.v) { await eik('sunku'); await telpa('sunku'); await p.locator('.saka', { hasText: s.v }).click(); await zingsniai(sunku, s.z, s.id); }
    const vaikas = kortelesKrizei.find((x) => x.id === 'vaikas');
    for (const s of vaikas.sakos.v) { await eik('vaikas'); await telpa('vaikas'); await p.locator('.saka', { hasText: s.v }).click();
      const vietos = new Set(); for (let i = 0; i < s.z.length; i++) { const r = await p.locator('.krk-a .du .pag').boundingBox(); vietos.add([r.x, r.y, r.width].map(Math.round).join()); assert.match((await p.locator('.is-kur').innerText()).replace(/\u2060/g, ''), /^Pagal: .+ · \d{4}-\d\d-\d\d/); await telpa(`${s.id}-${i + 1}`); if (i < s.z.length - 1) await p.locator('.krk-a .du .pag').click(); }
      assert.equal(vietos.size, 1, `„Toliau“ šokinėja: ${[...vietos]}`);
      await p.getByRole('button', { name: 'Kartoti' }).click(); assert.equal((await p.locator('.did').innerText()).replace(/\s+/g, ' '), s.z[3].d); }
    // Ritmas: skaičiuoja, vibruoja, perėjus į kitą žingsnį nenutrūksta. Be lietuviško balso kortelė tyli ir apie tai nekalba: paaiškinta nustatymuose.
    await p.evaluate(() => { window.vib = 0; navigator.vibrate = () => { window.vib++; return true; }; window.sakyta = []; });
    await p.locator('.ritmas').click(); await p.waitForFunction(() => Number(document.querySelector('.ritmas i').textContent) >= 3); assert.ok(await p.evaluate(() => window.vib) >= 3);
    await p.getByRole('button', { name: 'Toliau' }).click(); assert.ok(await p.locator('.ritmas.eina').isVisible()); await p.locator('.ritmas').click();
    assert.doesNotMatch(await p.locator('main').innerText(), /ietuviško balso/);
    // „Visi žingsniai“ – jokio skambučio viduje
    await eik('dujos'); await p.getByRole('button', { name: 'Visi žingsniai' }).click(); assert.equal(await p.locator('.krk-a a[href="tel:112"]').count(), 0); if (out) await p.screenshot({ path: `${out}/kr-${width}-dujos-visi.png`, fullPage: true });
    // Greitai uždaryti ir „atgal“
    await p.goto(`${url}#/dabar`); await p.evaluate(async () => { const { tuscia, pakeisk } = await import('./js/busena.js'); pakeisk({ ...tuscia(), testas: { kada: Date.now() } }); });
    await p.reload(); await p.locator('.paieska').fill('smurtas'); await p.locator('.rad-kr a').first().click(); await p.locator('.uzdaryk').waitFor();
    assert.equal(new URL(p.url()).hash, '#/dabar'); assert.doesNotMatch(await p.title(), /Bijau/);
    await p.getByRole('button', { name: 'Toliau' }).click(); await p.getByRole('button', { name: 'Greitai uždaryti' }).click();
    await p.waitForTimeout(300); assert.equal(new URL(p.url()).hash, '#/sritys'); await p.locator('h1').first().waitFor();
    for (let i = 0; i < 3; i++) { await p.goBack().catch(() => {}); await p.waitForTimeout(120); assert.equal(await p.locator('.uzdaryk').count(), 0, 'atgal grąžina kortelę'); if (await p.locator('.paieska').count()) assert.equal(await p.locator('.paieska').inputValue(), ''); if (p.url() === 'about:blank') break; }
    assert.deepEqual(klaidos, []); await c.close();
  }));
  console.log('Krizių kortelės: gerai');
} finally { await nar.close(); srv.closeAllConnections(); srv.close(); }
