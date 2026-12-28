// „Mano kortelė“: tai, ką per krizę reikia rasti be interneto ir be atminties. Lieka tik šiame įrenginyje.
import { h, pikt, tekstas, dataM } from '../ui.js';
import { b, issaugok } from '../busena.js';
import { kortelesKrizei } from '../../turinys/krizes.js';

export const LAUKAI = [
  ['Kam skambinti', [['v1', 'Pirmas žmogus', 'Vardas'], ['t1', 'Pirmo telefonas', '+370…', 'tel'], ['v2', 'Antras žmogus', 'Vardas'], ['t2', 'Antro telefonas', '+370…', 'tel'], ['v3', 'Kas nors kitame mieste', 'Vardas'], ['t3', 'Telefonas', '+370…', 'tel']]],
  ['Jei blogai man', [['alergijos', 'Alergijos', 'Pvz., penicilinas'], ['vaistai', 'Vaistai, kuriuos geriu', 'Pavadinimas ir dozė'], ['ligos', 'Ką turi žinoti medikai', 'Pvz., diabetas']]],
  ['Jei reikia rasti vieni kitus', [['vieta1', 'Susitinkam prie namų', 'Pvz., prie didžiojo ąžuolo'], ['vieta2', 'Susitinkam toliau', 'Pvz., pas tetą Birutę'], ['priedanga', 'Artimiausia priedanga', 'Adresas']]],
  ['Kur namuose', [['ventilis', 'Vandens ventilis', 'Pvz., tualete už durelių'], ['skydine', 'Elektros skydinė', 'Pvz., laiptinėje, 3 spinta'], ['dujos', 'Dujų čiaupas', 'Pvz., už viryklės'], ['avarine', 'Namo avarinė tarnyba', 'Telefonas', 'tel']]],
];
const visi = LAUKAI.flatMap(([, l]) => l);
export const uzpildyta = () => visi.filter(([k]) => b.mano[k]?.trim()).length;
const numeris = (t) => t.replace(/[^\d+]/g, '');

export function mano() {
  const busena = h('p', { class: 'maza blankus', role: 'status' }, 'Išsisaugo savaime.');
  const rasyk = (k) => (e) => { const t = e.target.value.trim(); if (t) b.mano[k] = t.slice(0, 200); else delete b.mano[k]; issaugok(); busena.textContent = `Išsaugota. Užpildyta ${uzpildyta()} iš ${visi.length}.`; };
  return { pavadinimas: 'Mano kortelė', el: h('main', { class: 'lapas' },
    h('div', { class: 'virsus' }, h('h1', 'Mano kortelė'), h('a', { class: 'ikona', href: '#/dabar', 'aria-label': 'Atgal į „Kas dabar?“' }, pikt('uzdaryti'))),
    h('p', { style: 'max-width:60ch;margin-bottom:14px' }, 'Kai dingsta ryšys ar drebinasi rankos, numerių neprisiminsi. Surašyk dabar, atsispausdink ir įsidėk į piniginę. Viskas lieka tik šiame įrenginyje. Atsarginėje kopijoje tai irgi bus, tad saugok ją kaip raktus.'),
    h('div', { class: 'dvi' }, LAUKAI.map(([v, l]) => h('fieldset', { class: 'kort tarpas laukai' }, h('legend', v), l.map(([k, vardas, pvz, tipas]) => h('label', h('span', vardas), h('input', { type: tipas ?? 'text', maxlength: '200', autocomplete: 'off', placeholder: pvz, value: b.mano[k] ?? '', oninput: rasyk(k) })))))),
    h('div', { class: 'eilute', style: 'margin-top:16px' }, h('a', { class: 'pag', href: '#/spauda' }, 'Peržiūrėti ir spausdinti'), busena)) };
}

