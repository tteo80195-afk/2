import { test } from 'node:test';
import assert from 'node:assert/strict';
import { indeksas, ieskok } from '../js/paieska.js';
import { visosPamokos as pamokos, situacijos, kortelesKrizei as korteles } from '../turinys/index.js';
import { TRUMPAI, trumpai } from '../turinys/trumpai.js';
import { SALTINIAI } from '../turinys/saltiniai.js';
import { RAKTAZODZIAI } from '../turinys/raktazodziai.js';
const ind = indeksas({ pamokos, situacijos, korteles, raktazodziai: RAKTAZODZIAI });
test('raktažodžiai rodo tik į esamą turinį', () => {
  const yra = new Set([...pamokos, ...korteles].map((x) => x.id));
  assert.deepEqual(Object.keys(RAKTAZODZIAI).filter((id) => !yra.has(id)), []);
  assert.deepEqual(pamokos.filter((p) => !p.kelias && !RAKTAZODZIAI[p.id]).map((p) => p.id), []);
});
const pirmi = (q, n = 4) => ieskok(ind, q).slice(0, n).map((x) => x.id);
test('randa pagal kitą galūnę ir be lietuviškų raidžių', () => {
  for (const q of ['nuoma', 'nuomos', 'nuomotojas', 'NUOMA ']) assert.ok(pirmi(q).some((id) => id.startsWith('teises')), `${q}: ${pirmi(q)}`);
  assert.deepEqual(pirmi('kūdikis'), pirmi('kudikis'));
  for (const [q, id] of [['alga', 'teises-2'], ['kraujas', 'kraujas'], ['sirena', 'sirena'], ['insultas', 'insultas'], ['kava', 'kunas'], ['smalkės', 'smalkes'], ['policija', 'policija'], ['mazgas', 'igudziai'], ['nudegimas', 'nudeg'], ['nuomotojas', 'teises-3'], ['infarktas', 'krutine'], ['sukčiai', 'skambutis'], ['darbdavys nemoka', 'teises-2'], ['imunitetas', 'kunas-2']]) assert.ok(pirmi(q).some((x) => x.startsWith(id)), `${q}: ${pirmi(q)}`);
});
test('visi žodžiai turi tikti, o tuščia užklausa nieko negrąžina', () => {
  assert.deepEqual(ieskok(ind, ''), []); assert.deepEqual(ieskok(ind, ' ? '), []); assert.deepEqual(ieskok(ind, 'nuoma zzzzqq'), []); assert.equal(pirmi('kraujas zzzzqq')[0], 'kraujas', 'krizei užtenka vieno stipraus žodžio');
});

test('krizė: pirma visada tinkama „Kas dabar?“ kortelė', () => {
  const KRIZES = { kraujas: 'kraujas', gaisras: 'gaisras', dega: 'gaisras', sirena: 'sirena', dronas: null, infarktas: 'krutine', evakuacija: 'evakuacija', 'negaliu kvėpuoti': null, dūsta: null, mentai: 'policija', policija: 'policija', tokas: 'elektra', uzspringo: 'uzspringo', nudegiau: 'nudege', 'nėra elektros': 'elektra', smalkes: 'smalkes', insultas: 'insultas', nualpo: 'samone', bite: 'alergija', traukuliai: 'traukuliai', paklydau: 'miskas', sukciai: 'skambutis', panika: 'panika', potvynis: 'vanduo', bomba: 'radinys', 'ką daryti, jei nekvėpuoja': 'nekvepuoja', 'skauda sirdi': 'krutine' };
  for (const [q, id] of Object.entries(KRIZES)) { const x = ieskok(ind, q)[0]; assert.equal(x?.rusis, 'dabar', `${q}: ${pirmi(q)}`); if (id) assert.equal(x.id, id, `${q}: ${pirmi(q)}`); }
});
test('kasdieniai žodžiai randa savo pamoką tarp pirmų trijų', () => {
  for (const [q, id] of Object.entries({ alga: 'teises-2', vokelis: 'pinigai-6', miegas: 'kunas-4', nuoma: 'teises-3', kreditas: 'pinigai-2', antibiotikai: 'kunas-2', seimas: 'teises-4', prezidentas: 'teises-5', garantija: 'pinigai-8', infliacija: 'pinigai-4', padanga: 'igudziai-5', radijas: 'krize-5' })) assert.ok(pirmi(q, 3).includes(id), `${q}: ${pirmi(q)}`);
  assert.equal(pirmi('miegas')[0], 'kunas-4');
});

