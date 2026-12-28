import { h, tekstas, kiek } from '../ui.js';
import { grotuvas } from './grotuvas.js';
import { zingsnis } from './zingsniai.js';
import { saltiniaiTrumpai } from './saltiniai.js';
import { pamokos, pamokaPagal } from '../../turinys/index.js';
import { b, baikPamoka, issaugok, pradetaPamoka, zymekZingsni } from '../busena.js';
import { irankisPo } from './irankiai.js';
import { darboKortele } from './darbas.js';
import { dienosPlanas } from '../planas.js';
import { slaptas } from '../piesiniai/index.js';
import { situacijos } from '../../turinys/index.js';

/** Pamoka, iš kurios pabaigos žmogus išėjo į įrankį: grįžęs jis turi rasti pabaigą, o ne pirmą žingsnį. */
let isejo = null;

export function pamoka(id) {
  const p = pamokaPagal(id);
  if (!p) return null;
  const n = p.zingsniai.length + 1;
  const gr = grotuvas({ sritis: p.sritis, isKur: b.testas ? '#/' : '#/pradzia', pavadinimas: p.v, zingsniu: n });
  let i = Math.min(pradetaPamoka(id), n - 2), testi = i > 0;
  let grizo = isejo?.id === id && Date.now() - isejo.kada < 1800000; isejo = null; if (grizo) i = n - 1;
  const rodyk = () => {
    gr.isvalyk();
    if (i === n - 1) return pabaiga();
    zymekZingsni(p.id, i);
    const z = p.zingsniai[i];
    // Jei piešinio užrašas pasako skaičių, kurį dar reikės spėti, jo kol kas nerodom.
    const pz = z.pies ?? p.pies, spes = (x) => x.tipas === 'spek' && (x.pies ?? p.pies) === pz;
    const veliau = p.zingsniai.slice(i + 1).some(spes);
    const tol = h('button', { type: 'button', class: 'pag pilnas', onclick: () => { i++; rodyk(); } }, i === 0 && z.tipas === 'aiskink' ? 'Pirmyn' : 'Toliau');
    const t = zingsnis(z, { leisk: (x) => { tol.disabled = !x; tol.hidden = !x; if (x && !veliau) gr.atverk(); }, sekla: `${p.id}${i}`, valymas: gr.valymas });
    if (i === 0) t.unshift(h('p', { class: 'zyma' }, p.v));
    if (testi) { testi = false; t.unshift(h('p', { class: 'maza blankus' }, 'Tęsiam, kur baigei. ', h('button', { type: 'button', class: 'nuor', onclick: () => { i = 0; rodyk(); } }, 'Nuo pradžių'))); }
    gr.rodyk({ i, piesinys: pz, slepk: veliau || slaptas(z, pz), turinys: t, veiksmai: [tol] });
  };
  const pabaiga = () => {
    if (!grizo) baikPamoka(p); grizo = false;
    const dp = dienosPlanas(b, { pamokos, situacijos }, Date.now());
    const sit = dp.situacija.id && !dp.situacija.atlikta ? dp.situacija.id : null;
    gr.rodyk({ i, gale: true, piesinys: p.pies, turinys: [
      h('h2', { tabindex: '-1' }, 'Išsinešk tai'),
      h('ul', { class: 'issinesk' }, p.issinesk.map((x, j) => h('li', h('span', { 'aria-hidden': 'true' }, j + 1), h('span', tekstas(x))))),
      darboKortele(p),
      saltiniaiTrumpai(p),
      (() => { const x = irankisPo(p.id); x?.addEventListener('click', () => { isejo = { id: p.id, kada: Date.now() }; }); return x; })(),
      h('p', { class: 'maza blankus' }, b.baigtos[p.id].kartai > 1 ? 'Klausimai iš šitos pamokos ateis patys, kai pradėsi pamiršti.' : `Rytoj paklausiu ${kiek(p.klausimai.length, 'klausimo', 'klausimų', 'klausimų')} iš šitos pamokos. Atsimeni – kitą kartą klausiu vėliau, pamiršai – greičiau.`),
    ].filter(Boolean), veiksmai: [
      sit && h('a', { class: 'pag pilnas', href: `#/situacija/${sit}` }, 'Dabar į situaciją'),
      h('a', { class: sit ? 'sal pilnas' : 'pag pilnas', href: '#/' }, 'Į šiandieną'),
    ].filter(Boolean) });
  };
  rodyk();
  return { el: gr.el, baik: () => { gr.baik(); issaugok(); }, pavadinimas: p.v, pilnas: true };
}
