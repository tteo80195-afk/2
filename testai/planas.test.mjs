import test from 'node:test';
import assert from 'node:assert/strict';
import { BAZINE, sriciuEile, septynios, kitaPamoka, dienosPlanas, sritiesPazanga } from '../js/planas.js';
import { pamokos, situacijos, klausimasPagal } from '../turinys/index.js';
import { b, tuscia, sutvarkyk, pakeisk, baikPamoka, baikSituacija, atsakyk, pridekLaiko } from '../js/busena.js';
import { pridekDienu, laikasKartoti } from '../js/kartojimas.js';
import { parinkIssuki } from '../js/ekranai/issukis.js';
import { issukiai } from '../turinys/issukiai.js';
import { darbaiRodyti } from '../js/siandien-darbas.js';

const T = new Date(2026, 5, 10, 15, 0).getTime();
test('eilė: pirma aktualu, tada nežinoma, visada visos 7', () => {
  const e = sriciuEile({ kunas: 'klaida', pagalba: 'gerai' }, ['pinigai']);
  assert.equal(e[0], 'pinigai'); assert.equal(e[1], 'kunas'); assert.deepEqual([...e].sort(), [...BAZINE].sort());
});
test('7 dienų planas – po vieną pamoką iš srities', () => {
  const p = septynios(BAZINE, pamokos);
  assert.equal(p.length, 7); assert.equal(new Set(p.map((x) => x.split('-')[0])).size, 7);
});
test('visos 56 pamokos ateina po vieną ir nesikartoja, paskui – null', () => {
  pakeisk({ ...tuscia(), eile: BAZINE, planas: septynios(BAZINE, pamokos) });
  const matyta = [];
  for (let id; (id = kitaPamoka(b, pamokos)); ) { matyta.push(id); baikPamoka(pamokos.find((p) => p.id === id), T); assert.ok(matyta.length <= 56); }
  assert.equal(new Set(matyta).size, 56);
  for (let i = 0; i < 8; i++) assert.equal(new Set(matyta.slice(i * 7, i * 7 + 7).map((x) => x.split('-')[0])).size, 7, 'sritys keičiasi');
});
test('diena: pamoka → situacija → rytoj kartojimas', () => {
  pakeisk({ ...tuscia(), eile: BAZINE, planas: septynios(BAZINE, pamokos) });
  let d = dienosPlanas(b, { pamokos, situacijos }, T);
  assert.equal(d.kartojimas.kiek, 0); assert.equal(d.pamoka.id, 'pagalba-1'); assert.ok(d.situacija.poPamokos && d.situacija.id.startsWith('pagalba-'), 'iš anksto rodoma istorija, kuri ateis po pamokos'); const zadeta = d.situacija.id;
  baikPamoka(pamokos.find((p) => p.id === 'pagalba-1'), T);
  d = dienosPlanas(b, { pamokos, situacijos }, T);
  assert.ok(d.pamoka.atlikta); assert.equal(d.situacija.id, zadeta);
  baikSituacija(d.situacija.id, 'gera', T);
  assert.ok(dienosPlanas(b, { pamokos, situacijos }, T).situacija.atlikta);
  const R = pridekDienu(T, 1) + 1, r = dienosPlanas(b, { pamokos, situacijos }, R);
  assert.ok(r.kartojimas.kiek >= 2); assert.equal(r.pamoka.id, 'krize-1'); assert.ok(!r.pamoka.atlikta);
  for (const id of laikasKartoti(b.korteles, R)) { assert.ok(klausimasPagal(id)); atsakyk(id, 3, R); }
  assert.ok(dienosPlanas(b, { pamokos, situacijos }, R).kartojimas.atlikta);
  assert.ok(sritiesPazanga(b, 'pagalba', pamokos, R).atmintis === 1);
});
test('pakartota pamoka neištrina kortelių istorijos', () => {
  const k = structuredClone(b.korteles['pagalba-1.0']);
  baikPamoka(pamokos[0], pridekDienu(T, 2));
  assert.deepEqual(b.korteles['pagalba-1.0'], k); assert.equal(b.baigtos['pagalba-1'].kartai, 2);
});
test('kopija: tinkama grįžta, sugadinta nesprogdina', () => {
  pridekLaiko(120, T);
  assert.deepEqual(sutvarkyk(JSON.parse(JSON.stringify(b))), JSON.parse(JSON.stringify(b)));
  for (const x of [null, [], 'a', {}, { versija: 2 }]) assert.throws(() => sutvarkyk(x));
  const s = sutvarkyk({ versija: 1, korteles: { a: { S: 'x' }, b: null }, baigtos: { c: 5 }, planas: [1, 'pagalba-1'], issukiai: ['x', { id: 'i', kada: 1 }], nustatymai: null, dienos: [] });
  assert.deepEqual([s.korteles, s.baigtos, s.planas, s.issukiai.length, s.nustatymai.tema], [{}, {}, ['pagalba-1'], 1, 'auto']);
});
test('iššūkiai: iš matytų sričių, nesikartoja, paskui grįžta seniausias', () => {
  const s = { ...tuscia(), baigtos: { 'kunas-1': { kada: 1 } } }, m = new Set();
  assert.ok(parinkIssuki(s, issukiai).startsWith('i-kun'));
  for (let i = 0; i < issukiai.length; i++) { const id = parinkIssuki(s, issukiai); assert.ok(!m.has(id)); m.add(id); assert.notEqual(parinkIssuki(s, issukiai, id), id); s.issukiai.push({ id, kada: i + 1 }); }
  assert.equal(parinkIssuki(s, issukiai), s.issukiai[0].id, 'visi padaryti – grįžta seniausias');
  assert.equal(m.size, issukiai.length);
});