test('naujos krizės: tinkama kortelė pirma', () => {
  const Q = { 'nenoriu gyventi': 'sunku', savižudybė: 'sunku', nusižudyti: 'sunku', nebegaliu: 'sunku', 'viskas beprasmiška': 'sunku', 'noriu mirti': 'sunku', skęsta: 'skesta', 'vaikas skęsta': 'skesta', 'trenkė elektra': 'srove', nutrenkė: 'srove', 'prarijo tablečių': 'nuodai', 'išgėrė valiklio': 'nuodai', apsinuodijo: 'nuodai', muša: 'namai', 'bijau namuose': 'namai', smurtas: 'namai', 'kvepia dujomis': 'dujos', dujos: 'dujos', smalkės: 'smalkes' };
  for (const [q, id] of Object.entries(Q)) assert.equal(ieskok(ind, q)[0]?.id, id, `${q}: ${pirmi(q)}`);
  for (const q of ['nenoriu gyventi', 'savizudybe', 'nusižudyti', 'nebegaliu', 'viskas beprasmiška']) assert.deepEqual(pirmi(q, 9), ['sunku'], q);
  assert.notEqual(pirmi('negaliu kvėpuoti')[0], 'sunku');
});
test('panikoje rašoma fraze: kortelė vis tiek pirma', () => {
  const Q = { 'dega butas': ['gaisras'], 'namuose dega': ['gaisras'], 'dūsta žmogus': ['uzspringo', 'alergija'], 'vaikas dūsta': ['uzspringo', 'vaikas', 'kudikis'], nukrito: ['nekvepuoja', 'samone'], 'žmogus nukrito': ['nekvepuoja', 'samone'], griuvo: ['nekvepuoja'], uždūsta: ['uzspringo'], 'mamai skauda krūtinę': ['krutine'], 'draugas nenori gyventi': ['sunku'], 'kraujuoja ranka': ['kraujas'], 'stipriai kraujuoja koja': ['kraujas'], 'vyras muša': ['namai'], 'nebegaliu kvėpuoti': ['alergija', 'uzspringo', 'panika', 'krutine'] };
  for (const [q, id] of Object.entries(Q)) assert.ok(id.includes(pirmi(q)[0]), `${q}: ${pirmi(q)}`);
  for (const [q, id] of [['vyras neatsibunda', 'nekvepuoja'], ['prievarta', 'namai'], ['užtvindė kaimynas', 'vanduo']]) assert.equal(pirmi(q)[0], id, q);
  for (const q of ['mašina nevažiuoja', 'pavogė telefoną']) assert.notEqual(pirmi(q)[0], 'sirena', q);
  assert.deepEqual(pirmi('noriu valgyti').includes('sunku'), false);
});
test('antra partija: 15 užklausų randa savo kortelę, 15 be kortelės – neapsimeta', () => {
  const YRA = { 'lūžo koja': 'luzis', 'lūžo ranka': 'luzis', išniro: 'luzis', avarija: 'avarija', 'partrenkė mašina': 'avarija', gyvatė: 'gyvate', 'įkando gyvatė': 'gyvate', šąla: 'susalo', sušalo: 'susalo', perkaito: 'perkaito', 'saulės smūgis': 'perkaito', 'susitrenkė galvą': 'galva', 'krito ant galvos': 'galva', 'pasiklydo vaikas': 'dingo', 'nerandu vaiko': 'dingo', 'dingo vaikas': 'dingo' };
  for (const [q, id] of Object.entries(YRA)) { const r = ieskok(ind, q); assert.equal(r[0]?.id, id, `${q}: ${pirmi(q)}`); assert.ok(r.tikros > 0, q); assert.equal(trumpai(q), undefined, q); }
  const TR = { apiplėšė: 'apiplese', pavogė: 'apiplese', 'pavogė piniginę': 'apiplese', 'šuo įkando': 'sun-ikando', 'įkando katė': 'sun-ikando', pagimdė: 'gimdo', 'žmona gimdo': 'gimdo', erkė: 'erke', 'įsisiurbė erkė': 'erke' };
  for (const [q, id] of Object.entries(TR)) assert.equal(trumpai(q)?.id, id, q);
  for (const q of ['skauda dantį', 'užstrigo lifte', 'karščiuoja vaikas', 'pamečiau raktus', 'pilvo skausmas', 'žemės drebėjimas']) { const r = ieskok(ind, q); assert.ok(!r.tikros, `${q}: ${pirmi(q)}`); assert.equal(trumpai(q), undefined, q); }
  for (const x of TRUMPAI) for (const s of x.s) assert.ok(SALTINIAI[s], s);
});
