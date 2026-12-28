// Daug dienų iš eilės: ką „Šiandien“ siūlo ir ką sako.
import test from 'node:test';
import assert from 'node:assert/strict';
import { BAZINE, septynios, dienosPlanas, kartojimoEile, GRIZUS_RIBA } from '../js/planas.js';
import { sveikinimas, kartojimoTekstas, kartojimoMin } from '../js/sveikinimai.js';
import { APIE, SVEIKINIMAI } from '../turinys/apie.js';
import { pamokos, visosPamokos, keliai, situacijos, klausimasPagal } from '../turinys/index.js';
import { b, pakeisk, tuscia, baikPamoka, baikSituacija, atsakyk } from '../js/busena.js';

const T = new Date(2026, 11, 28, 19).getTime(), diena = (n) => { const d = new Date(T); d.setDate(d.getDate() + n); return d.getTime(); };
const T3 = { pamokos, situacijos };
const pradek = (eile = BAZINE) => pakeisk({ ...tuscia(), eile, planas: septynios(eile, pamokos) });
const kartok = (dp, t, klysta = () => false) => { const e = kartojimoEile(b, t, klausimasPagal, dp.forma); e.eile.slice(0, e.kiek).forEach((id, i) => atsakyk(id, klysta(i) ? 1 : 3, t)); };
function gyvenk(t, klysta) {
  const dp = dienosPlanas(b, T3, t); kartok(dp, t, klysta);
  if (dp.pamoka.id && !dp.pamoka.atlikta) baikPamoka(pamokos.find((p) => p.id === dp.pamoka.id), t);
  const s = dienosPlanas(b, T3, t).situacija.id; const pries = structuredClone(b);
  baikSituacija(s, 'gera', t); return { dp, s: situacijos.find((x) => x.id === s), pries };
}

test('situacija eina po savo pamokos, sritis – daugiausia dvi dienos iš eilės', () => {
  for (const eile of [BAZINE, [...BAZINE].reverse(), ['teises', 'pinigai', 'pagalba', 'krize', 'mastymas', 'kunas', 'igudziai']]) {
    pradek(eile); let sr = [];
    for (let d = 0; d < 14; d++) {
      const { s, pries } = gyvenk(diena(d)); sr.push(s.sritis);
      const pabodo = sr.length > 2 && sr.at(-2) === sr.at(-3) ? sr.at(-2) : null;
      const mokytos = situacijos.filter((x) => pries.baigtos[x.pamoka] && !pries.situacijos[x.id] && x.sritis !== pabodo);
      if (mokytos.length) assert.ok(mokytos.includes(s), `${d + 1} diena: ${s.id}, nors laukia ${mokytos.map((x) => x.id)}`);
      assert.ok(!(sr.length > 2 && new Set(sr.slice(-3)).size === 1), sr.join());
    }
  }
});
test('pasisveikinimai: per 7 dienas nė vienas nepasikartoja, kiekvienam metui bent 6', () => {
  for (const [k, sar] of Object.entries(SVEIKINIMAI)) assert.ok(new Set(sar).size >= 6, k);
  pradek(); gyvenk(diena(0));
  for (const v of [2, 8, 14, 20]) { const m = []; for (let d = 1; d <= 7; d++) { const t = new Date(diena(d)); t.setHours(v); if (v === 2) t.setDate(t.getDate() + 1);
    b.baigtos['pagalba-1'].kada = t.getTime() - 864e5; m.push(sveikinimas(b, dienosPlanas(b, T3, t.getTime()), t.getTime())); } assert.equal(new Set(m).size, 7, m.join(' | ')); }
});
test('kartojimo tekstas mini pamokos temą, laikas – pagal klausimų kiekį', () => {
  assert.deepEqual(Object.keys(APIE).sort(), visosPamokos.map((p) => p.id).sort());
  pradek(['teises', 'pinigai', 'pagalba', 'krize', 'mastymas', 'kunas', 'igudziai']); gyvenk(diena(0));
  const dp = dienosPlanas(b, T3, diena(1)), t = kartojimoTekstas(b, dp, klausimasPagal(dp.kartojimas.pirma).pamoka.id, diena(1));
  assert.match(t, /policiją/); assert.match(t, /[Vv]akar/);
  assert.ok(kartojimoMin(10) > kartojimoMin(4)); assert.equal(kartojimoMin(1), 1);
});
test('po pertraukos: penki klausimai visai dienai, be gėdinimo, rytoj vėl įprastai', () => {
  pradek(); for (let d = 0; d < 6; d++) gyvenk(diena(d));
  const t = diena(11); let dp = dienosPlanas(b, T3, t);
  assert.ok(dp.kartojimas.viso > GRIZUS_RIBA); assert.equal(dp.kartojimas.kiek, 5); assert.equal(sveikinimas(b, dp, t), 'Seniai nesimatėm.');
  assert.match(kartojimoTekstas(b, dp, 'krize-1', t), /nuo lengvo/);
  const e = kartojimoEile(b, t, klausimasPagal); atsakyk(e.eile[0], 3, t + 1); dp = dienosPlanas(b, T3, t + 2);
  assert.equal(dp.kartojimas.kiek, 4, 'atsakius pirmą, riba lieka ta pati'); kartok(dp, t + 3);
  dp = dienosPlanas(b, T3, t + 4); assert.equal(dp.kartojimas.kiek, 0); assert.ok(dp.kartojimas.atlikta);
  assert.equal(dienosPlanas(b, T3, diena(12)).grizta, false);
});
test('po 56 pamokų: 14 dienų kasdien yra ką kartoti ir situacija, kas savaitę – sena pamoka', () => {
  pradek(); let n = 0; for (; Object.keys(b.baigtos).length < 56; n++) { assert.ok(n < 90, 'kartojimas per ilgai stabdo pamokas'); gyvenk(diena(n), (i) => i % 5 === 0); }
  const senos = [], sit = [];
  for (let d = n; d < n + 28; d++) { const t = diena(d), { dp, s } = gyvenk(t, (i) => i % 6 === 0);
    assert.ok(dp.forma); assert.ok(dp.kartojimas.kiek > 0, `${d}: nėra ko kartoti`); assert.ok(dp.kartojimas.pirma); sit.push(s.id); if (dp.pamoka.id) senos.push(dp.pamoka.id); assert.ok(sveikinimas(b, dp, t)); }
  assert.equal(new Set(sit.slice(0, 14)).size, 14); assert.equal(senos.length, 4); assert.equal(new Set(senos).size, 4);
});
