// Sugadinti duomenys, atsarginė kopija, trynimas, klaviatūra, kontrastas ir ar krizės žingsnis telpa be slinkimo.
// node testai/atsparumas.mjs
import { readFile } from 'node:fs/promises';
import assert from 'node:assert/strict';
import { chromium, serveris } from './bendra.mjs';
import { kortelesKrizei } from '../turinys/index.js';
const { srv, url } = await serveris(); const nar = await chromium.launch();
const R = 'atrama.v1', bedos = [];
const naujas = async (o = {}) => { const k = await nar.newContext({ viewport: { width: 390, height: 844 }, locale: 'lt-LT', reducedMotion: 'reduce', acceptDownloads: true, ...o }); const p = await k.newPage(); p.setDefaultTimeout(6000); p.klaidos = []; p.on('pageerror', (e) => p.klaidos.push(e.message)); return p; };
const seka = async (v, f) => { try { await f(); console.log('gerai  ', v); } catch (e) { bedos.push(v); console.log('BLOGAI ', v, '\n   ', String(e.message).split('\n').slice(0, 12).join('\n    ')); } };
const dabar = Date.now(), geraBusena = { versija: 1, testas: { kada: 1, atsakymai: {}, aktualu: [] }, baigtos: { 'pagalba-1': { kada: dabar - 9e7, kartai: 1 } }, nustatymai: { tema: 'sviesi', sriftas: 'vidutinis' } };
const kortele = { S: 1, D: 5, paskut: dabar - 9e8, kitas: dabar - 1e6, kartai: 1, klaidos: 0 };
const KELIAI = ['#/', '#/sritys', '#/sritis/pinigai', '#/sritis/nera', '#/pazanga', '#/kartojimas', '#/dabar', '#/dabar/nera', '#/pamoka/nera', '#/situacija/nera', '#/mano', '#/spauda', '#/nustatymai', '#/pradzia', '#/%E0%A4%A', '#/constructor', '#/sritis/__proto__'];
const BLOGI = {
  'ne JSON': '{{{', 'masyvas': '[]', 'nežinomi ID': JSON.stringify({ ...geraBusena, planas: ['nera-1'], eile: ['nera'], baigtos: { 'nera-9': { kada: dabar, kartai: 1 } }, situacijos: { 'nera-s9': { kada: dabar } }, korteles: { 'nera-9.0': kortele, 'pagalba-1.99': kortele, 'pagalba-1.0': kortele }, issukis: { id: 'nera', nuo: dabar }, issukiai: [{ id: 'nera', kada: dabar }] }),
  'blogi tipai': JSON.stringify({ ...geraBusena, testas: 5, pradzia: 'x', issukis: 7, kartota: 'x', mano: { t1: 5, v1: ['x'] }, dienos: { a: 'x', '2026-01-01': null }, nustatymai: { tema: 3, sriftas: {} }, eile: [1, {}], planas: [null] }),
};
await Promise.all([
  ...Object.entries(BLOGI).map(([v, d]) => seka(`sugadinti duomenys: ${v}`, async () => {
    const p = await naujas(); await p.addInitScript(([r, x]) => { if (!sessionStorage.dbl) { localStorage[r] = x; sessionStorage.dbl = 1; } }, [R, d]);
    for (const k of KELIAI) { await p.goto(url + k); await p.reload(); await p.locator('#app h1,#app h2,#app h3,#app .v').first().waitFor({ state: 'attached', timeout: 4000 }).catch(() => {}); assert.ok((await p.locator('#app h1,#app h2,#app h3,#app .v').count()) > 0, `${k} tuščias; ${p.klaidos}`); assert.deepEqual(p.klaidos, [], k); }
  })),
  seka('kopija: išsaugoti, ištrinti, grąžinti, atkurti', async () => {
    const p = await naujas(); await p.goto(url); await p.evaluate(([r, x]) => { localStorage[r] = x; }, [R, JSON.stringify(geraBusena)]); await p.goto(`${url}#/nustatymai`); await p.reload();
    const [f] = await Promise.all([p.waitForEvent('download'), p.getByText('Išsaugoti kopiją').click()]);
    const kelias = await f.path(), turinys = JSON.parse(await readFile(kelias, 'utf8')); assert.ok(turinys.baigtos['pagalba-1']);
    await p.getByText('Ištrinti viską').click(); await p.getByText('Taip, ištrinti').click(); await p.waitForURL(/pradzia/); assert.equal(await p.evaluate((r) => localStorage[r] ?? null, R), null);
    await p.getByRole('button', { name: 'Grąžinti' }).click(); await p.waitForTimeout(80); assert.ok(await p.evaluate((r) => JSON.parse(localStorage[r]).baigtos['pagalba-1'], R));
    await p.goto(`${url}#/nustatymai`); await p.getByText('Ištrinti viską').click(); await p.getByText('Taip, ištrinti').click(); await p.waitForURL(/pradzia/); await p.goto(`${url}#/nustatymai`);
    await p.setInputFiles('input[type=file]', { name: 'x.json', mimeType: 'application/json', buffer: Buffer.from('labas') }); await p.getByText('perskaityti nepavyko').waitFor();
    await p.setInputFiles('input[type=file]', { name: 'x.json', mimeType: 'application/json', buffer: Buffer.from('{"a":1}') }); await p.getByText('Tai ne „Atramos“').waitFor();
    await p.setInputFiles('input[type=file]', kelias); await p.getByText('Atkurta iš failo').waitFor(); assert.ok(await p.evaluate((r) => JSON.parse(localStorage[r]).baigtos['pagalba-1'], R)); assert.deepEqual(p.klaidos, []);
  }),
  seka('mano kortelė: išsisaugo, rodo numerį, telpa į spaudą', async () => {
    const p = await naujas(); await p.goto(url); await p.evaluate(([r, x]) => { localStorage[r] = x; }, [R, JSON.stringify(geraBusena)]); await p.goto(`${url}#/mano`); await p.reload();
    await p.getByLabel('Pirmas žmogus').fill('Mama <b>'); await p.getByLabel('Pirmo telefonas').fill('+370 600 00000'); await p.getByLabel('Vandens ventilis').fill('Tualete');
    await p.goto(`${url}#/dabar`); assert.equal(await p.getByRole('link', { name: 'Mama <b>' }).getAttribute('href'), 'tel:+37060000000'); await p.getByText('Tualete').waitFor();
    await p.goto(`${url}#/spauda`); assert.ok(await p.getByText('Mama <b>').count()); assert.ok(await p.locator('.sp-k').count() > 23); const n = ((await p.pdf({ preferCSSPageSize: true })).toString('latin1').match(/\/Type\s*\/Page\b/g) ?? []).length; console.log('   spaudos lapų:', n); assert.ok(n >= 1 && n <= 5); assert.deepEqual(p.klaidos, []);
  }),
  seka('be localStorage vis tiek veikia', async () => {
    const p = await naujas(); await p.addInitScript(() => Object.defineProperty(window, 'localStorage', { get() { throw new Error('ne'); } })); await p.goto(`${url}#/dabar`); await p.locator('.sos-tinklas a').first().waitFor(); assert.ok(await p.locator('.sos-tinklas a').count() > 20); await p.goto(`${url}#/nustatymai`); await p.getByText('neleidžia saugoti').waitFor(); assert.deepEqual(p.klaidos, []);
  }),
  seka('vien klaviatūra: pradžia → testas → pamoka iki galo', async () => {
    const p = await naujas(); await p.goto(url); await p.waitForSelector('.pag');
    const fok = async (rx) => { for (let i = 0; i < 40; i++) { await p.keyboard.press('Tab'); const t = await p.evaluate(() => { const e = document.activeElement; return (e?.closest('label') ?? e)?.textContent ?? ''; }); if (rx.test(t.trim())) return t; } throw new Error(`Tab nepasiekia ${rx} (${await p.evaluate(() => location.hash)})`); };
    await fok(/^Pradedam/); await p.keyboard.press('Enter'); await fok(/Pinigai$/); await p.keyboard.press('Space'); await fok(/^Toliau/); await p.keyboard.press('Enter');
    for (let i = 0; i < 7; i++) { await fok(/^Nežinau/); await p.keyboard.press('Enter'); await fok(/^(Toliau|Rodyk planą|Mano planas)/); await p.keyboard.press('Enter'); }
    await fok(/^Pirma pamoka/); await p.keyboard.press('Enter');
    for (let i = 0; i < 12; i++) {
      await p.waitForTimeout(40); if (await p.getByText('Išsinešk tai').count()) break;
      const g = await p.evaluate(() => document.querySelector('.grot-a .pag')?.disabled || !document.querySelector('.grot-a .pag'));
      if (g) { await fok(/./); const t = p.locator('.grot-t .var button,.grot-t .tn button,.grot-t button').first(); await t.focus(); await p.keyboard.press('Enter'); if (await p.evaluate(() => document.querySelector('.grot-a .pag')?.disabled || !document.querySelector('.grot-a .pag'))) { await fok(/^(Tikrinu|Spėju)/); await p.keyboard.press('Enter'); } }
      await fok(/^(Toliau|Pirmyn)/); await p.keyboard.press('Enter');
    }
    assert.ok(await p.getByText('Išsinešk tai').count(), 'pamoka nebaigta'); assert.deepEqual(p.klaidos, []);
  }),
  ...[['390x664', 'vidutinis'], ['360x640', 'vidutinis'], ['390x664', 'didelis']].map(([d, sr]) => seka(`krizės žingsnis telpa be slinkimo ${d} ${sr}`, async () => {
    const [width, height] = d.split('x').map(Number), p = await naujas({ viewport: { width, height } }); await p.addInitScript(([r, x]) => { localStorage[r] = x; }, [R, JSON.stringify({ ...geraBusena, nustatymai: { tema: 'sviesi', sriftas: sr } })]); await p.goto(url); const n = [];
    for (const k of kortelesKrizei.filter((x) => !x.sakos)) { await p.evaluate((h) => { location.hash = h; }, `#/dabar/${k.id}`); await p.waitForSelector('.krk-t'); await p.waitForTimeout(30);
      for (let z = 0; z < k.z.length; z++) { const per = await p.evaluate(() => document.documentElement.scrollHeight - innerHeight); if (per > 1) n.push(`${k.id}-${z + 1}: ${per}px`); if (z < k.z.length - 1) await p.evaluate(() => document.querySelector('.krk-a .du .pag, .krk-a > div .pag').click()); } }
    console.log(`   ${d} ${sr}: netelpa ${n.length}`, n.join(', ')); if (sr === 'vidutinis') assert.ok(n.filter((x) => !kortelesKrizei.some((k) => k.z[k.z.length - 1] && x.startsWith(`${k.id}-${k.z.length}:`))).length === 0, 'netelpa ne paskutiniai žingsniai');
  })),
  ...['sviesi', 'tamsi'].map((tema) => seka(`kontrastas ${tema}`, async () => {
    const p = await naujas(); await p.addInitScript(([r, x]) => { localStorage[r] = x; }, [R, JSON.stringify({ ...geraBusena, nustatymai: { tema, sriftas: 'vidutinis' } })]); const n = new Set();
    for (const k of ['#/', '#/sritys', '#/sritis/kunas', '#/pazanga', '#/dabar', '#/dabar/sirena', '#/dabar/nekvepuoja', '#/nustatymai', '#/mano', '#/spauda', '#/pamoka/teises-1', '#/situacija/pinigai-s1', '#/pradzia']) {
      await p.goto(url + k); await p.waitForTimeout(60); if (/pamoka/.test(k)) await p.locator('.var button').first().click();
      (await p.evaluate(() => {
        const c = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
        const rgb = (s) => { c.clearRect(0, 0, 1, 1); c.fillStyle = s; c.fillRect(0, 0, 1, 1); const d = c.getImageData(0, 0, 1, 1).data; return [d[0], d[1], d[2], d[3] / 255]; };
        const L = (v) => { const f = v.slice(0, 3).map((x) => { x /= 255; return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4; }); return 0.2126 * f[0] + 0.7152 * f[1] + 0.0722 * f[2]; };
        const mix = (a, b) => [0, 1, 2].map((i) => a[i] * a[3] + b[i] * (1 - a[3])).concat(1); const r = [];
        const w = document.createTreeWalker(document.querySelector('#app'), NodeFilter.SHOW_TEXT);
        for (let t; (t = w.nextNode());) { const e = t.parentElement; if (!t.textContent.trim() || e.closest('svg,.sr,[hidden],[disabled]') || !e.getClientRects().length) continue;
          const cs = getComputedStyle(e); let sl = []; let op = 1; for (let x = e; x; x = x.parentElement) { const g = getComputedStyle(x); op *= +g.opacity; sl.push(rgb(g.backgroundColor)); }
          let bg = [255, 255, 255, 1]; for (const s of sl.reverse()) bg = mix(s, bg); const f = rgb(cs.color); f[3] *= op; const fg = mix(f, bg); const a = L(fg), b2 = L(bg), k2 = (Math.max(a, b2) + 0.05) / (Math.min(a, b2) + 0.05), did = parseFloat(cs.fontSize) >= 24 || (parseFloat(cs.fontSize) >= 18.6 && +cs.fontWeight >= 700);
          if (k2 < (did ? 3 : 4.5)) r.push(`${k2.toFixed(2)} „${t.textContent.trim().slice(0, 30)}“ .${e.className || e.tagName}`); }
        return r; })).forEach((x) => n.add(`${k} ${x}`));
    }
    assert.equal([...n].join('\n'), '');
  })),
]);
await nar.close(); srv.close(); console.log(bedos.length ? `Bėdos: ${bedos.length}` : 'Viskas gerai.'); process.exitCode = bedos.length ? 1 : 0;
