// Savaitės įrodymas, šeimos planas, kartojimas be variantų ir kopija – tikroje naršyklėje.
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { chromium, serveris } from './bendra.mjs';
import { IRODYMAS } from '../turinys/irodymas.js';
import { pamokos, TESTAS } from '../turinys/index.js';
const { srv, url } = await serveris(), nar = await chromium.launch(), out = process.argv[2], D = 864e5;
const pradzia = (kartai) => { const N = Date.now(), pirmos = pamokos.filter((p) => p.id.endsWith('-1'));
  return { versija: 1, pradzia: N - 15 * D, testas: { kada: N - 15 * D, atsakymai: { ...Object.fromEntries(TESTAS.map((q) => [q.sritis, 'nezinau'])), krize: 'gerai', pinigai: 'klaida' }, aktualu: [] }, planas: pirmos.map((p) => p.id), eile: pirmos.map((p) => p.sritis),
    baigtos: Object.fromEntries(pirmos.map((p, i) => [p.id, { kada: N - (9 - i) * D }])), situacijos: {}, kartota: N - D, mano: { t1: '+37060000000' },
    korteles: Object.fromEntries(pirmos.flatMap((p) => p.klausimai.map((_, i) => [`${p.id}.${i}`, { S: 3, D: 5, paskut: N - 4 * D, kitas: i === 0 && ['krize', 'kunas'].includes(p.sritis) ? N - D : N + 9 * D, kartai, klaidos: 0 }]))) }; };
