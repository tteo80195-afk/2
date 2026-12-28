// Naršyklėje: „Vakare primink“ → kortelė yra → kitą dieną klausia vieną kartą → paskui tyli.
import assert from 'node:assert/strict';
import { chromium, serveris } from './bendra.mjs';
const { srv, url } = await serveris();
const nar = await chromium.launch(), out = process.argv[2];
try {
  const p = await (await nar.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: out ? 2 : 1, reducedMotion: 'reduce' })).newPage();
  p.setDefaultTimeout(6000);
  const klaidos = []; p.on('pageerror', (e) => klaidos.push(e.message));
  const T = new Date(2026, 11, 28, 15, 0).getTime(), D = 864e5;
  const foto = (v) => out && p.screenshot({ path: `${out}/${v}.png`, fullPage: true });
  await p.clock.install({ time: T });
  await p.goto(url);
  await p.evaluate(async (T) => { const { tuscia, pakeisk } = await import('./js/busena.js'); pakeisk({ ...tuscia(), testas: { kada: T }, pradzia: T, planas: ['teises-1'] }); }, T);
  await p.goto(`${url}#/pamoka/teises-1`); await p.reload();
  for (let i = 0; i < 40 && !(await p.locator('.darbas').count()); i++) {
    const tol = p.getByRole('button', { name: /^(Toliau|Pirmyn)$/ });
    if (await tol.count() && await tol.isVisible() && await tol.isEnabled()) await tol.click();
    else await p.locator('.grot-t button:not([disabled]):visible').first().click();
    await p.clock.runFor(400);
  }
  await foto('pabaiga');
  await p.getByRole('button', { name: 'Vakare primink' }).click();
  await foto('pabaiga-vakare');
  const diena = async (n, val = 0) => { await p.clock.setSystemTime(T + n * D + val * 36e5); await p.goto(`${url}#/`); await p.reload(); await p.locator('.plakatas').waitFor(); };
  await diena(0, 5); assert.equal(await p.getByText('Prašei priminti').count(), 1, 'tą patį vakarą kortelė yra'); await foto('vakare');
  await diena(1); assert.equal(await p.getByText('Na, ar pavyko?').count(), 1, 'kitą dieną klausia'); await foto('rytoj');
  await diena(1, 1); assert.equal(await p.getByText('Na, ar pavyko?').count(), 0, 'tik vieną kartą');
  await diena(2); assert.equal(await p.locator('.siandien .darbas').count(), 0, 'dar po dienos tyli');
  // „Padariau“ iš karto užbaigia
  await p.evaluate(async (k) => { (await import('./js/busena.js')).pazymekDarba('teises-1', 'vakare', k); }, T + 2 * D);
  await diena(2, 1); await p.locator('.siandien .darbas').getByRole('button', { name: 'Padariau' }).click();
  await diena(2, 2); assert.equal(await p.locator('.siandien .darbas').count(), 0, 'padaryta – kortelės nebėra');
  assert.deepEqual(klaidos, []);
  console.log('Dienos darbas: gerai');
} finally { await nar.close(); srv.closeAllConnections(); srv.close(); }