/** Trumpas vaizdas „Kas dabar?“ ekrane: numeriai skambina vienu bakstelėjimu. */
export function manoSantrauka() {
  const sk = [1, 2, 3].filter((i) => b.mano[`t${i}`]);
  const kita = visi.filter(([k, , , t]) => !/^[vt]\d$/.test(k) && b.mano[k] && t !== 'tel');
  if (!uzpildyta()) return h('a', { class: 'kort mano-tuscia', href: '#/mano' }, h('span', h('b', 'Mano kortelė'), h('br'), h('span', { class: 'maza blankus' }, 'Artimųjų numeriai, alergijos, kur ventilis. Penkios minutės dabar – nulis panikos paskui.')), pikt('pirmyn'));
  return h('section', { class: 'kort tarpas' }, h('div', { class: 'eilute', style: 'justify-content:space-between' }, h('h2', { style: 'margin:0' }, 'Mano kortelė'), h('a', { class: 'maza', href: '#/mano' }, 'Keisti')),
    sk.length > 0 && h('div', { class: 'eilute' }, sk.map((i) => h('a', { class: 'sal', href: `tel:${numeris(b.mano[`t${i}`])}` }, pikt('telefonas', 20), b.mano[`v${i}`] || b.mano[`t${i}`]))),
    b.mano.avarine && h('div', h('a', { class: 'sal', href: `tel:${numeris(b.mano.avarine)}` }, pikt('telefonas', 20), 'Namo avarinė')),
    kita.length > 0 && h('dl', { class: 'mano-dl' }, kita.map(([k, v]) => [h('dt', v), h('dd', b.mano[k])])));
}

const zingsniai = (Z) => h('ol', Z.map((z) => h('li', h('b', tekstas(z.d)), z.t && [' ', tekstas(z.t)], z.palauk && [' ', h('b', `(${z.palauk.split('. ')[0]}.)`)], z.tel && [' ', h('b', z.tel.map((x) => `${x.v} ${x.r}`).join(', '), '.')])));

/** Popierinė versija: viskas, ko reikia, kai telefonas išsikrovęs. */
export function spauda() {
  const turi = LAUKAI.map(([v, l]) => [v, l.filter(([k]) => b.mano[k])]).filter(([, l]) => l.length);
  return { pavadinimas: 'Spausdinti', pilnas: true, el: h('main', { class: 'spauda' },
    h('div', { class: 'neprint tarpas' }, h('div', { class: 'virsus' }, h('h1', 'Ant šaldytuvo'), h('a', { class: 'ikona', href: '#/dabar', 'aria-label': 'Atgal' }, pikt('uzdaryti'))),
      h('p', 'Telefonas išsikraus, popierius – ne. Atsispausdink A4 lapuose arba išsaugok PDF.'),
      h('div', { class: 'eilute' }, h('button', { type: 'button', class: 'pag', onclick: () => print() }, 'Spausdinti'), h('a', { class: 'sal', href: '#/mano' }, turi.length ? 'Pataisyti mano kortelę' : 'Pirma užpildyti mano kortelę'))),
    h('div', { class: 'lapai' },
      h('p', { class: 'sp-112' }, 'Bėda? ', h('b', '112'), '. Pasakyk: kur, kas nutiko, kiek žmonių. Nepadėk ragelio pirmas.'),
      turi.length > 0 && h('section', { class: 'sp-k sp-mano' }, h('h2', 'Mano kortelė'), turi.map(([v, l]) => h('div', h('h3', v), h('dl', { class: 'mano-dl' }, l.map(([k, vardas]) => [h('dt', vardas), h('dd', b.mano[k])]))))),
      // Slaptos kortelės ant šaldytuvo nekabinam.
      kortelesKrizei.filter((k) => !k.slapta).map((k) => h('section', { class: 'sp-k' }, h('h2', k.v), k.atskirai ? k.atskirai.map((x) => [h('h3', x.v), zingsniai(x.z)]) : zingsniai(k.z), k.ne && h('p', { class: 'sp-ne' }, h('b', 'Atsargiai: '), k.ne.map((x, i) => [i > 0 && ' ', tekstas(x)])))),
      h('p', { class: 'sp-pab' }, `„Atrama“, ${dataM(Date.now())}. Dalis patarimų dar laukia sutikrinimo su oficialiais šaltiniais – žr. programėlėje. Mokytis geriausia gyvai, pirmosios pagalbos kursuose.`))) };
}
