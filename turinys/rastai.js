// Raštai, kuriuos galima išsiųsti šįvakar. Tekstai – projekto vadovo (šaka „uzduotys“, DUOMENYS/rastai.md), raidė raidėn.
// {raktas} – laukas. „ar“ – sakinys, kurį rodom tik pažymėjus varnelę.
import { SALTINIAI as S } from './saltiniai.js';

const vardas = { k: 'vardas', v: 'Tavo vardas ir pavardė', pvz: 'Kaip pasirašai', tuscia: 'vardą' };
const vieta = [
  { k: 'vieta', v: 'Kur', pvz: 'Taikos g. 5 kieme', tuscia: 'kur' }, { k: 'nuoKada', v: 'Nuo kada', pvz: 'nuo lapkričio pradžios', tuscia: 'nuo kada' },
  { k: 'kas', v: 'Kas negerai', pvz: 'nedega trys žibintai iš keturių', tuscia: 'kas negerai', ilgas: true, mazaja: true }, { k: 'prasau', v: 'Ko prašai (pradėk žodžiu „pakeisti“, „sutvarkyti“…)', pvz: 'pakeisti lempas', tuscia: 'ko prašau', ilgas: true, mazaja: true },
  vardas, { k: 'kontaktas', v: 'Kaip tave rasti', pvz: 'El. paštas arba telefonas', tuscia: 'kontaktą' },
];
const SKUNDAS = '{vieta} {nuoKada} yra problema: {kas}. Nuotrauka pridedama.\nPrašau {prasau} ir raštu atsakyti, kada tai bus padaryta. Taip pat prašau atsiųsti šio rašto registracijos numerį.\n{vardas}, {kontaktas}';

