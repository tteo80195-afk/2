import test from 'node:test';
import assert from 'node:assert/strict';
import { rezultatas, dabartinis, vertink, geresnis } from '../js/ritmas.js';
const eile = (t, n = 30) => Array.from({ length: n }, (_, i) => i * 60000 / t);
test('tempas: 90, 110 ir 135 per minutę įvardijami teisingai', () => {
  for (const [t, kaip] of [[90, 'letai'], [100, 'gerai'], [110, 'gerai'], [120, 'gerai'], [135, 'greitai']]) { const r = rezultatas(eile(t)); assert.equal(r.tempas, t); assert.equal(r.kaip, kaip); assert.equal(r.pataike, kaip === 'gerai' ? 29 : 0); assert.equal(r.is, 29); }
  assert.equal(vertink(dabartinis(eile(110, 5))), 'gerai'); assert.equal(dabartinis([5]), null);
});
test('geriausias bandymas: pataikymai, paskui be garso, paskui arčiau 110', () => {
  const a = { tempas: 110, pataike: 20 }; assert.ok(geresnis({ tempas: 100, pataike: 21 }, a) > 0); assert.ok(geresnis({ tempas: 105, pataike: 20, be: true }, a) > 0); assert.ok(geresnis({ tempas: 118, pataike: 20 }, a) < 0);
});
