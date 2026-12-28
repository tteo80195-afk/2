// Mažas telefonas: žaislo mygtukai visą laiką virš „Toliau“; su „Didžiausiomis“ raidėmis matosi klausimas ir pirmas atsakymas ar laukelis. Šeimos lapas: 50 ženklų visur – 1 A4.
import { chromium, serveris } from './bendra.mjs';
import { visosPamokos, keliai } from '../turinys/index.js';
import { PAAISKINK } from '../turinys/paaiskink.js';
const { srv, url } = await serveris(), nar = await chromium.launch(), bedos = []; let kiek = 0;
const naujas = async (d, sr) => { const [width, height] = d.split('x').map(Number), c = await nar.newContext({ viewport: { width, height }, reducedMotion: 'reduce' }), p = await c.newPage(); p.setDefaultTimeout(6000); p.on('pageerror', (e) => bedos.push(`${d} ${sr}: ${e.message}`));
  await p.addInitScript((s) => { localStorage['atrama.v1'] ??= JSON.stringify({ versija: 1, testas: { kada: 1 }, nustatymai: { sriftas: s } }); }, sr); await p.goto(url); await p.evaluate(() => document.fonts.ready); return p; };
const eik = async (p, id, i) => { await p.evaluate(async ([a, b]) => { const { zymekZingsni } = await import('./js/busena.js'); location.hash = '#/sritys'; await new Promise((r) => setTimeout(r, 30)); if (b) zymekZingsni(a, b); location.hash = `#/pamoka/${a}`; }, [id, i]); await p.locator('.grot-t h2').waitFor({ state: 'attached' }); await p.waitForTimeout(40); };
/** Kiek taikinys lenda po apatiniais mygtukais. */
const uz = (p, sel, visi) => p.evaluate(([s, v]) => { const e = [...document.querySelectorAll(s)], r = document.querySelector('.grot-a').getBoundingClientRect().top; return e.length ? Math.round(Math.max(...(v ? e : e.slice(0, 1)).map((x) => x.getBoundingClientRect().bottom)) - r) : -999; }, [sel, visi]);
try {
  await Promise.all([
    ...[['360x640', 'vidutinis'], ['390x664', 'vidutinis'], ['360x640', 'didelis']].map(async ([d, sr]) => { const p = await naujas(d, sr);
      for (const x of visosPamokos) for (const [i, z] of x.zingsniai.entries()) if (z.tipas === 'zaisk') { await eik(p, x.id, i); let bl = await uz(p, '.zaisl-m button', true);
        for (let k = 0; k < 8; k++) { kiek++; const m = p.locator('.zaisl-m button:enabled'), n = await m.count(); if (!n) break; await m.nth(k % n).click(); bl = Math.max(bl, await uz(p, '.zaisl-m button', true)); }
        if (bl > 0) bedos.push(`${d} ${sr} ${x.id}: žaislo mygtukai ${bl} px po „Toliau“`); } }),
    (async () => { const p = await naujas('360x640', 'didziausias');
      for (const x of visosPamokos) for (const [i, z] of x.zingsniai.entries()) { const sel = { scena: '.var button', klausimas: '.var button', mitas: '.tn button', spek: 'input[type=range]' }[z.tipas]; if (!sel) continue; kiek++; await eik(p, x.id, i); if (!(await p.locator(sel).count())) { bedos.push(`${x.id}-${i}: nėra ${sel}`); continue; } const bl = await uz(p, sel, false); if (bl > 0) bedos.push(`didžiausios ${x.id}-${i + 1} (${z.tipas}): pirmas atsakymas ${bl} px po „Toliau“`); }
      for (const k of keliai) { await p.evaluate((h) => { location.hash = h; }, `#/paaiskink/${k.id}`); for (let i = 0; i < PAAISKINK[k.id].length; i++) { await p.locator('.pd-ta').waitFor(); await p.waitForTimeout(40); const bl = await p.evaluate(() => Math.round(document.querySelector('.pd-ta').getBoundingClientRect().top + 60 - document.querySelector('.grot-a').getBoundingClientRect().top)), v = await p.evaluate(() => document.querySelector('.grot-t h2').getBoundingClientRect().top); kiek++; if (bl > 0 || v < 0) bedos.push(`didžiausios paaiškink ${k.id}-${i + 1}: laukelio nesimato (${bl})`); await p.getByRole('button', { name: 'Paaiškinau balsu' }).click(); await p.locator('.grot-a .pag').click(); } } })(),
    (async () => { const p = await naujas('390x844', 'vidutinis');
      for (const [n, lapu] of [[0, 1], [50, 1], [200, 2]]) { await p.evaluate(async (n) => { const { b, issaugok } = await import('./js/busena.js'), { PLANAS } = await import('./js/ekranai/seima.js'); b.mano = n ? Object.fromEntries(PLANAS.flatMap(([, , l]) => l.map(([k]) => [k, 'Teta Ona, Liepų g. 4-12, Kaunas, raktai pas kaimynę, '.repeat(5).slice(0, n)]))) : {}; issaugok(); location.hash = '#/seima'; await new Promise((r) => setTimeout(r, 60)); location.hash = '#/spauda/seima'; }, n); await p.locator('.sp-seima').waitFor(); await p.waitForTimeout(200);
        const l = ((await p.pdf({ preferCSSPageSize: true, format: 'A4' })).toString('latin1').match(/\/Type\s*\/Page\b/g) ?? []).length, t = await p.locator('main').innerText(), sako = Number(t.match(/(\d+) A4 lap/)?.[1] ?? (/Vienas A4 lapas/.test(t) ? 1 : 0)); kiek++;
        console.log(`   šeimos lapas, ${n} ženklų: ${l} lap., parašyta ${sako}`); if (l !== sako || (lapu === 1 && l !== 1)) bedos.push(`šeimos lapas, ${n} ženklų: ${l} lapai, parašyta ${sako}`); } })(),
  ]);
} finally { await nar.close(); srv.closeAllConnections(); srv.close(); }
console.log(`Telpa: patikrinta ${kiek}, bėdų ${bedos.length}`); bedos.slice(0, 40).forEach((x) => console.log('BLOGAI', x)); if (bedos.length) process.exitCode = 1;
