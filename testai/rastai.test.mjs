import test from 'node:test';
import assert from 'node:assert/strict';
import { rastai, rastasPagal, rastasPo } from '../turinys/rastai.js';
import { tekstu, trukstaLauku, pridek, terminas, zodziais, velykos, iso, darboDiena, klaida } from '../js/rastai.js';
import { pamokaPagal, situacijaPagal } from '../turinys/index.js';

const T = '2026-12-28';
const V = { vardas: 'Rūta Rūtaitė', menuo: 'lapkritį', suma: '1250 €', data: '2026-12-31', padaviau: '2026-12-27', adresas: 'Liepų g. 3-12', sutarties: '2025-03-01', moku: 'taip', vieta: 'Taikos g. 5 kieme', nuoKada: 'nuo lapkričio 3 d.', kas: 'nedega žibintas.', prasau: 'pakeisti lempą', kontaktas: 'ruta@pavyzdys.lt', rasiau: '2026-12-01', nr: 'S-12', preke: 'Ausinės', uzsakymas: '77', gauta: T, pirkta: '2026-04-02', nutiko: 'negroja', iki: '2027-01-11' };
const SKUNDAS = 'Taikos g. 5 kieme nuo lapkričio 3 d. yra problema: nedega žibintas. Nuotrauka pridedama.\nPrašau pakeisti lempą ir raštu atsakyti, kada tai bus padaryta. Taip pat prašau atsiųsti šio rašto registracijos numerį.\nRūta Rūtaitė, ruta@pavyzdys.lt';
const LAUKIA = {
  alga: 'Laba diena,\nuž lapkritį man dar nesumokėta 1250 € darbo užmokesčio. Prašau sumokėti iki 2026 m. gruodžio 31 d. ir raštu nurodyti, kodėl vėluojama.\nJei iki tos dienos pinigų negausiu, kreipsiuosi į darbo ginčų komisiją.\nRūta Rūtaitė',
  noru: 'Laba diena,\n2026 m. gruodžio 28 d. man pasiūlėte pasirašyti prašymą išeiti iš darbo savo noru. Tokio prašymo rašyti neketinu.\nJei norite nutraukti sutartį, prašau pateikti pasiūlymą raštu: nuo kada ir kokiomis sąlygomis. Atsakysiu per 5 darbo dienas.\nRūta Rūtaitė',
  pasirase: 'Laba diena,\natšaukiu 2026 m. gruodžio 27 d. pateiktą prašymą nutraukti darbo sutartį. Toliau dirbu kaip iki šiol.\nRūta Rūtaitė',
  nuoma: 'Laba diena,\ngavau jūsų žinutę dėl buto Liepų g. 3-12. Mūsų nuomos sutartis (2025 m. kovo 1 d.) galioja, nuomą moku laiku.\nDėl sutarties pabaigos prašau rašyti raštu, nurodant pagrindą ir terminą. Iškeldinti be mano sutikimo galima tik teismo sprendimu, todėl prašau spynų nekeisti ir mano daiktų neliesti.\nRūta Rūtaitė',
  skundas: `Laba diena,\n${SKUNDAS}`,
  neatsake: `Laba diena,\n2026 m. gruodžio 1 d. rašiau jums dėl to paties (registracijos nr. S-12). Atsakymo negavau.\n${SKUNDAS}`,
  grazinu: 'Laba diena,\natsisakau pirkimo sutarties dėl prekės „Ausinės“, užsakymo nr. 77, gautos 2026 m. gruodžio 28 d. Naudojuosi teise persigalvoti per 14 dienų.\nPrašau nurodyti, kur siųsti prekę, ir grąžinti sumokėtus pinigus.\nRūta Rūtaitė',
  sugedo: 'Laba diena,\n2026 m. balandžio 2 d. pirkta prekė „Ausinės“ sugedo: negroja. Prašau ją nemokamai sutaisyti arba pakeisti ir atsakyti iki 2027 m. sausio 11 d.\nRūta Rūtaitė',
};
test('raštai: užpildyti – raidė raidėn', () => {
  assert.deepEqual(rastai.map((r) => r.id).sort(), Object.keys(LAUKIA).sort());
  for (const r of rastai) assert.equal(tekstu(r, r.id === 'noru' ? { ...V, data: T } : V, T), LAUKIA[r.id], r.id);
});
test('tuščias laukas lieka matomas, varnelė prideda „moku laiku“', () => {
  for (const r of rastai) {
    const t = tekstu(r, {}, T), tr = trukstaLauku(r, {}, T);
    assert.ok(tr.length); for (const l of tr) assert.ok(t.includes(`[įrašyk ${l.tuscia}]`), `${r.id}: ${l.k}`);
    assert.doesNotMatch(t, /\{|undefined/); for (const l of r.laukai) assert.ok(r.t.includes(`{${l.k}}`), `${r.id}: laukas ${l.k} niekur nenaudojamas`);
  }
  assert.doesNotMatch(tekstu(rastasPagal('nuoma'), { ...V, moku: '' }, T), /moku laiku/);
});
test('datos per mėnesio, metų ir švenčių ribą', () => {
  assert.equal(pridek(T, { dienos: 14 }), '2027-01-11'); assert.equal(pridek('2028-02-20', { dienos: 14 }), '2028-03-05'); assert.equal(pridek('2026-03-28', { dienos: 14 }), '2026-04-11');
  assert.equal(pridek(T, { darbo: 5 }), '2027-01-05', 'sausio 1-oji nedarbo diena'); assert.equal(pridek('2026-12-23', { darbo: 1 }), '2026-12-28');
  assert.equal(iso(velykos(2026)), '2026-04-05'); assert.equal(iso(velykos(2027)), '2027-03-28'); assert.equal(darboDiena(new Date(2026, 3, 6, 12)), false, 'antra Velykų diena');
  assert.equal(zodziais('2027-01-11'), '2027 m. sausio 11 d.');
});
test('terminai: dar spėji ir jau praėjo', () => {
  const g = rastasPagal('grazinu'), p = rastasPagal('pasirase');
  assert.equal(terminas(g, {}, T), null); assert.equal(terminas(g, { gauta: '2026-12-14' }, T).praejo, false); assert.equal(terminas(g, { gauta: '2026-12-13' }, T).praejo, false, 'sekmadienį pasibaigęs terminas keliasi į pirmadienį'); assert.equal(terminas(g, { gauta: '2026-12-11' }, T).praejo, false, 'penktadienis – Kalėdos'); assert.equal(terminas(g, { gauta: '2026-12-08' }, T).praejo, true);
  assert.equal(terminas(p, { padaviau: '2026-12-22' }, T).iki, '2026-12-29', 'per Kalėdas darbo dienos stovi');
});
test('raštai prieinami iš savo pamokų ir situacijų', () => {
  for (const id of ['teises-2', 'teises-3', 'teises-4', 'teises-8', 'pinigai-8']) assert.ok(rastasPo(id) && pamokaPagal(id));
  for (const id of ['teises-s1', 'teises-s2', 'teises-s6', 'teises-s8', 'pinigai-s8']) assert.ok(rastasPo(id) && situacijaPagal(id));
  for (const r of rastai) { assert.ok(pamokaPagal(r.pamoka)); assert.ok(r.saltiniai.every((s) => s?.url)); if (r.kitas) assert.equal(rastasPagal(r.kitas[0]).seima, r.seima); }
});

test('raštas sutvarko tai, ką žmogus įrašo savaip', () => {
  const t = (id, r) => tekstu(rastasPagal(id), { ...V, ...r }, T);
  for (const x of ['1250 eurų', '€1250', '1250 €', '1250']) assert.match(t('alga', { suma: x }), /nesumokėta 1250 € /, x);
  assert.match(t('alga', { menuo: 'Lapkritis' }), /už lapkritį man/); assert.match(t('alga', { suma: 'daug pinigų' }), /\[įrašyk sumą\]/);
  assert.match(t('grazinu', { preke: 'Ausinės „Tylu“', uzsakymas: 'nr. 55' }), /prekės „Ausinės Tylu“, užsakymo nr\. 55,/);
  assert.match(t('skundas', { kas: 'Neveikia žibintai!', prasau: 'Pakeiskite lempas.' }), /yra problema: neveikia žibintai\. .*\nPrašau pakeiskite lempas ir/);
  assert.match(t('neatsake', { nr: '' }), /dėl to paties\. Atsakymo negavau/);
  const alga = rastasPagal('alga'), l = (k) => alga.laukai.find((x) => x.k === k);
  assert.match(klaida(l('data'), { data: '2020-01-01' }, T), /praėjo/); assert.match(klaida(l('suma'), { suma: '-5' }, T), /skaičiaus/);
  assert.match(klaida(rastasPagal('noru').laukai[0], { data: '2030-05-05' }, T), /neatėjo/);
  assert.equal(rastasPo('teises-s1', 'atsaukta').id, 'pasirase'); assert.equal(rastasPo('teises-s1', 'gera').id, 'noru');
});
