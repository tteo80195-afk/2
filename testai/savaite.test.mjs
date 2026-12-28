// Savaitės įrodymas, šeimos planas, atsarginė kopija, kartojimas be variantų ir 60 dienų gyvenimas su pertraukomis.
import test from 'node:test';
import assert from 'node:assert/strict';
import { BAZINE, septynios, dienosPlanas, kartojimoEile, GRIZUS_RIBA, KRUVOS_RIBA } from '../js/planas.js';
import { sveikinimas, kartojimoTekstas, kartojimoMin } from '../js/sveikinimai.js';
import { pamokos, visosPamokos, keliai, situacijos, klausimasPagal, pamokaPagal, TESTAS } from '../turinys/index.js';
import { IRODYMAS } from '../turinys/irodymas.js';
import { PAAISKINK } from '../turinys/paaiskink.js';
import { SRICIU_ID } from '../js/sritys.js';
import { PIESINIAI } from '../js/piesiniai/index.js';
import { b, pakeisk, tuscia, sutvarkyk, baikPamoka, baikSituacija, atsakyk } from '../js/busena.js';
import { beVariantu, ivertink, nauja } from '../js/kartojimas.js';
import { irodymoLaikas, palygink, isvada, kopijosLaikas } from '../js/irodymas.js';
import { PLANAS } from '../js/ekranai/seima.js';

const T = new Date(2026, 11, 28, 19).getTime(), diena = (n) => { const d = new Date(T); d.setDate(d.getDate() + n); return d.getTime(); };
const T3 = { pamokos, situacijos, keliai };

