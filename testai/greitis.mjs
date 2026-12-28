// Pirmas atidarymas pigiu telefonu: lėtas 4G (1,6 Mb/s, 150 ms) ir keturis kartus lėtesnis procesorius.
import assert from 'node:assert/strict';
import { chromium, serveris } from './bendra.mjs';
const { srv, url } = await serveris(), adresas = url.replace('?be-sw', '');
const nar = await chromium.launch();
async function matuok(kelias, laukiam) {
  const c = await nar.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }), p = await c.newPage(), cdp = await c.newCDPSession(p);
  await cdp.send('Network.enable'); await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: 150, downloadThroughput: 1.6e6 / 8, uploadThroughput: 750e3 / 8 }); await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
  let n = 0, kb = 0; p.on('response', () => n++); cdp.on('Network.loadingFinished', (e) => { kb += e.encodedDataLength / 1024; });
  const t0 = Date.now(); await p.goto(adresas + kelias, { waitUntil: 'commit' });
  await p.locator(laukiam).first().waitFor({ timeout: 20000 }); const t = Date.now() - t0, uzkl = n, k = Math.round(kb);
  const fcp = await p.evaluate(() => performance.getEntriesByName('first-contentful-paint')[0]?.startTime);
  await c.close(); return { fcp: Math.round(fcp), t, uzkl, kb: k };
}
try {
  const a = await matuok('', 'text=Pradedam'), k = await matuok('#/dabar/kraujas', '.krk .did');
  console.log('Pirmas atidarymas', a, '\nNuoroda į krizės kortelę', k);
  assert.ok(a.fcp <= 1500, `pirmas vaizdas po ${a.fcp} ms`); assert.ok(a.t <= 3000, `„Pradedam“ po ${a.t} ms`); assert.ok(k.fcp <= 1500 && k.t <= 4000, `kortelė po ${k.t} ms`);
  console.log('Greitis: gerai');
} finally { await nar.close(); srv.closeAllConnections(); srv.close(); }
