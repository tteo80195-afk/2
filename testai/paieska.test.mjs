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
test('kai blogiausia: „Nebenori gyventi“ randama iš įprastų frazių, o kasdieniai žodžiai jos nerodo', () => {
  const TAIP = ['noriu numirti', 'noriu mirt', 'geriau manęs nebūtų', 'geriau būčiau negimusi', 'nebenoriu nieko', 'nenoriu gyventi', 'nebenoriu gyvent', 'nusižudyti', 'nusizudysiu', 'savižudybė', 'pasikarti', 'pjaustausi', 'pjaustau sau rankas', 'žaloju save', 'žalojuosi', 'noriu susižaloti', 'nebegaliu', 'nebegaliu daugiau', 'nebematau prasmės', 'viskas beprasmiška', 'noriu išnykti', 'niekam manęs nereikia', 'visiems be manęs būtų geriau', 'pavargau gyventi', 'noriu užmigti ir nepabusti', 'draugas nori nusižudyti', 'persipjauti venas', 'nekenčiu savęs', 'nebeištveriu', 'gyvenimas neturi prasmės', 'noriu viską baigti', 'galvoju apie mirtį', 'nušokti nuo tilto', 'kam gyventi', 'NORIU MIRTI!!!'];
  for (const q of TAIP) for (const x of [q, q.normalize('NFD').replace(/[\u0300-\u036f]/g, '')]) assert.deepEqual(pirmi(x, 9), ['sunku'], x);
  for (const q of ['pamečiau pasą', 'pasas', 'pamečiau raktus', 'nenoriu dirbti', 'noriu miego', 'noriu numesti svorio', 'nenoriu mokėti', 'neturiu pinigų', 'nebegaliu kvėpuoti', 'mirė senelis', 'pasikartoti', 'nenoriu valgyti', 'nieko nevalgiau', 'mirė telefonas', 'nenoriu eiti į mokyklą', 'susižalojo ranką', 'iššoko pro langą', 'noriu namo', 'pavargau nuo darbo', 'kaip nustoti rūkyti', 'noriu nusipirkti butą', 'mirtis', 'kartis']) assert.ok(!pirmi(q, 9).includes('sunku'), q);
});
test('trečia partija: šaudo, astma, trumpi atsakymai ir klaidingi radiniai', () => {
  for (const [q, id] of [['šaudo', 'saudo'], ['puola su peiliu', 'saudo'], ['astma', 'astma'], ['dūsta astma', 'astma'], ['peilis', 'kraujas']]) assert.equal(pirmi(q)[0], id, q);
  for (const [q, id] of Object.entries({ smaugia: 'smaugia', 'nukrito cukrus': 'cukrus', 'žemas cukrus': 'cukrus', diabetas: 'cukrus', 'nupjovė pirštą': 'pirstas', 'į akį pateko': 'akis', 'valiklis akyse': 'akis', 'išmušė dantį': 'dantis', 'kraujas iš nosies': 'nosis', 'prarijo bateriją': 'baterija', išprievartavo: 'po-smurto', 'jodo tabletės': 'jodas', radiacija: 'jodas' })) assert.equal(trumpai(q)?.id, id, q);
  for (const q of ['nėra vandens', 'dingo vanduo', 'pamečiau pasą']) { const r = ieskok(ind, q); assert.ok(!r.tikros, `${q}: ${pirmi(q)}`); }
  assert.ok(pirmi('nėra vandens', 3).includes('krize-3')); assert.equal(trumpai('skauda dantį'), undefined);
});
test('Karštis – ne gaisras, nukritęs aš pats – ne be sąmonės, nekalba – insultas', () => {
  assert.equal(pirmi('vaikas dega karščiu')[0], 'kunas-2'); assert.equal(pirmi('dega namas')[0], 'gaisras');
  assert.equal(pirmi('nukritau negaliu atsikelti')[0], 'luzis'); assert.equal(pirmi('mama nukrito')[0], 'nekvepuoja');
  assert.equal(pirmi('močiutė nekalba')[0], 'insultas'); assert.ok(!pirmi('vaikas nekalba').includes('insultas'));
});
test('Panikos frazės: pirma – ta kortelė, kurios reikia', () => {
  for (const [q, id] of Object.entries({ 'apsipylė verdančiu vandeniu': 'nudege', 'sutino veidas': 'alergija', 'krato žmogų': 'traukuliai', 'peršovė': 'kraujas', 'negali kvėpuoti': 'uzspringo', 'skęsta': 'skesta', 'perkreipė veidą': 'insultas', 'širdis sustojo': 'nekvepuoja' })) assert.equal(pirmi(q)[0], id, q);
  assert.ok(!pirmi('širdis daužosi').includes('nekvepuoja'));
});
test('Dujos visada prieš gaisrą; degėsiai – gaisras; „kvepia“ nėra „kvėpuoja“', () => {
  for (const q of ['smirda dujomis', 'kvepia dujomis', 'dujų kvapas', 'smirda', 'dujos']) assert.equal(pirmi(q)[0], 'dujos', q);
  assert.equal(pirmi('kvepia degėsiais')[0], 'gaisras'); assert.ok(!pirmi('kvepia').includes('nekvepuoja'));
  assert.equal(pirmi('pjovė ranką')[0], 'kraujas'); assert.equal(pirmi('nutirpo ranka')[0], 'insultas'); assert.equal(trumpai('dulkės akyse')?.id, 'akis');
});
test('Kaip rašo išsigandęs žmogus: „nebe…“, „man bloga“, „užuodžiu“', () => {
  for (const [q, id] of Object.entries({ 'užuodžiu dujas': 'dujos', 'jaučiu dujas': 'dujos', nebekvėpuoja: 'nekvepuoja', nebereaguoja: 'nekvepuoja', paspringo: 'uzspringo', 'įstrigo kaulas': 'uzspringo', 'matau dūmus': 'gaisras', 'man bloga': 'krutine', nusinuodijo: 'nuodai', 'nebėra jėgų': 'sunku', 'nebėra prasmės': 'sunku' })) assert.equal(pirmi(q)[0], id, q);
  for (const q of ['nebėra vandens', 'nebėra elektros', 'nebėra duonos']) assert.ok(!pirmi(q).includes('sunku') && !pirmi(q).includes('insultas'), q);
  assert.ok(!pirmi('bloga nuotaika').includes('krutine')); assert.ok(!pirmi('įkando voras').includes('gyvate'));
});
test('Mama ir statybininkas: dūsta vaikas – ir užspringimas; dulkės akyje – ne alergija; alga ir atleidimas', () => {
  for (const q of ['dūsta vaikas', 'vaikas dūsta']) for (const id of ['vaikas', 'uzspringo', 'kudikis']) assert.ok(pirmi(q).includes(id), `${q}: ${id}`);
  assert.ok(!pirmi('dulkės akyse').includes('alergija')); assert.equal(pirmi('tinsta akys')[0], 'alergija'); assert.ok(!pirmi('užpylė žemėm').includes('vanduo'));
  for (const q of ['neišmokėjo algos', 'atleido iš darbo', 'šefas nemoka']) assert.equal(pirmi(q)[0], 'teises-2', q);
});
test('Vadovo lentelė (37): gargia, kava, putos, langas, vandenys, arklys', () => {
  const YRA = { gargia: ['nekvepuoja'], žiopčioja: ['nekvepuoja'], 'karšta kava ant rankos': ['nudege'], 'mėlynas veidas': ['nekvepuoja', 'uzspringo'], 'mėlynos lūpos': ['nekvepuoja', 'uzspringo'], 'putos iš burnos': ['traukuliai'], 'iškrito pro langą': ['samone', 'galva'], 'nukritau nuo arklio': ['luzis'], 'nori mane užmušti': ['namai', 'saudo'], 'susižalojau ranką': ['kraujas', 'luzis'], 'įtartinas daiktas': ['radinys'], chloras: ['chemija'], 'pasidaryti sau galą': ['sunku'] };
  for (const [q, id] of Object.entries(YRA)) { const r = ieskok(ind, q); assert.deepEqual(r.slice(0, r.tikros).map((x) => x.id).sort(), [...id].sort(), q); }
  for (const q of ['nosis bėga', 'pasidaryti sau pusryčius', 'noriu pasikabinti paveikslą']) { assert.ok(!ieskok(ind, q).tikros, q); assert.equal(trumpai(q), undefined, q); }
  assert.equal(trumpai('nubėgo vandenys')?.id, 'gimdo'); assert.equal(trumpai('jodinėjau, nukritau nuo arklio'), undefined); assert.equal(trumpai('jodo tabletės')?.id, 'jodas');
});
test('Dar viena išsigandusių frazių partija', () => {
  const YRA = { 'nejaučia pusės kūno': ['insultas'], 'temsta akyse': ['samone'], 'nugrimzdo': ['skesta'], 'pamečiau vaiką': ['dingo'], 'seka mane': ['namai'], autoavarija: ['avarija'], 'nusidegino liežuvį': ['nudege'], 'užsiliepsnojo plaukai': ['gaisras'], 'tėvas geria ir muša': ['namai'], 'sprogo balionas': ['dujos'], 'veidas nukrito': ['insultas'], 'burna perkreipta': ['insultas'], 'kratą daro': ['policija'], 'įsmigo vinis': ['kraujas'], aliarmas: ['sirena'] };
  for (const [q, id] of Object.entries(YRA)) { const r = ieskok(ind, q); assert.deepEqual(r.slice(0, r.tikros).map((x) => x.id), id, q); }
  for (const q of ['negaliu įkvėpti', 'trūksta oro', 'nesikiša oras']) { const r = ieskok(ind, q).slice(0, 4).map((x) => x.id); for (const id of ['uzspringo', 'astma', 'krutine', 'panika']) assert.ok(r.includes(id), `${q}: ${id}`); }
  assert.equal(pirmi('oro pavojus')[0], 'sirena'); assert.ok(!pirmi('radau narkotikų').includes('radinys')); assert.ok(pirmi('man baisu').includes('panika'));
});
