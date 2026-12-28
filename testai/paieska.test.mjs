import { test } from 'node:test';
import assert from 'node:assert/strict';
import { indeksas, ieskok } from '../js/paieska.js';
import { pamokos, situacijos, kortelesKrizei as korteles } from '../turinys/index.js';
import { RAKTAZODZIAI } from '../turinys/raktazodziai.js';
const ind = indeksas({ pamokos, situacijos, korteles, raktazodziai: RAKTAZODZIAI });
test('raktažodžiai rodo tik į esamą turinį', () => {
  const yra = new Set([...pamokos, ...korteles].map((x) => x.id));
  assert.deepEqual(Object.keys(RAKTAZODZIAI).filter((id) => !yra.has(id)), []);
  assert.deepEqual(pamokos.filter((p) => !RAKTAZODZIAI[p.id]).map((p) => p.id), []);
});
const pirmi = (q, n = 4) => ieskok(ind, q).slice(0, n).map((x) => x.id);
test('randa pagal kitą galūnę ir be lietuviškų raidžių', () => {
  for (const q of ['nuoma', 'nuomos', 'nuomotojas', 'NUOMA ']) assert.ok(pirmi(q).some((id) => id.startsWith('teises')), `${q}: ${pirmi(q)}`);
  assert.deepEqual(pirmi('kūdikis'), pirmi('kudikis'));
  for (const [q, id] of [['alga', 'teises-2'], ['kraujas', 'kraujas'], ['sirena', 'krize-1'], ['insultas', 'insultas'], ['kava', 'kunas'], ['smalkės', 'smalkes'], ['policija', 'teises-1'], ['mazgas', 'igudziai'], ['nudegimas', 'nudeg'], ['nuomotojas', 'teises-3'], ['infarktas', 'krutine'], ['sukčiai', 'skambutis'], ['darbdavys nemoka', 'teises-2'], ['imunitetas', 'kunas-2']]) assert.ok(pirmi(q).some((x) => x.startsWith(id)), `${q}: ${pirmi(q)}`);
});
test('visi žodžiai turi tikti, o tuščia užklausa nieko negrąžina', () => {
  assert.deepEqual(ieskok(ind, ''), []); assert.deepEqual(ieskok(ind, ' ? '), []); assert.deepEqual(ieskok(ind, 'kraujas zzzzqq'), []);
});
