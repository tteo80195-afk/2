// Šeimos planas: pildomas kartu prie stalo, telpa į vieną lapą. Laukai bendri su „Mano kortele“, tad dusyk rašyti nereikia.
import { h, pikt, dataM } from '../ui.js';
import { b, issaugok } from '../busena.js';
import { saltiniai } from './saltiniai.js';
import { SALTINIAI } from '../../turinys/saltiniai.js';

/** [klausimas prie stalo, patarimas, laukai: [raktas, pavadinimas, pavyzdys, tipas]] */
export const PLANAS = [
  ['Kur susitinkam?', 'Reikia dviejų vietų: viena lauke prie namų, kita toliau, pas savus. Su adresais, nes vaikas „pas tetą“ taksi vairuotojui nepaaiškins.', [['vieta1', 'Lauke prie namų', 'Pvz., prie didžiojo ąžuolo, Liepų g. 4'], ['vieta2', 'Toliau, pas artimus žmones', 'Vardas ir adresas'], ['atskirai', 'O jei užklumpa skirtingose vietose?', 'Pvz., rašom žinutę ir po baltos – į namus']]],
  ['Kas ką paima?', 'Per raudoną mokykla vaiko neatiduoda ir gerai daro. Pasiimam po baltos.', [['vaikas', 'Vaiką iš mokyklos ar darželio', 'Pvz., Ugnę – tėtis, Joną – močiutė'], ['vaikas2', 'Jei pirmas negali', 'Kas tada'], ['mokykla', 'Mokyklos ir darželio telefonai', '+370…'], ['seneliai', 'Senelius ar kaimynę', 'Kas paskambina, kas nuvažiuoja'], ['krepsys', 'Krepšį ir dokumentus', 'Kas čiumpa krepšį, kur jis stovi'], ['gyvunas', 'Gyvūną', 'Kas neša, kur narvas ar pavadėlis']]],
  ['Kam skambinam?', 'Vienas žmogus tegul gyvena kitame mieste. Kai vietinis tinklas stringa, per jį lengviau susižinoti.', [['v1', 'Pirmas žmogus', 'Vardas'], ['t1', 'Pirmo telefonas', '+370…', 'tel'], ['v2', 'Antras žmogus', 'Vardas'], ['t2', 'Antro telefonas', '+370…', 'tel'], ['v3', 'Kas nors kitame mieste', 'Vardas'], ['t3', 'Jo ar jos telefonas', '+370…', 'tel']]],
  ['Kur slepiamės?', 'Namie – kur nėra langų ir nuo gatvės skiria bent dvi sienos.', [['priedanga', 'Artimiausia priedanga', 'Adresas'], ['namie', 'Saugiausia vieta namie', 'Pvz., koridorius prie vonios']]],
  ['Jei reikia išvažiuoti', 'Bakas visada bent pusiau pilnas. Neturit automobilio – sutarkit su kaimynais dabar, ne tada.', [['vaziuojam', 'Su kuo važiuojam', 'Pvz., mūsų mašina arba Petraičiai iš 12 buto'], ['kopijos', 'Kur dokumentų kopijos', 'Pvz., krepšio kišenėje ir pas sesę']]],
  ['Kam reikia daugiau pagalbos?', 'Senjorams vaistų namie – bent mėnesiui.', [['seimosVaistai', 'Kam kokių vaistų reikia', 'Vardas, vaistas, dozė'], ['padeti', 'Kam sunku lipti, girdėti, eiti', 'Vardas ir kas padeda']]],
  ['Kur namuose išjungti?', 'Nueikit visi kartu ir pasukit po kartą. Dujas – tik uždaryti: atgal jungia dujininkai.', [['ventilis', 'Vandens ventilis', 'Pvz., tualete už durelių'], ['skydine', 'Elektros skydinė', 'Pvz., laiptinėje, 3 spinta'], ['dujos', 'Dujų čiaupas', 'Pvz., už viryklės'], ['avarine', 'Namo avarinė tarnyba', 'Telefonas', 'tel']]],
];
const visi = PLANAS.flatMap(([, , l]) => l.map(([k]) => k));
export const planoUzpildyta = () => visi.filter((k) => b.mano[k]?.trim()).length;

/** Tekstui – laukelis, kuris auga: adresą ir vaistus reikia matyti visus. Telefonui – paprasta eilutė su skaičių klaviatūra. */
function laukas(k, pvz, tipas, rasyk) {
  const x = { maxlength: '200', autocomplete: 'off', placeholder: pvz };
  if (tipas) return h('input', { type: tipas, ...x, value: b.mano[k] ?? '', oninput: rasyk });
  const ta = h('textarea', { rows: '1', ...x, oninput: (e) => { if (ta.value.includes('\n')) ta.value = ta.value.replace(/\n+/g, ' '); auk(); rasyk(e); } });
  const auk = () => { ta.style.height = 'auto'; if (ta.scrollHeight) ta.style.height = `${ta.scrollHeight + 4}px`; };
  ta.value = b.mano[k] ?? ''; requestAnimationFrame(auk); document.fonts?.ready.then(auk);
  return ta;
}

