// Žaislai be naršyklės: visus galima užbaigti spaudant tai, kas matoma, ir piešinys niekada nesugenda.
import test from 'node:test';
import assert from 'node:assert/strict';
import { ZAISLAI } from '../js/piesiniai/zaislai.js';

for (const [v, z] of Object.entries(ZAISLAI)) test(`žaislas „${v}“ užbaigiamas ir nesugenda`, () => {
  const tikrink = (b) => {
    const s = z.pies(b); assert.doesNotMatch(s, /undefined|NaN|null/, v);
    assert.equal((s.match(/<g/g) ?? []).length, (s.match(/<\/g>/g) ?? []).length);
    const t = z.sako(b); assert.ok(t && t.length <= 190, `${v}: ${t?.length}`); assert.equal((t.match(/\*\*/g) ?? []).length % 2, 0);
    assert.ok(z.mygt(b).some((m) => !m.iks) || z.gana(b), `${v}: nėra ką spausti`);
  };
  for (let s = 1; s <= 30; s++) { // skirtingos paspaudimų eilės
    let x = s; const rnd = () => (x = (x * 16807) % 2147483647) / 2147483647;
    const b = z.pradzia(); tikrink(b); assert.ok(!z.gana(b), v);
    let n = 0; while (!z.gana(b) && n++ < 400) { const m = z.mygt(b).filter((y) => !y.iks); z.daryk(b, m[Math.floor(rnd() * m.length)].k, rnd); tikrink(b); }
    assert.ok(z.gana(b), `${v}: neužbaigiamas`);
  }
});
test('DNR poros ir evoliucija rodo tiesą', () => {
  const d = ZAISLAI.dnr, b = d.pradzia(); d.daryk(b, 'C'); assert.equal(b.i, 0); for (const r of 'TACGTC') d.daryk(b, r); assert.equal(b.i, 6);
  const e = ZAISLAI.evoliucija, k = e.pradzia(), dalis = () => k.v.filter((x) => x === 2).length / k.v.filter(Boolean).length, pr = dalis();
  e.daryk(k, 'vaistas'); e.daryk(k, 'daugink'); assert.ok(dalis() > pr * 4);
});
