import test from 'node:test';
import assert from 'node:assert/strict';
process.env.TZ = 'Europe/Vilnius';
import { DIENA, KLYDAU, SPEJAU, PRISIMINIAU, LENGVA, MAX_DIENU, tikimybe, dienosPradzia, pridekDienu, dienuTarp, nauja, ivertink, laikasKartoti, atmintis, prognoze } from '../js/kartojimas.js';

const T = new Date(2026, 5, 10, 15, 0).getTime();
const po = (k, g) => ivertink(k, g, k.kitas + 3 * 3600000);

test('tikimybė prisiminti: iškart 100 %, po S dienų 90 %, mažėja', () => {
  assert.equal(tikimybe(0, 5), 1);
  assert.ok(Math.abs(tikimybe(5, 5) - 0.9) < 1e-9);
  for (let d = 1; d < 100; d++) assert.ok(tikimybe(d, 7) < tikimybe(d - 1, 7));
});
test('nauja kortelė klausiama rytoj, o ne šiandien', () => {
  const k = nauja(T);
  assert.deepEqual(laikasKartoti({ a: k }, T), []);
  assert.deepEqual(laikasKartoti({ a: k }, pridekDienu(T, 1)), ['a']);
  assert.equal(dienuTarp(T, k.kitas), 1);
});
test('naktis iki 4 val. dar priklauso vakarykštei dienai', () => {
  const naktis = new Date(2026, 5, 11, 1, 30).getTime();
  assert.equal(dienuTarp(T, naktis), 0);
  assert.equal(dienuTarp(T, new Date(2026, 5, 11, 4, 0).getTime()), 1);
});
test('vasaros laiko posūkis dienų nesugadina', () => {
  for (const [m, d] of [[2, 28], [9, 24]]) {
    const a = new Date(2026, m, d, 20).getTime();
    for (let n = 1; n < 5; n++) { assert.equal(dienuTarp(a, pridekDienu(a, n)), n); assert.equal(new Date(pridekDienu(a, n)).getHours(), 4); }
  }
  assert.ok(Math.abs(dienosPradzia(T) - T) < DIENA);
});
test('tarpai ilgėja, kai prisimeni, ir trumpėja, kai pamiršti', () => {
  let k = nauja(T), buves = 0;
  for (let i = 0; i < 6; i++) { k = po(k, PRISIMINIAU); const t = dienuTarp(k.paskut, k.kitas); assert.ok(t > buves, `${t} > ${buves}`); buves = t; }
  assert.ok(buves > 60);
  const S = k.S; k = po(k, KLYDAU);
  assert.equal(dienuTarp(k.paskut, k.kitas), 1); assert.ok(k.S < S); assert.equal(k.klaidos, 1);
});
test('lengva > prisiminiau > spėjau', () => {
  const k = po(nauja(T), PRISIMINIAU);
  const [a, b, c] = [SPEJAU, PRISIMINIAU, LENGVA].map((g) => po(k, g).S);
  assert.ok(a < b && b < c);
});
test('ribos: niekada NaN, niekada ilgiau nei metai', () => {
  let k = nauja(T);
  for (let i = 0; i < 400; i++) { k = po(k, [1, 2, 3, 4, 4, 4, 4][(i * 7 + (i >> 2)) % 7]); assert.ok(Number.isFinite(k.S) && Number.isFinite(k.D) && k.S <= MAX_DIENU && k.S > 0 && k.D >= 1 && k.D <= 10); }
  assert.throws(() => ivertink(k, 5, T), RangeError);
});
test('pavėlavęs atsakymas skaičiuojamas pagal tikrą laiką', () => {
  const k = po(nauja(T), PRISIMINIAU);
  assert.ok(ivertink(k, PRISIMINIAU, pridekDienu(k.kitas, 20)).S > ivertink(k, PRISIMINIAU, k.kitas).S);
});
test('eilė: pirma tos, kurias greičiausiai pamirši; atmintis ir prognozė', () => {
  const s = { stipri: { S: 30, D: 5, paskut: T, kitas: T, kartai: 3, klaidos: 0 }, silpna: { S: 1, D: 5, paskut: T, kitas: T, kartai: 1, klaidos: 0 } };
  assert.deepEqual(laikasKartoti(s, pridekDienu(T, 10)), ['silpna', 'stipri']);
  assert.equal(laikasKartoti(s, pridekDienu(T, 10), 1).length, 1);
  assert.equal(atmintis([], T), null);
  assert.deepEqual(prognoze(s, T, 3), [2, 0, 0]);
  assert.deepEqual(prognoze({ a: nauja(T) }, T, 3), [0, 1, 0]);
});