export const rastai = [
  { id: 'alga', sritis: 'teises', pamoka: 'teises-2', v: 'Vėluoja alga', apie: 'Suma, data ir kas bus toliau', zodziai: 'atlyginimas nemoka negavau nesumokėjo skola darbdavys šefas viršininkas darbo užmokestis',
    laukai: [{ k: 'menuo', v: 'Už kurį mėnesį', pvz: 'lapkritį', tuscia: 'mėnesį', menesiai: true }, { k: 'suma', v: 'Kiek nesumokėta, €', pvz: '1250', tuscia: 'sumą', skaicius: true }, { k: 'data', v: 'Iki kada sumokėti', tuscia: 'datą', data: { darbo: 5 } }, vardas],
    t: 'Laba diena,\nuž {menuo} man dar nesumokėta {suma} € darbo užmokesčio. Prašau sumokėti iki {data} ir raštu nurodyti, kodėl vėluojama.\nJei iki tos dienos pinigų negausiu, kreipsiuosi į darbo ginčų komisiją.\n{vardas}',
    pat: 'Komisijai turi 3 mėnesius nuo tada, kai sužinojai. Sekmadienį nuotaika gera, trečiadienį terminas prabėgęs. Įsidėk į kalendorių.', s: ['DK'] },
  { id: 'noru', sritis: 'teises', pamoka: 'teises-2', v: 'Siūlo išeiti „savo noru“', apie: 'Nepasirašai, bet duris palieki praviras', zodziai: 'atleidimas atleidžia verčia prašymas sutartis', seima: 'noru', kitas: ['pasirase', 'Jau pasirašiau'],
    laukai: [{ k: 'data', v: 'Kada siūlė pasirašyti', tuscia: 'datą', data: {} }, vardas],
    t: 'Laba diena,\n{data} man pasiūlėte pasirašyti prašymą išeiti iš darbo savo noru. Tokio prašymo rašyti neketinu.\nJei norite nutraukti sutartį, prašau pateikti pasiūlymą raštu: nuo kada ir kokiomis sąlygomis. Atsakysiu per 5 darbo dienas.\n{vardas}', s: ['DK'] },
  { id: 'pasirase', sritis: 'teises', pamoka: 'teises-2', v: 'Jau pasirašiau „savo noru“', apie: 'Atšaukti dar galima, bet greitai', zodziai: 'atšaukti prašymas atleidimas', seima: 'noru', kitas: ['noru', 'Dar nepasirašiau'],
    laukai: [{ k: 'padaviau', v: 'Kada padavei prašymą', tuscia: 'datą', data: {} }, vardas],
    t: 'Laba diena,\natšaukiu {padaviau} pateiktą prašymą nutraukti darbo sutartį. Toliau dirbu kaip iki šiol.\n{vardas}',
    terminas: { nuo: 'padaviau', darbo: 3, spek: (d) => `Atšaukti spėji iki ${d}`, praejo: 'Trys darbo dienos jau praėjo. Šis raštas greičiausiai nebepadės. Paskambink teisininkui dar šiandien.' },
    pat: 'Atšaukti gali per 3 darbo dienas nuo padavimo ir tik kol sutartis dar nenutraukta. Siųsk šiandien.', s: ['DK'] },
  { id: 'nuoma', sritis: 'teises', pamoka: 'teises-3', v: 'Šeimininkas liepia išsikraustyti', apie: 'Spynų nekeisti, daiktų neliesti', zodziai: 'butas nuoma iškeldinti spyna savininkas nuomotojas',
    laukai: [{ k: 'adresas', v: 'Buto adresas', pvz: 'Liepų g. 3-12', tuscia: 'adresą' }, { k: 'sutarties', v: 'Nuomos sutarties data', tuscia: 'sutarties datą', data: {} }, vardas],
    ar: { k: 'moku', v: 'Nuomą moku laiku', apie: 'Jei nuomos nesumokėjai, nežymėk. Netiesa rašte atsisuka prieš tave.', t: ', nuomą moku laiku' },
    t: 'Laba diena,\ngavau jūsų žinutę dėl buto {adresas}. Mūsų nuomos sutartis ({sutarties}) galioja{ar}.\nDėl sutarties pabaigos prašau rašyti raštu, nurodant pagrindą ir terminą. Iškeldinti be mano sutikimo galima tik teismo sprendimu, todėl prašau spynų nekeisti ir mano daiktų neliesti.\n{vardas}', s: ['CK_NUOMA'] },
  { id: 'skundas', sritis: 'teises', pamoka: 'teises-8', v: 'Skundas savivaldybei', apie: 'Duobė, žibintas, šiukšlės: kad atsakytų raštu', zodziai: 'prašymas duobė žibintas šiukšlės kaimynas seniūnija', seima: 'skundas', kitas: ['neatsake', 'Neatsakė'],
    laukai: vieta, t: `Laba diena,\n${SKUNDAS}`, pat: 'Nepamiršk prisegti nuotraukos. Neturi? Prieš siunčiant ištrink tą sakinį.', s: ['KONSTITUCIJA'] },
  { id: 'neatsake', sritis: 'teises', pamoka: 'teises-8', v: 'Savivaldybė neatsakė', apie: 'Tas pats prašymas, tik su numeriu', zodziai: 'skundas priminimas tyla', seima: 'skundas', kitas: ['skundas', 'Dar nerašiau'],
    laukai: [{ k: 'rasiau', v: 'Kada rašei', tuscia: 'datą', data: {} }, { k: 'nr', v: 'Registracijos numeris (jei turi)', pvz: 'Iš laiško, kad raštą gavo', tuscia: 'numerį', nr: true, apgaubk: [' (registracijos nr. ', ')'] }, ...vieta],
    t: `Laba diena,\n{rasiau} rašiau jums dėl to paties{nr}. Atsakymo negavau.\n${SKUNDAS}`, s: ['KONSTITUCIJA'] },
  { id: 'grazinu', sritis: 'pinigai', pamoka: 'pinigai-8', v: 'Grąžinu pirkinį iš interneto', apie: 'Per 14 dienų, priežasties sakyti nereikia', zodziai: 'grąžinti prekė parduotuvė persigalvojau siunta', seima: 'preke', kitas: ['sugedo', 'Prekė sugedo'],
    laukai: [{ k: 'preke', v: 'Prekė', pvz: 'belaidės ausinės', be: true, tuscia: 'prekę' }, { k: 'uzsakymas', v: 'Užsakymo numeris', pvz: 'Iš patvirtinimo laiško', tuscia: 'numerį', nr: true }, { k: 'gauta', v: 'Kada gavai', tuscia: 'gavimo datą', data: {} }, vardas],
    t: 'Laba diena,\natsisakau pirkimo sutarties dėl prekės „{preke}“, užsakymo nr. {uzsakymas}, gautos {gauta}. Naudojuosi teise persigalvoti per 14 dienų.\nPrašau nurodyti, kur siųsti prekę, ir grąžinti sumokėtus pinigus.\n{vardas}',
    terminas: { nuo: 'gauta', dienos: 14, spek: (d) => `Persigalvoti spėji iki ${d}`, praejo: 'Terminas praėjo. Prekė sugedusi? Tada kitas raštas.' }, s: ['ES_GRAZINIMAS'] },
  { id: 'sugedo', sritis: 'pinigai', pamoka: 'pinigai-8', v: 'Prekė sugedo', apie: 'Pardavėjas atsako bent dvejus metus', zodziai: 'garantija sulūžo taisyti pakeisti parduotuvė', seima: 'preke', kitas: ['grazinu', 'Tiesiog persigalvojau'],
    laukai: [{ k: 'pirkta', v: 'Kada pirkai', tuscia: 'pirkimo datą', data: {} }, { k: 'preke', v: 'Prekė', pvz: 'belaidės ausinės', be: true, tuscia: 'prekę' }, { k: 'nutiko', v: 'Kas nutiko', pvz: 'dešinė pusė nebegroja', tuscia: 'kas nutiko', ilgas: true, mazaja: true }, { k: 'iki', v: 'Iki kada atsakyti', tuscia: 'datą', data: { dienos: 14 } }, vardas],
    t: 'Laba diena,\n{pirkta} pirkta prekė „{preke}“ sugedo: {nutiko}. Prašau ją nemokamai sutaisyti arba pakeisti ir atsakyti iki {iki}.\n{vardas}', s: ['ES_GARANTIJA'] },
].map((r) => ({ ...r, saltiniai: r.s.map((k) => S[k]) }));

export const APACIA = 'Tai pavyzdys, o ne advokato konsultacija. Nemokamas teisininkas – savo savivaldybėje.';
export const rastasPagal = (id) => rastai.find((r) => r.id === id);
/** Koks raštas tinka po pamokos ar situacijos. */
const PO = { 'teises-2': 'alga', 'teises-3': 'nuoma', 'teises-4': 'skundas', 'teises-8': 'skundas', 'pinigai-8': 'grazinu', 'teises-s1': 'noru', 'teises-s2': 'nuoma', 'teises-s6': 'skundas', 'teises-s8': 'skundas', 'pinigai-s8': 'sugedo' };
/** Kai situacijoje prašymas jau pasirašytas, reikia kito rašto. */
const PO_PABAIGOS = { 'teises-s1': { atsaukta: 'pasirase', bloga: 'pasirase' } };
export const rastasPo = (id, pabaiga) => rastasPagal(PO_PABAIGOS[id]?.[pabaiga] ?? (Object.hasOwn(PO, id) ? PO[id] : null)) ?? null;
