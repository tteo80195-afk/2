// Gaivinimo ritmas (tikri paspaudimai pele ir tarpo klavišu) ir šeimos pratybos.
import assert from 'node:assert/strict';
import { chromium, serveris } from './bendra.mjs';
const { srv, url } = await serveris(), nar = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] }), out = process.argv[2];
const garsai = () => { globalThis.garsu = 0; const A = AudioContext.prototype, c = A.createOscillator; A.createOscillator = function () { globalThis.garsu++; return c.call(this); }; };
const naujas = async (width, height, busena = {}, kita = {}) => {
  const p = await nar.newPage({ viewport: { width, height }, deviceScaleFactor: out ? 2 : 1, locale: 'lt-LT', ...kita }); p.setDefaultTimeout(6000); p.on('pageerror', (e) => { throw e; });
  await p.addInitScript(garsai); await p.addInitScript((b) => { if (location.protocol === 'about:') return; localStorage['atrama.v1'] ??= JSON.stringify({ versija: 1, testas: { kada: 1 }, ...b }); }, busena); return p;
};
const eik = async (p, h) => { await p.goto('about:blank'); await p.goto(url + h); };
const foto = (p, v) => out && p.screenshot({ path: `${out}/${v}.png` });
async function ritmas(tempas, zodis, { width, height, klavisas, kita }) {
  const p = await naujas(width, height, {}, kita); await eik(p, '#/ritmas'); await p.getByText('Telefonas moko ritmo, ne gylio').waitFor();
  if (tempas === 110) await foto(p, `ri-${width}-0`);
  await p.getByRole('button', { name: 'Iškart be garso' }).click(); await p.locator('.spaudykla').waitFor(); assert.equal(await p.evaluate(() => garsu), 0);
  const d = await p.locator('.spaudykla').boundingBox(); await p.mouse.move(d.x + d.width / 2, d.y + d.height / 2);
  if (kita?.reducedMotion) assert.equal(await p.evaluate(() => { document.querySelector('.spaudykla').dispatchEvent(new PointerEvent('pointerdown')); return document.getAnimations().length; }), 0, 'sumažintas judesys'), await p.waitForTimeout(2700);
  const nuo = performance.now();
  for (let i = 0; i < 30; i++) {
    const liko = nuo + i * 60000 / tempas - performance.now(); if (liko > 0) await new Promise((r) => setTimeout(r, liko));
    if (klavisas) await p.keyboard.press(klavisas); else { await p.mouse.down(); await p.mouse.up(); }
    if (i === 14) { assert.equal(await p.locator('.spaudykla span').textContent(), zodis); if (!klavisas) await foto(p, `ri-${width}-${tempas}`); }
  }
  const t = await p.locator('.did').textContent(), m = Number(/(\d+) per minutę/.exec(t)?.[1]);
  assert.ok(t.startsWith(zodis), t); assert.ok(Math.abs(m - tempas) <= 3, `${m} ≠ ${tempas}`);
  if (tempas === 110) {
    await foto(p, `ri-${width}-gale`); await p.getByRole('button', { name: 'Su garsu' }).click(); await p.waitForTimeout(300); assert.ok(await p.evaluate(() => garsu) > 0, 'su garsu – taktas girdisi');
    await p.evaluate(() => { location.hash = '#/pazanga'; }); await p.locator('.nav').waitFor(); const g = await p.evaluate(() => garsu); await p.waitForTimeout(700); assert.equal(await p.evaluate(() => garsu), g, 'išėjus garsas nutyla');
    await eik(p, '#/ritmas'); await p.getByText('Geriausias bandymas').waitFor();
  }
  await p.close();
}
async function pratybos(width, height) {
  const p = await naujas(width, height), mato = async () => assert.ok(await p.locator('.prat').evaluate((e) => { const r = e.getBoundingClientRect(); return e.textContent.replace(/\s/g, ' ') === 'Čia pratybos' && r.top >= 0 && r.bottom <= innerHeight && parseFloat(getComputedStyle(e).fontSize) >= 26; }), 'užrašas matomas');
  await eik(p, '#/pratybos'); await p.locator('.did').waitFor(); await mato(); await foto(p, `pr-${width}-0`); assert.equal(await p.evaluate(() => garsu), 0);
  await p.getByRole('button', { name: 'Pradėti tyliai' }).click(); await p.waitForTimeout(400); assert.equal(await p.evaluate(() => garsu), 0, 'tyliai – tylu'); await p.getByRole('button', { name: 'Nutraukti' }).click();
  await p.getByRole('button', { name: 'Pradėti su tyliu signalu' }).click(); await p.locator('.laikm', { hasText: '0:02' }).waitFor(); await mato(); await foto(p, `pr-${width}-1`); assert.ok(await p.evaluate(() => garsu) > 0);
  await p.getByRole('button', { name: 'Visi vietoje' }).click(); const g = await p.evaluate(() => garsu); for (const x of ['Taip', 'Ne', 'Taip']) { await mato(); if (x === 'Ne') await foto(p, `pr-${width}-2`); await p.getByRole('button', { name: x, exact: true }).click(); }
  await p.getByText('Sutarkit, kas visada ima telefoną').waitFor(); await p.getByText('Rinkitės vietą be langų').waitFor(); await mato(); await foto(p, `pr-${width}-3`); await p.waitForTimeout(500); assert.equal(await p.evaluate(() => garsu), g);
  const s = await p.evaluate(() => JSON.parse(localStorage['atrama.v1']).pratybos); assert.equal(s.length, 1); assert.ok(s[0].sek >= 2 && s[0].rado && !s[0].telefonas && s[0].langas);
  await eik(p, '#/pratybos'); await p.getByText('Paskutinį kartą: 2 sek.').waitFor(); await p.close();
  const q = await naujas(width, height, { pratybos: [{ kada: Date.now() - 190 * 864e5, sek: 75 }] }); await eik(q, '#/'); await q.getByText('Praėjo pusė metų nuo pratybų').waitFor(); await q.close();
}
try {
  const tel = { width: 390, height: 844 }, pc = { width: 1440, height: 900 };
  await Promise.all([ritmas(90, 'Per lėtai', tel), ritmas(110, 'Gerai', tel), ritmas(135, 'Per greitai', tel)]);
  await Promise.all([ritmas(110, 'Gerai', { ...pc, klavisas: ' ' }), ritmas(90, 'Per lėtai', { ...tel, kita: { reducedMotion: 'reduce' } }), pratybos(390, 844), pratybos(1440, 900), pratybos(360, 640)]);
  console.log('Ritmas ir pratybos: gerai');
} finally { await nar.close(); srv.closeAllConnections(); srv.close(); }
