// Kartą jau pasitaikiusios klaidos – kad negrįžtų. Kiekviena čia buvo tikras žmogaus kelias, ne spėjimas.
import assert from 'node:assert/strict';
import { chromium, serveris } from './bendra.mjs';
import { pamokos, keliai } from '../turinys/index.js';
let blogai = 0;
const { srv, url } = await serveris(), nar = await chromium.launch(), R = 'atrama.v1', D = 86400000;
const naujas = async (b, laikas) => { const c = await nar.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' }), p = await c.newPage(); p.setDefaultTimeout(6000); if (laikas) await p.clock.install({ time: laikas }); p.on('pageerror', (e) => { blogai++; console.log(`KLAIDA puslapyje: ${e.message}`); }); if (b) await p.addInitScript(([r, x]) => { localStorage[r] ??= x; }, [R, JSON.stringify(b)]); return p; };
const B = (x = {}) => ({ versija: 1, testas: { kada: 1, atsakymai: {}, aktualu: [] }, ...x }), gerai = (t) => console.log(`gerai: ${t}`);
const pag = (p) => p.locator('.grot-a .pag');
const darbai = [
  async () => { // telefono „atgal“ slaptoje kortelėje
    const p = await naujas(B()); await p.goto(`${url}#/dabar`); await p.locator('.paieska').fill('smurtas'); await p.locator('.rad-kr a').first().click(); await p.locator('.uzdaryk').waitFor();
    await p.goBack(); await p.locator('.paieska').waitFor(); assert.equal(await p.locator('.uzdaryk').count(), 0); gerai('„atgal“ slaptą kortelę uždaro iš pirmo karto');
  },
  async () => { // per naktį palikta atidaryta
    const p = await naujas(B({ planas: pamokos.slice(0, 7).map((x) => x.id) }), new Date('2026-12-28T20:00:00')); await p.goto(url); await p.locator('main h1, main h2').first().waitFor();
    await p.locator('main').evaluate((e) => { e.dataset.vakar = '1'; }); await p.evaluate(() => document.dispatchEvent(new Event('visibilitychange'))); assert.equal(await p.locator('main[data-vakar]').count(), 1, 'tą pačią dieną neperpiešiam'); await p.clock.setFixedTime(new Date('2026-12-29T08:00:00')); await p.evaluate(() => document.dispatchEvent(new Event('visibilitychange')));
    await p.locator('main:not([data-vakar])').waitFor(); gerai('ryte – šiandiena, ne vakar');
  },
  async () => { // testas nutrūko pusiaukelėje, ketvirtas pasirinkimas, dvigubas bakstelėjimas
    const p = await naujas(null); await p.goto(url); await p.getByRole('button', { name: 'Pradedam' }).click(); const m = p.locator('.pasir button'); for (let i = 0; i < 4; i++) await m.nth(i).click();
    assert.match(await p.locator('.pasir-z').innerText(), /Jau trys/); assert.equal(await p.locator('.pasir [aria-pressed=true]').count(), 3); await m.nth(0).click(); assert.equal(await p.locator('.pasir-z').isVisible(), false);
    await pag(p).click(); for (let i = 0; i < 3; i++) { await p.getByRole('button', { name: 'Nežinau' }).click(); await pag(p).click(); }
    const k = await p.locator('.grot-t h2').innerText(); await p.reload(); await p.getByRole('button', { name: 'Tęsiam testą' }).click(); await p.locator('.grot-t h2').waitFor();
    assert.equal(await p.locator('.grot-t h2').innerText(), k); gerai('nutrūkęs testas tęsiasi nuo to paties klausimo; ketvirtas pasirinkimas paaiškinamas');
  },
  async () => { // savaitės įrodymas: matyto klausimo antrą kartą nėra
    const p = await naujas(B()); await p.goto(`${url}#/irodymas`); for (let i = 0; i < 2; i++) { await p.getByRole('button', { name: 'Nežinau' }).click(); await pag(p).click(); } const k = await p.locator('.grot-t h2').innerText();
    await p.reload(); await p.locator('.grot-t h2').waitFor(); assert.equal(await p.locator('.grot-t h2').innerText(), k); gerai('savaitės įrodymas po pertraukos tęsiasi, o ne prasideda iš naujo');
  },
  async () => { // „Paaiškink draugui“ nepameta teksto
    const p = await naujas(B()); await p.goto(`${url}#/paaiskink/lastele`); await p.locator('textarea').fill('Pirmas mano atsakymas'); await pag(p).click(); await pag(p).click(); await p.locator('textarea').fill('Antras pusiau'); await p.goto(`${url}#/sritys`); await p.locator('main h1').waitFor();
    await p.goto(`${url}#/paaiskink/lastele`); assert.equal(await p.locator('textarea').inputValue(), 'Antras pusiau'); await p.getByRole('button', { name: 'Paaiškinau balsu' }).click(); await p.getByRole('button', { name: 'Pataisyti' }).dblclick(); assert.equal(await p.locator('textarea').inputValue(), 'Antras pusiau'); gerai('parašyti žodžiai nedingsta išėjus, suklydus mygtuku ar bakstelėjus dukart');
  },
  async () => { // dvigubas bakstelėjimas krizėje
    const p = await naujas(B()); await p.goto(`${url}#/dabar/nekvepuoja`); await p.locator('.krk-a .du .pag').dblclick(); assert.match(await p.locator('.krk-t .zyma').innerText(), /2 iš/); await p.waitForTimeout(500); await p.locator('.krk-a .du .pag').click(); assert.match(await p.locator('.krk-t .zyma').innerText(), /3 iš/); gerai('dvigubas bakstelėjimas krizės žingsnio nepraleidžia');
  },
  async () => { // paskutinė kelio pamoka dar nėra visas kelias
    const k = keliai.find((x) => x.id === 'valstybe'), p = await naujas(B()); await p.goto(`${url}#/pamoka/${k.pamokos.at(-1).id}`); await p.locator('.grot-t h2').waitFor();
    for (let n = 0; n < 60 && !(await p.locator('.issinesk').count()); n++) { const t = pag(p); if (await t.count() && await t.isVisible() && await t.isEnabled()) await t.click(); else { const v = p.locator('.grot-t button:enabled'); if (await v.count()) await v.nth(n % await v.count()).click(); } }
    assert.equal(await p.locator('.issinesk').count(), 1); assert.doesNotMatch(await p.locator('main').innerText(), /Kelias nueitas/); assert.match(await pag(p).first().getAttribute('href'), new RegExp(k.pamokos[0].id)); gerai('„Kelias nueitas“ – tik kai nueitas visas');
  },
  async () => { // neteisingai atsakius teisingas variantas visada nudažytas; ištrynus duomenis kitur, kartojimas neužstringa
    const p = await naujas(B({ nustatymai: { variantai: 'visada' }, baigtos: { 'pagalba-1': { kada: Date.now() - 2 * D, kartai: 1 } }, korteles: { 'pagalba-1.1': { S: 1, D: 5, paskut: Date.now() - 3 * D, kitas: Date.now() - D, kartai: 1, klaidos: 0 } } })); await p.goto(`${url}#/kartojimas`);
    await p.getByRole('button', { name: 'Rodyk variantus' }).click(); await p.locator('.v button', { hasNotText: '100' }).first().click(); assert.equal(await p.locator('.v.g2').count(), 1); assert.match(await p.locator('.v.g2').innerText(), /100/); gerai('teisingas variantas pažymimas ir ten, kur skaičiai su tarpais');
  },
  async () => { // „Be testo“ – niekas nemeluoja „0 iš 7“; „Nežinau“ kartojime – tai klaida, bet be priekaišto
    const p = await naujas(null); await p.goto(url); await p.getByRole('button', { name: 'Pradedam' }).click(); await p.getByRole('button', { name: /Be testo/ }).click(); await p.locator('.planas7').waitFor(); assert.doesNotMatch(await p.locator('main').innerText(), /iš 7/);
    assert.equal(await p.evaluate(() => JSON.parse(localStorage['atrama.v1']).testas.atsakymai), null); await p.locator('.grot-a .pag').click(); await p.waitForURL(/#\/pamoka\/pagalba-1/);
    const q = await naujas(B({ nustatymai: { variantai: 'visada' }, baigtos: { 'pagalba-1': { kada: Date.now() - 2 * D, kartai: 1 } }, korteles: { 'pagalba-1.1': { S: 1, D: 5, paskut: Date.now() - 3 * D, kitas: Date.now() - D, kartai: 1, klaidos: 0 } } })); await q.goto(`${url}#/`); await q.getByRole('link', { name: 'Pradėti nuo pamokos' }).waitFor();
    await q.goto(`${url}#/kartojimas`); await q.getByRole('button', { name: 'Nežinau' }).click(); await q.locator('.ats').waitFor(); assert.equal(await q.evaluate(() => JSON.parse(localStorage['atrama.v1']).korteles['pagalba-1.1'].klaidos), 1); await q.locator('.grot-a .pag').click(); await q.getByText('Tas pats klausimas dar kartą').waitFor(); gerai('be testo – be išgalvoto rezultato; „Nežinau“ kartojime');
  },
  async () => { // telefonas perkrovė puslapį vidury krizės
    const p = await naujas(B()), zyma = () => p.locator('.krk-t .zyma').innerText(); await p.goto(`${url}#/dabar/vaikas`); await p.getByRole('button', { name: /Vyresnis nei metai/ }).click(); await p.locator('.krk-a .du .pag').click(); await p.waitForTimeout(450); await p.locator('.krk-a .du .pag').click(); const k = await zyma(); assert.match(k, /3 iš/);
    await p.reload(); await p.locator('.krk-t .zyma').waitFor(); assert.equal(await zyma(), k); await p.goto(`${url}#/dabar`); await p.locator('.paieska').waitFor(); await p.goto(`${url}#/dabar/vaikas`); await p.getByRole('button', { name: /Vyresnis nei metai/ }).waitFor();
    await p.goto(`${url}#/dabar/sunku`); await p.waitForTimeout(200); assert.equal(await p.evaluate(() => sessionStorage['atrama.krize'] ?? null), null, 'jautri kortelė pėdsako nepalieka'); gerai('perkrovus krizės kortelė tęsiasi nuo to paties žingsnio, atidarius iš naujo – nuo pradžios');
  },
  async () => { const p = await naujas(B()); await p.setViewportSize({ width: 360, height: 640 }); await p.goto(`${url}#/dabar`); await p.locator('.paieska').fill('išprievartavo'); await p.locator('.rimtas').waitFor(); await p.waitForTimeout(200);
    assert.ok(await p.evaluate(() => { const m = document.querySelector('nav').getBoundingClientRect().top, y = [...document.querySelectorAll('.rimtas a[href^="tel:"]')].map((e) => e.getBoundingClientRect().bottom); return y.length === 2 && y.every((b) => b > 0 && b <= m); })); gerai('po smurto abu numeriai matosi neslenkant (360x640)'); },
];
try { await Promise.all(darbai.map((f) => f().catch((e) => { blogai++; console.log(`KLAIDA: ${e.message.slice(0, 500)}\n${e.stack.split('\n').find((x) => x.includes('klaidos.mjs')) ?? ''}`); }))); } finally { await nar.close(); srv.closeAllConnections(); srv.close(); }
assert.equal(blogai, 0);