try {
  await Promise.all([[390, 844], [1440, 900]].map(async ([width, height]) => {
    const kt = await nar.newContext({ viewport: { width, height }, deviceScaleFactor: out ? 2 : 1, locale: 'lt-LT', reducedMotion: 'reduce', acceptDownloads: true }), p = await kt.newPage(); p.setDefaultTimeout(8000);
    const kls = []; p.on('pageerror', (e) => kls.push(e.message)); p.on('console', (m) => m.type() === 'error' && kls.push(m.text()));
    const foto = (v, fullPage = true) => out && p.screenshot({ path: `${out}/sv-${width}-${v}.png`, fullPage }), eik = async (h) => { await p.evaluate((x) => { location.hash = x; }, h); await p.waitForTimeout(250); };
    const bus = () => p.evaluate(() => JSON.parse(localStorage['atrama.v1'])), plotis = async (v) => assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${v}: platesnis už ekraną`);
    await p.addInitScript((x) => { localStorage['atrama.v1'] ??= JSON.stringify(x); }, pradzia(1)); await p.goto(url); await p.locator('.plakatas').waitFor();

    // Įrodymas
    await p.getByText('Savaitė praėjo').waitFor(); await foto('siandien'); await p.getByRole('link', { name: 'Pasitikrinti' }).click();
    for (const [i, q] of IRODYMAS.entries()) {
      await p.locator('h2', { hasText: q.k.slice(0, 25) }).waitFor(); if (i < 2) await foto(`ir-${i}`, false);
      if (q.sritis === 'kunas') await p.getByRole('button', { name: 'Nežinau' }).click(); else await p.locator('.var button', { hasText: q.v[q.sritis === 'krize' ? 1 : 0] }).click();
      if (i === 1) await foto('ir-1po', false); await plotis(q.sritis);
      await p.getByRole('button', { name: i === IRODYMAS.length - 1 ? 'Palygink' : 'Toliau' }).click();
    }
    await p.locator('h2', { hasText: 'Tada 1, dabar 5 iš 7' }).waitFor(); await foto('ir-galas', false); await plotis('palyginimas');
    assert.equal((await bus()).irodymas.atsakymai.krize, 'klaida'); await p.reload(); await p.locator('h2', { hasText: 'Tada 1, dabar 5 iš 7' }).waitFor();
    await eik('#/'); await p.locator('.plakatas').waitFor(); assert.equal(await p.getByText('Savaitė praėjo').count(), 0, 'antrą kartą nesiūlom');
    await eik('#/pazanga'); await p.getByText('Pirmą dieną 1 iš 7, po savaitės 5 iš 7').waitFor(); await foto('pazanga');

    // Kopijos priminimas ir pati kopija
    await eik('#/'); await p.getByText('Viskas laikosi ant vieno telefono').waitFor(); await p.getByText('Saugok kaip raktus').waitFor();
    const [f] = await Promise.all([p.waitForEvent('download'), p.getByRole('button', { name: 'Išsaugoti kopiją' }).click()]), kopija = JSON.parse(await readFile(await f.path(), 'utf8'));
    assert.equal(kopija.mano.t1, '+37060000000'); assert.equal(await p.getByText('Viskas laikosi ant vieno telefono').count(), 0);

    // Kartojimas: krizė antrą kartą – be variantų, kūnas antrą – dar su variantais
    await eik('#/kartojimas'); let be = 0, su = 0;
    for (let i = 0; i < 2; i++) { const a = p.getByRole('button', { name: 'Rodyk atsakymą' }), v = p.getByRole('button', { name: 'Rodyk variantus' }); await a.or(v).waitFor();
      if (await a.count()) { be++; await foto('be-variantu', false); await a.focus(); await p.keyboard.press('Enter'); await p.locator('.ats:focus').waitFor(); await foto('be-variantu-po', false); assert.deepEqual(await p.locator('.vert button').evaluateAll((x) => x.map((y) => y.firstChild.textContent)), ['Nežinojau', 'Maždaug', 'Žinojau']); await p.keyboard.press('Tab'); await p.keyboard.press('Tab'); await p.keyboard.press('Tab'); await p.keyboard.press('Enter'); } // Žinojau
      else { su++; await v.click(); await p.locator('.var button').first().waitFor(); await p.locator('.var button').first().click(); await p.locator('.vert button, .pag.pilnas').last().click(); } }
    assert.deepEqual([be, su], [1, 1]); assert.equal((await bus()).korteles['krize-1.0'].kartai, 2); assert.ok(!(await bus()).korteles['krize-1.0'].pamirsta);

    // Šeimos planas: užpildom, perkraunam, spausdinam į vieną A4
    await eik('#/dabar'); await p.locator('a[href="#/seima"]').scrollIntoViewIfNeeded(); await p.locator('a[href="#/seima"]').click(); await p.locator('fieldset').first().waitFor(); await foto('seima-tuscia'); assert.equal(await p.getByLabel('Pirmo telefonas').inputValue(), '+37060000000', 'numeris jau yra „Mano kortelėje“');
    for (const [k, v] of [['Lauke prie namų', 'Prie didžiojo ąžuolo, Liepų g. 4'], ['Toliau, pas artimus žmones', 'Pas tetą Birutę, Miško g. 8, Jonava'], ['Vaiką iš mokyklos ar darželio', 'Mama. Tik po baltos'], ['Krepšį ir dokumentus', 'Tomas, spinta prie durų'], ['Artimiausia priedanga', 'Mokyklos rūsys, Taikos g. 15']]) await p.getByLabel(k, { exact: true }).fill(v);
    await p.reload(); await p.locator('fieldset').first().waitFor(); assert.equal(await p.getByLabel('Lauke prie namų').inputValue(), 'Prie didžiojo ąžuolo, Liepų g. 4'); await plotis('planas'); await foto('seima');
    await p.getByRole('link', { name: 'Peržiūrėti lapą' }).click(); await p.locator('.sp-seima').waitFor(); await foto('lapas'); await plotis('lapas'); assert.match(await p.locator('.sp-seima').innerText(), /Pas tetą Birutę/);
    if (width === 390) { const pdf = await p.pdf({ format: 'A4', margin: { top: '10mm', bottom: '10mm', left: '10mm', right: '10mm' } }); assert.equal((pdf.toString('latin1').match(/\/Type\s*\/Page\b/g) ?? []).length, 1, 'planas telpa į vieną A4'); if (out) await (await import('node:fs/promises')).writeFile(`${out}/planas.pdf`, pdf); }

    // Ištrinam viską ir grąžinam iš failo
    await eik('#/nustatymai'); await foto('nustatymai'); await p.getByRole('button', { name: 'Ištrinti viską' }).click(); await p.getByRole('button', { name: 'Taip, ištrinti' }).click(); await p.waitForTimeout(200); await eik('#/nustatymai');
    await p.locator('input[type=file]').setInputFiles({ name: 'a.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(kopija)) }); await p.getByText('Atkurta iš failo').waitFor(); assert.deepEqual(await bus(), kopija, 'kopija sugrįžo laukas į lauką');

    // Nėra tokio puslapio
    await eik('#/nesamas'); await p.getByText('Tokio puslapio nėra').waitFor(); await foto('nerasta', false); await eik('#/dabar/nesamas'); await p.getByText('Kas nutiko?').waitFor(); assert.equal(new URL(p.url()).hash, '#/dabar');
    assert.deepEqual(kls, []); await kt.close(); console.log(`${width}: gerai`);
  }));
} finally { await nar.close(); srv.closeAllConnections(); srv.close(); }
