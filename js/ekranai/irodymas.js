// Savaitės įrodymas: septynios nematytos situacijos ir palyginimas su pirma diena.
import { h, svg, kiek, dataM } from '../ui.js';
import { SRITYS, SRICIU_ID, srZenklas } from '../sritys.js';
import { b, issaugok } from '../busena.js';
import { pamokos } from '../../turinys/index.js';
import { IRODYMAS } from '../../turinys/irodymas.js';
import { palygink, isvada, irodymoLaikas } from '../irodymas.js';
import { grotuvas } from './grotuvas.js';
import { testoKlausimas } from './pradzia-testas.js';

const ZENKLAI = { gerai: ['✓', 'žinojai'], klaida: ['×', 'suklydai'], nezinau: ['?', 'nežinojai'] };

export function irodymas() {
  if (!b.testas) return null;
  const n = IRODYMAS.length, gr = grotuvas({ sritis: 'mastymas', isKur: '#/', pavadinimas: 'Savaitės įrodymas', zingsniu: n + 1 }), ats = { ...b.juodr.irodymas };
  const klausk = (i) => (i >= n ? baik() : testoKlausimas(gr, IRODYMAS[i], { i, tolyn: i === n - 1 ? 'Palygink' : 'Toliau', atsake: (r) => { ats[IRODYMAS[i].sritis] = r; b.juodr.irodymas = { ...ats }; issaugok(); }, toliau: () => klausk(i + 1) }));
  const baik = () => { b.irodymas = { kada: Date.now(), atsakymai: ats, pries: { ...b.testas.atsakymai }, priesKada: b.testas.kada }; delete b.juodr.irodymas; issaugok(); rezultatas(); };
  const rezultatas = () => {
    const x = b.irodymas, r = palygink(x.pries ?? b.testas.atsakymai, x.atsakymai, IRODYMAS.map((q) => q.sritis));
    gr.el.style.setProperty('--sritis', 'var(--pinigai)');
    const zen = (a) => h('span', { class: `ir-z ${a}` }, h('span', { 'aria-hidden': 'true' }, ZENKLAI[a][0]), h('span', { class: 'sr' }, ZENKLAI[a][1]));
    const silpna = r.eil.find((e) => e.dabar !== 'gerai'), pam = silpna && (pamokos.find((p) => p.sritis === silpna.s && !b.baigtos[p.id]) ?? pamokos.find((p) => p.sritis === silpna.s));
    gr.el.classList.add('ir-galas'); gr.rodyk({ i: n, piesinys: 'planas', turinys: [
      h('h2', { tabindex: '-1' }, `Tada ${r.pries}, dabar ${r.dabar} iš ${r.viso}`), h('p', isvada(r)),
      h('table', { class: 'ir-l' }, h('thead', h('tr', h('th', { scope: 'col' }, 'Sritis'), h('th', { scope: 'col' }, 'Pirma diena'), h('th', { scope: 'col' }, 'Dabar'))),
        h('tbody', r.eil.map((e) => h('tr', { style: { '--sritis': `var(--${e.s})` } }, h('th', { scope: 'row' }, h('span', { class: 'ir-s' }, svg(srZenklas(e.s)), SRITYS[e.s].v)), h('td', zen(e.pries)), h('td', zen(e.dabar)))))),
      h('p', { class: 'maza blankus' }, `Pirmas testas: ${dataM(x.priesKada ?? b.testas.kada)} Šis: ${dataM(x.kada)} Klausimai skirtingi, po vieną sričiai, tad tai ne pažymys, o apytikris vaizdas.`),
    ], veiksmai: [pam ? h('a', { class: 'pag pilnas', href: `#/pamoka/${pam.id}` }, `${b.baigtos[pam.id] ? 'Pakartoti' : 'Pamoka'}: ${SRITYS[pam.sritis].v}`) : h('a', { class: 'pag pilnas', href: '#/' }, 'Į šiandieną'), pam && h('a', { class: 'sal pilnas', href: '#/' }, 'Užteks šiandien')].filter(Boolean) });
  };
  if (b.irodymas) rezultatas(); else { const x = IRODYMAS.findIndex((q) => !ats[q.sritis]); klausk(x < 0 ? n : x); } // atsakyta – atsakyta: matyto klausimo antrą kartą neduodam
  return { el: gr.el, pavadinimas: 'Savaitės įrodymas', pilnas: true, baik: gr.baik };
}

/** „Šiandien“ ekrane – kai savaitė praėjo. Neskubina: palauks ir rytojaus. */
export function irodymoKortele(dabar = Date.now()) {
  if (!irodymoLaikas(b, dabar)) return null;
  return h('section', { class: 'kort tarpas irodymas-k', style: { '--sritis': 'var(--mastymas)' } }, h('h3', 'Savaitė praėjo. Ar kas pasikeitė?'), h('p', { class: 'maza' }, 'Septynios situacijos, kurių dar nematei. Trys minutės. Paskui palyginsim su pirma diena, be pagražinimų.'), h('a', { class: 'sal', style: 'justify-self:start', href: '#/irodymas' }, 'Pasitikrinti'));
}

/** Pažangos ekrane – jau turimas rezultatas. */
export function irodymoSantrauka() {
  if (!b.irodymas || !b.testas) return null;
  const r = palygink(b.irodymas.pries ?? b.testas.atsakymai, b.irodymas.atsakymai, SRICIU_ID);
  return h('section', { class: 'kort tarpas' }, h('h2', 'Savaitės įrodymas'), h('p', `Pirmą dieną ${r.pries} iš ${r.viso}, po savaitės ${r.dabar} iš ${r.viso}. ${kiek(r.eil.filter((e) => e.pokytis > 0).length, 'sritis pajudėjo', 'sritys pajudėjo', 'sričių pajudėjo')} į priekį.`), h('a', { class: 'sal', style: 'justify-self:start', href: '#/irodymas' }, 'Pažiūrėti'));
}
