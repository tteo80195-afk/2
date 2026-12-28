// Šeimos pratybos: kiek užtrunkat iki saugios vietos. Užrašas „Čia pratybos“ matomas visą laiką.
import { h, pikt, kiek, dataM } from '../ui.js';
import { b, issaugok } from '../busena.js';
import { varpeliai } from '../garsas.js';
import { dienuTarp } from '../kartojimas.js';

export const PUSMETIS = 182;
export const laikas = (s) => (s < 60 ? `${s} sek.` : `${Math.floor(s / 60)} min.${s % 60 ? ` ${s % 60} sek.` : ''}`);
const paskutines = () => b.pratybos.at(-1);
const KLAUSIMAI = [
  ['rado', 'Ar visi iškart žinojo, kur eiti?', true, 'Nueikit ten dar kartą ramiai, kartu. Kojos įsimena geriau nei ausys.'],
  ['telefonas', 'Ar kas nors paėmė telefoną?', true, 'Sutarkit, kas visada ima telefoną. Be jo nesužinosit, kada jau galima išeiti.'],
  ['langas', 'Ar kas nors buvo prie lango?', false, 'Rinkitės vietą be langų, tarp dviejų sienų. Dažniausiai tai koridorius.'],
];

export function pratybos() {
  let tylu = () => {}, laik = null;
  const t = h('div', { class: 'krk-t' }), a = h('div', { class: 'krk-a' });
  const el = h('main', { class: 'krk', style: { '--sritis': 'var(--krize)' } },
    h('div', { class: 'krk-v' }, h('a', { class: 'ikona', href: '#/sritis/krize', 'aria-label': 'Baigti pratybas' }, pikt('uzdaryti')), h('h1', { class: 'prat' }, 'Čia pratybos')), t, a);
  let uzr = null; navigator.wakeLock?.request('screen').then((x) => { uzr = x; }, () => {}); // užgesęs ekranas nutildytų signalą
  const valyk = () => { tylu(); tylu = () => {}; clearInterval(laik); laik = null; };
  const rodyk = (turinys, veiksmai) => { valyk(); t.replaceChildren(...turinys.flat().filter(Boolean)); a.replaceChildren(...veiksmai.filter(Boolean)); t.querySelector('.did')?.focus({ preventScroll: true }); scrollTo(0, 0); };
  const myg = (x, onclick, kl = 'pag') => h('button', { type: 'button', class: kl, onclick }, x);

  const pradzia = () => { const p = paskutines(), v = b.mano.priedanga?.trim();
    rodyk([h('h2', { class: 'did', tabindex: '-1' }, 'Per kiek laiko visi atsidursit saugioje vietoje?'),
      h('p', { class: 'pap' }, 'Pirma pasakyk namiškiams, kad čia pratybos. Vaikams – kad tai žaidimas su laikmačiu. Katė neskaičiuojama.'),
      h('p', 'Vieta namuose: tarp dviejų sienų, be langų.', v && ` Priedanga: ${v}.`),
      p && h('p', `Paskutinį kartą: ${laikas(p.sek)}, ${dataM(p.kada)}`)],
    [myg('Pradėti tyliai', () => eina(false)), myg('Pradėti su tyliu signalu', () => eina(true), 'sal')]); };

  function eina(garsas) {
    const nuo = Date.now(), sek = () => Math.floor((Date.now() - nuo) / 1000), rodo = () => { const s = sek(); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
    const sk = h('p', { class: 'laikm', role: 'timer' }, '0:00');
    rodyk([h('h2', { class: 'did', tabindex: '-1' }, 'Visi į saugią vietą.'), sk, h('p', { class: 'pap' }, 'Nebėkit laiptais galvotrūkčiais. Antrą kartą bus greičiau.')], [myg('Visi vietoje', () => klausk(Math.max(1, sek()))), myg('Nutraukti', pradzia, 'sal')]);
    laik = setInterval(() => { sk.textContent = rodo(); }, 250);
    if (garsas) tylu = varpeliai();
  }

  function klausk(sek, i = 0, ats = {}) {
    if (i === KLAUSIMAI.length) { b.pratybos.push({ kada: Date.now(), sek, ...ats }); b.pratybos = b.pratybos.slice(-20); issaugok(); return pabaiga(); }
    const [k, kl] = KLAUSIMAI[i], imk = (v) => () => klausk(sek, i + 1, { ...ats, [k]: v });
    rodyk([h('p', `${i + 1} iš ${KLAUSIMAI.length}`), h('h2', { class: 'did', tabindex: '-1' }, kl)], [myg('Taip', imk(true)), myg('Ne', imk(false))]);
  }

  function pabaiga() {
    const p = paskutines(), pries = b.pratybos.at(-2), taisyk = KLAUSIMAI.filter(([k, , gerai]) => p[k] !== gerai), d = pries && pries.sek - p.sek;
    rodyk([h('h2', { class: 'did', tabindex: '-1' }, `${laikas(p.sek)}`), h('p', { class: 'pap' }, d > 0 ? `${kiek(d, 'sekunde', 'sekundėmis', 'sekundžių')} greičiau nei praeitą kartą.` : taisyk.length ? 'Išbandėt. Štai ką pataisyti:' : 'Visi vietoje, telefonas su jumis, prie lango nieko. Geriau nelabai ir būna.'),
      taisyk.length > 0 && h('ul', { class: 'taisyk' }, taisyk.map(([, , , t2]) => h('li', t2))), h('p', 'Po pusmečio pasiūlysiu pakartoti: vaikai paauga, daiktai persikrausto.')],
    [h('a', { class: 'pag', href: '#/' }, 'Į šiandieną'), myg('Dar kartą', pradzia, 'sal')]);
  }
  pradzia();
  return { pavadinimas: 'Šeimos pratybos', pilnas: true, el, baik: () => { valyk(); uzr?.release?.().catch?.(() => {}); } };
}

/** „Šiandien“ ekrane: tik jei pratybos jau buvo ir praėjo pusė metų. */
export function pratybuPriminimas(dabar = Date.now()) {
  const p = paskutines();
  if (!p || dienuTarp(p.kada, dabar) < PUSMETIS) return null;
  return h('section', { class: 'kort darbas', style: { '--sritis': 'var(--krize)' } }, h('h3', 'Praėjo pusė metų nuo pratybų'), h('p', { class: 'ka' }, `Tada užtrukot ${laikas(p.sek)} O dabar?`), h('div', { class: 'eilute' }, h('a', { class: 'sal', href: '#/pratybos' }, 'Pakartoti')));
}