test('dienos priminimas: tik iš anksčiau baigtų pamokų, tą pačią dieną nesikeičia, kitą – kitas', async () => {
  const { dienosPriminimas } = await import('../js/planas.js');
  const P = [{ id: 'a', sritis: 'pinigai', issinesk: ['1', '2', '3'] }, { id: 'b', sritis: 'kunas', issinesk: ['4', '5'] }];
  const d = new Date(2026, 11, 28, 12).getTime(), para = 86400000;
  assert.equal(dienosPriminimas({ baigtos: {} }, P, d), null);
  assert.equal(dienosPriminimas({ baigtos: { a: { kada: d } } }, P, d), null);
  const b = { baigtos: { a: { kada: d - 3 * para }, b: { kada: d - 2 * para } } };
  assert.equal(dienosPriminimas(b, P, d).t, dienosPriminimas(b, P, d + 3600e3).t);
  const sesios = Array.from({ length: 5 }, (_, i) => dienosPriminimas(b, P, d + i * para).t);
  assert.equal(new Set(sesios).size, 5);
});
test('vienas dalykas šiandienai: tą dieną primena, kitą vieną kartą klausia, paskui tyli', () => {
  const D = 864e5, d = { [pamokos[0].id]: { kada: T, b: 'vakare' } };
  assert.equal(darbaiRodyti(d, pamokos, T + 5 * 36e5)[0].rusis, 'vakare');
  assert.equal(darbaiRodyti(d, pamokos, T + D)[0].rusis, 'klausimas');
  assert.deepEqual(darbaiRodyti({ [pamokos[0].id]: { kada: T, b: 'vakare', klausta: T + D } }, pamokos, T + 2 * D), []);
  assert.deepEqual(darbaiRodyti(d, pamokos, T + 9 * D), []);
  for (const b of ['padaryta', 'ne']) assert.deepEqual(darbaiRodyti({ [pamokos[0].id]: { kada: T, b } }, pamokos, T + D), []);
  assert.deepEqual(sutvarkyk({ versija: 1, darbai: { a: { kada: 'x', b: 'vakare' }, b: { kada: 1, b: 'kitkas' }, c: { kada: 1, b: 'ne' } } }).darbai, { c: { kada: 1, b: 'ne' } });
});

test('Ko nežinojai teste, nuo to ir pradedi: alga – tai pamoka apie algą, o ne apie policiją', async () => {
  const { TESTAS } = await import('../turinys/index.js');
  for (const q of TESTAS) if (q.pamoka) assert.equal(pamokos.find((p) => p.id === q.pamoka)?.sritis, q.sritis, `${q.sritis}: ${q.pamoka}`);
  const p = septynios(BAZINE, pamokos, {}, { teises: 'teises-2', pinigai: 'pinigai-5' });
  assert.ok(p.includes('teises-2') && p.includes('pinigai-5') && !p.includes('teises-1') && p.length === 7);
  assert.ok(septynios(BAZINE, pamokos, { 'teises-2': { kada: 1 } }, { teises: 'teises-2' }).includes('teises-1'), 'jau baigtos antrą kartą nesiūlo');
});