export function seima() {
  const eiga = h('p', { class: 'maza blankus', role: 'status' }, `Užpildyta ${planoUzpildyta()} iš ${visi.length}. Išsisaugo savaime.`);
  const rasyk = (k) => (e) => { const t = e.target.value.trim(); if (t) b.mano[k] = t.slice(0, 200); else delete b.mano[k]; issaugok(); eiga.textContent = `Išsaugota. Užpildyta ${planoUzpildyta()} iš ${visi.length}.`; };
  return { pavadinimas: 'Šeimos planas', el: h('main', { class: 'lapas', style: { '--sritis': 'var(--krize)' } },
    h('div', { class: 'virsus' }, h('h1', 'Šeimos planas'), h('a', { class: 'ikona', href: '#/dabar', 'aria-label': 'Atgal į „Kas dabar?“' }, pikt('uzdaryti'))),
    h('p', { style: 'max-width:60ch;margin-bottom:14px' }, 'Arbata, visi prie stalo, dvidešimt minučių. Pildykit tik tai, kas jums tinka: ko neturit, palikit tuščią. Viskas lieka šiame įrenginyje, niekas nieko nesiunčia.'),
    h('div', { class: 'seima' }, PLANAS.map(([v, pat, l]) => h('fieldset', { class: 'kort tarpas laukai' }, h('legend', v), h('p', { class: 'maza blankus' }, pat), l.map(([k, vardas, pvz, tipas]) => h('label', h('span', vardas), laukas(k, pvz, tipas, rasyk(k))))))),
    h('div', { class: 'eilute', style: 'margin:16px 0' }, h('a', { class: 'pag', href: '#/spauda/seima' }, 'Peržiūrėti lapą'), h('a', { class: 'sal', href: '#/pratybos' }, 'Pasitikrinti pratybom'), eiga),
    saltiniai({ saltiniai: [SALTINIAI.KAM_2024, SALTINIAI.KAM_2014, SALTINIAI.LT72_ORO] })) };
}

/** Kiek A4 lapų išeis ir kokia raide: nuo 12 iki 9 pt. Mažesnės nespausdinam – ant šaldytuvo turi matytis. */
function sutalpink(lapas) {
  const m = lapas.cloneNode(true); m.classList.add('sp-matas'); m.setAttribute('aria-hidden', 'true'); document.body.append(m);
  const aukstis = 275 * 96 / 25.4 * 0.97; let lapu = 1;
  for (const [d, t] of [[12, 1], [11.5, 0.8], [11, 0.7], [10.5, 0.6], [10, 0.5], [9.5, 0.4], [9, 0.3]]) {
    for (const x of [m, lapas]) { x.style.setProperty('--sp-d', `${d}pt`); x.style.setProperty('--sp-t', t); }
    lapu = Math.max(1, Math.ceil(m.offsetHeight / aukstis)); if (lapu === 1) break;
  }
  m.remove(); return lapu;
}

/** Vienas A4 lapas ant šaldytuvo. Tušti laukai – linija, kad būtų galima įrašyti ranka. */
export function seimosLapas() {
  const kiekLapu = h('p');
  const el = h('main', { class: 'spauda' },
    h('div', { class: 'neprint tarpas' }, h('div', { class: 'virsus' }, h('h1', 'Lapas ant šaldytuvo'), h('a', { class: 'ikona', href: '#/seima', 'aria-label': 'Atgal į planą' }, pikt('uzdaryti'))),
      kiekLapu,
      h('div', { class: 'eilute' }, h('button', { type: 'button', class: 'pag', onclick: () => print() }, 'Spausdinti'), h('a', { class: 'sal', href: '#/seima' }, 'Pataisyti planą'))),
    h('div', { class: 'lapai sp-seima' },
      h('p', { class: 'sp-112' }, h('b', 'Mūsų planas'), h('span', 'Bėda – ', h('b', '112'), '. Kur priedanga, kaip evakuotis – ', h('b', '1856'), ', visą parą.')),
      PLANAS.map(([v, , l]) => h('section', { class: 'sp-k' }, h('h2', v), h('dl', { class: 'mano-dl' }, l.map(([k, vardas]) => [h('dt', vardas), h('dd', { class: b.mano[k] ? '' : 'sp-tus' }, b.mano[k] ?? '')])))),
      h('p', { class: 'sp-pab' }, `Sirena – įsijungiam LRT. Raudona – slepiamės. Išeinam tik po baltos. Tinklas perkrautas – rašom žinutę, neskambinam. „Atrama“, ${dataM(Date.now())}`)));
  const lapas = el.querySelector('.sp-seima'), matuok = () => {
    const n = sutalpink(lapas);
    kiekLapu.textContent = n > 1 ? `Prirašyta daug: išeis ${n} A4 lapai. Spausdink ant abiejų pusių arba patrumpink įrašus.` : planoUzpildyta() ? 'Vienas A4 lapas. Ko neįrašei čia, įrašysit ranka. Antrą egzempliorių – į krepšį.' : 'Vienas A4 lapas. Planas dar tuščias, bet gali spausdinti ir tokį: linijas užpildysit ranka prie stalo.';
  };
  matuok(); document.fonts?.ready.then(matuok);
  return { pavadinimas: 'Šeimos planas popieriuje', pilnas: true, el };
}

/** Nuoroda „Kas dabar?“ ekrane. */
export function seimosNuoroda() {
  const n = planoUzpildyta();
  return h('a', { class: 'kort mano-tuscia', href: '#/seima' }, h('span', h('b', 'Šeimos planas'), h('br'), h('span', { class: 'maza blankus' }, n ? `Užpildyta ${n} iš ${visi.length}. Kur susitinkam, kas paima vaiką, kas neša krepšį.` : 'Kur susitinkam, kas paima vaiką, kas neša krepšį. Sutarkit, kol ramu.')), pikt('pirmyn'));
}