test('įrodymas: po vieną nematytą situaciją sričiai, atsakymo ilgis neišduoda', () => {
  assert.deepEqual(IRODYMAS.map((q) => q.sritis).sort(), [...SRICIU_ID].sort());
  const matyta = JSON.stringify([visosPamokos, situacijos, TESTAS]);
  for (const q of IRODYMAS) { assert.equal(q.v.length, 3); assert.equal(new Set(q.v).size, 3); assert.ok(PIESINIAI[q.pies], q.pies); assert.ok(q.p); assert.ok(!matyta.includes(q.k), q.k); }
  assert.ok(IRODYMAS.filter((q) => q.v[0].length > Math.max(q.v[1].length, q.v[2].length)).length <= 3);
});
test('įrodymas siūlomas po 7 dienų, tik jei buvo bent trys pamokos, ir tik kartą', () => {
  const x = { ...tuscia(), testas: { kada: diena(0), atsakymai: {} }, baigtos: { a: { kada: 1 }, b: { kada: 1 }, c: { kada: 1 } } };
  assert.equal(irodymoLaikas(x, diena(6)), false); assert.equal(irodymoLaikas(x, diena(7)), true);
  assert.equal(irodymoLaikas({ ...x, baigtos: {} }, diena(9)), false); assert.equal(irodymoLaikas({ ...x, irodymas: { kada: 1, atsakymai: {} } }, diena(9)), false); assert.equal(irodymoLaikas(tuscia(), diena(9)), false);
});
test('palyginimas sąžiningas: mažiau yra mažiau, vienas taškas – dar ne pergalė', () => {
  const s = ['a', 'b', 'c'], g = 'gerai';
  const r = palygink({ a: g, b: 'klaida', c: 'nezinau' }, { a: 'klaida', b: g, c: g }, s); assert.deepEqual([r.pries, r.dabar, r.viso], [1, 2, 3]); assert.deepEqual(r.eil.map((e) => e.pokytis), [-1, 1, 1]);
  assert.match(isvada(r), /sėkmė/); assert.match(isvada({ pries: 3, dabar: 1, viso: 7 }), /^Mažiau/); assert.match(isvada({ pries: 3, dabar: 3, viso: 7 }), /^Tiek pat/); assert.match(isvada({ pries: 7, dabar: 7, viso: 7 }), /per lengva/);
});
test('kartojimas be variantų: krizė nuo antro karto, kita nuo trečio, suklydus variantai grįžta', () => {
  const k = (kartai, pamirsta = false) => ({ kartai, pamirsta });
  assert.equal(beVariantu(k(0), 'krize'), false); assert.equal(beVariantu(k(1), 'krize'), true); assert.equal(beVariantu(k(1), 'pagalba'), true);
  assert.equal(beVariantu(k(1), 'kunas'), false); assert.equal(beVariantu(k(2), 'kunas'), true); assert.equal(beVariantu(k(5, true), 'krize'), false); assert.equal(beVariantu(k(5), 'krize', true), false);
});
test('net viską pamirštant plakato klausimas nesikartoja dvi dienas iš eilės', () => {
  const b = tuscia(); b.testas = { kada: diena(0), atsakymai: {}, taskai: {} }; b.eile = BAZINE; b.planas = septynios(BAZINE, pamokos); let vakar = null, naujos = null;
  for (let d = 0; d < 21; d++) {
    const t = diena(d), dp = dienosPlanas(b, T3, t), e = kartojimoEile(b, t, klausimasPagal), rinkinys = e.eile.slice(0, dp.kartojimas.kiek);
    assert.equal(new Set(e.eile).size, e.eile.length, 'nė vienas nedingo ir nepasidvigubino');
    if (dp.kartojimas.pirma) { assert.notEqual(dp.kartojimas.pirma, vakar, `${d} diena`); vakar = dp.kartojimas.pirma; }
    if (naujos && d === naujos.d + 1) assert.ok(naujos.ids.every((id) => rinkinys.includes(id)), `${d} diena: vakar žadėjom paklausti`);
    rinkinys.forEach((id, i) => { b.korteles[id] = ivertink(b.korteles[id], 1, t + i); }); b.kartota = t;
    if (dp.pamoka.id && !dp.pamoka.atlikta) { const p = pamokaPagal(dp.pamoka.id); naujos = { d, ids: p.klausimai.map((_, i) => `${p.id}.${i}`) }; b.baigtos[p.id] = { kada: t, kartai: 1 }; p.klausimai.forEach((_, i) => { b.korteles[`${p.id}.${i}`] ??= nauja(t); }); }
  }
});
test('paaiškink draugui: po tris klausimus keliui, kiekviena mintis veda į tikrą pamoką, o pavyzdys kalba apie tą patį', () => {
  for (const k of keliai) { const q = PAAISKINK[k.id]; assert.equal(q?.length, 3, k.id);
    for (const x of q) { assert.ok(x.m.length >= 4 && x.t.length > 200, x.k); assert.doesNotMatch(x.t, /partij/i); for (const [t, nr] of x.m) { const p = k.pamokos.find((y) => y.nr === nr); assert.ok(p, t); const sk = t.match(/\((\d+) str/)?.[1]; if (sk) assert.match(JSON.stringify(p), new RegExp(`\\b${sk}\\b`), `${t}: straipsnio nėra ${nr} pamokoje`); } } }
});
test('šeimos planas: laukai nesikartoja, dvi susitikimo vietos, vaikas, telefonai', () => {
  const k = PLANAS.flatMap(([, , l]) => l.map(([x]) => x)); assert.equal(new Set(k).size, k.length); for (const x of ['vieta1', 'vieta2', 'atskirai', 'vaikas', 'krepsys', 't1', 't3', 'priedanga', 'ventilis']) assert.ok(k.includes(x), x);
});
test('kopija: pilna būsena sugrįžta laukas į lauką, sena be naujų laukų irgi atsidaro', () => {
  pakeisk({ ...tuscia(), pradzia: T, eile: [...BAZINE], planas: septynios(BAZINE, pamokos), testas: { kada: T, atsakymai: { krize: 'gerai' }, aktualu: ['krize'] } });
  for (let d = 0; d < 9; d++) { const t = diena(d), dp = dienosPlanas(b, T3, t); kartojimoEile(b, t, klausimasPagal).eile.slice(0, dp.kartojimas.kiek).forEach((id, i) => atsakyk(id, i % 3 ? 3 : 1, t)); baikPamoka(pamokos.find((p) => p.id === dp.pamoka.id), t); baikSituacija(dienosPlanas(b, T3, t).situacija.id, 'gera', t, 'gera'); }
  Object.assign(b, { rankos: { sonas: [{ kada: T, sek: 95, ne: [1] }] }, mano: { v1: 'Ona', t1: '+37060000000', vaistai: 'insulinas', vieta1: 'prie ąžuolo' }, darbai: { 'krize-1': { kada: T, b: 'padaryta' } }, issukis: { id: 'krize-i1', nuo: T }, issukiai: [{ id: 'kunas-i1', kada: T, pastaba: 'Sunku, bet gerai' }], dienos: { '2026-12-28': 610 }, grizo: T, pradeta: { id: 'krize-2', i: 2, kada: T }, rastai: { alga: { suma: '350' } }, ritmas: { tempas: 110, pataike: 28, kada: T }, pratybos: [{ kada: T, sek: 48 }], kelias: 'lastele', irodymas: { kada: T, atsakymai: { krize: 'klaida' }, pries: { krize: 'gerai' }, priesKada: T }, kopija: { kada: T }, paaiskinta: { lastele: { kada: T, ats: [{ t: 'Cukrus tampa ATP', m: [0, 2] }] } }, juodr: { testas: { aktualu: ['kunas'], ats: { krize: 'klaida' } }, irodymas: { teises: 'gerai' }, 'pd-valstybe': [{ t: 'Tauta', m: [1], b: true }] }, nustatymai: { tema: 'tamsi', sriftas: 'didelis', variantai: 'visada' } });
  const pilna = structuredClone(b);
  for (const [k, v] of Object.entries(tuscia())) if (k !== 'versija') assert.notDeepEqual(pilna[k], v, `laukas „${k}“ šiame teste tuščias`);
  const failas = JSON.stringify(b, null, 1); pakeisk(tuscia()); assert.deepEqual(b, tuscia());
  pakeisk(sutvarkyk(JSON.parse(failas))); for (const k of Object.keys(pilna)) assert.deepEqual(b[k], pilna[k], k);
  const sena = JSON.parse(failas); for (const k of ['kelias', 'irodymas', 'kopija', 'pratybos', 'ritmas', 'rastai']) delete sena[k]; delete sena.nustatymai.variantai;
  const a = sutvarkyk(sena); assert.deepEqual(a.baigtos, pilna.baigtos); assert.equal(a.irodymas, null); assert.deepEqual(a.pratybos, []); assert.equal(a.nustatymai.variantai, 'pagal'); assert.ok(dienosPlanas(a, T3, diena(10)).pamoka.id);
});
test('kopiją primena kartą po 14 dienų, „nereikia“ – tyla', () => {
  const x = { ...tuscia(), pradzia: T, baigtos: { a: { kada: T }, b: { kada: T }, c: { kada: T } } };
  assert.equal(kopijosLaikas(x, diena(13)), false); assert.equal(kopijosLaikas(x, diena(14)), true);
  assert.equal(kopijosLaikas({ ...x, kopija: { kada: diena(10) } }, diena(20)), false); assert.equal(kopijosLaikas({ ...x, kopija: { kada: diena(10) } }, diena(24)), true); assert.equal(kopijosLaikas({ ...x, kopija: { kada: 0, nebe: true } }, diena(90)), false);
});

/** 60 dienų: žmogus praleidžia 1, 3 ir 14 dienų iš eilės. Klysta kas `kas`-tą klausimą. */
function sesiasdesimt(kas) {
  pakeisk({ ...tuscia(), pradzia: T, eile: [...BAZINE], planas: septynios(BAZINE, pamokos), testas: { kada: T, atsakymai: {}, aktualu: [] } });
  const praleista = new Set([5, 12, 13, 14, ...Array.from({ length: 14 }, (_, i) => 25 + i)]), eil = []; let n = 0;
  for (let d = 0; d < 60; d++) {
    if (praleista.has(d)) continue;
    const t = diena(d), dp = dienosPlanas(b, T3, t), e = kartojimoEile(b, t, klausimasPagal, dp.forma), gr = praleista.has(d - 1);
    const sv = sveikinimas(b, dp, t), kt = e.kiek ? kartojimoTekstas(b, dp, klausimasPagal(e.eile[0]).pamoka.id, t) : '';
    const klaidos = e.eile.slice(0, e.kiek).filter((id) => { const k = ++n % kas === 0; atsakyk(id, k ? 1 : 3, t); return k; }).length;
    const p = visosPamokos.find((x) => x.id === dp.pamoka.id); if (p) baikPamoka(p, t); baikSituacija(dienosPlanas(b, T3, t).situacija.id, 'gera', t);
    eil.push({ d, gr, sv, kt, viso: e.viso, kiek: e.kiek, kart: kartojimoMin(e.kiek + klaidos), min: kartojimoMin(e.kiek + klaidos) + (p?.min ?? 0) + 3, grizta: dp.grizta, pamoka: Boolean(p) });
  }
  return eil;
}
test('60 dienų su 1, 3 ir 14 dienų pertraukomis: kartojimas telpa, diena – iki 15 min., grįžus be bausmės', () => {
  for (const kas of [3, 5, 1000]) {
    const eil = sesiasdesimt(kas), blog = (x) => `klysta kas ${kas}, ${x.d + 1} diena: ${JSON.stringify(x)}`;
    assert.equal(eil.length, 42);
    for (const x of eil) {
      assert.ok(x.kiek <= KRUVOS_RIBA, blog(x)); assert.ok(x.kart <= 10, blog(x)); assert.ok(x.min <= 15, blog(x));
      assert.doesNotMatch(`${x.sv} ${x.kt}`, /praleid|vėluoj|skol|prarad|deja|nuobaud|serij/i, blog(x));
    }
    for (const d of [15, 39]) { const x = eil.find((y) => y.d === d); assert.ok(x.grizta, blog(x)); assert.ok(x.kiek <= GRIZUS_RIBA, blog(x)); assert.ok(x.min <= 13, blog(x)); }
    for (let i = 1; i < eil.length; i++) assert.ok(eil[i].pamoka || eil[i - 1].pamoka, `dvi dienos iš eilės be pamokos: ${blog(eil[i])}`);
    // Po ilgos pertraukos susikaupusi krūva turi tirpti, o ne augti.
    const po = eil.filter((x) => x.d >= 40); assert.ok(po.at(-1).viso < po[0].viso * 0.75 && Math.max(...po.slice(5).map((x) => x.viso)) < po[0].viso + 1, blog(po.at(-1)));
  }
});
