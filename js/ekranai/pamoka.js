import { h, tekstas, kiek, data } from '../ui.js';
import { grotuvas } from './grotuvas.js';
import { zingsnis } from './zingsniai.js';
import { pamokos, pamokaPagal } from '../../turinys/index.js';
import { b, baikPamoka, issaugok } from '../busena.js';
import { darboKortele } from './darbas.js';
import { dienosPlanas } from '../planas.js';
import { slaptas } from '../piesiniai/index.js';
import { situacijos } from '../../turinys/index.js';

export function saltiniai(p) {
  return h('section', { class: 'salt' }, h('b', 'Iš kur tai žinau'),
    h('ul', p.saltiniai.map((s) => h('li',
      h('span', { class: `busena ${s.patikrinta ? 'taip' : 'ne'}` }, s.patikrinta ? 'patikrinta' : 'nepatikrinta'), ' ',
      h('a', { href: s.url, target: '_blank', rel: 'noopener noreferrer' }, s.v),
      h('span', { class: 'blankus' }, s.patikrinta ? ` · ${data(s.data)} ${s.data.slice(0, 4)}${s.pastaba ? `. ${s.pastaba}` : ''}` : ` · žiūrėta ${data(s.data)} ${s.data.slice(0, 4)}${s.pastaba ? `. ${s.pastaba}` : ''}`)))));
}

export function pamoka(id) {
  const p = pamokaPagal(id);
  if (!p) return null;
  const n = p.zingsniai.length + 1;
  const gr = grotuvas({ sritis: p.sritis, isKur: b.testas ? '#/' : '#/pradzia', pavadinimas: p.v, zingsniu: n });
  let i = 0;
  const rodyk = () => {
    gr.isvalyk();
    if (i === n - 1) return pabaiga();
    const z = p.zingsniai[i];
    // Jei piešinio užrašas pasako skaičių, kurį dar reikės spėti, jo kol kas nerodom.
    const pz = z.pies ?? p.pies, spes = (x) => x.tipas === 'spek' && (x.pies ?? p.pies) === pz;
    const veliau = p.zingsniai.slice(i + 1).some(spes);
    const tol = h('button', { type: 'button', class: 'pag pilnas', onclick: () => { i++; rodyk(); } }, i === 0 && z.tipas === 'aiskink' ? 'Pirmyn' : 'Toliau');
    const t = zingsnis(z, { leisk: (x) => { tol.disabled = !x; tol.hidden = !x; if (x && !veliau) gr.atverk(); }, sekla: `${p.id}${i}`, valymas: gr.valymas });
    if (i === 0) t.unshift(h('p', { class: 'zyma' }, p.v));
    gr.rodyk({ i, piesinys: pz, slepk: veliau || slaptas(z, pz), turinys: t, veiksmai: [tol] });
  };
  const pabaiga = () => {
    baikPamoka(p);
    const dp = dienosPlanas(b, { pamokos, situacijos }, Date.now());
    const sit = dp.situacija.id && !dp.situacija.atlikta ? dp.situacija.id : null;
    gr.rodyk({ i, gale: true, piesinys: p.pies, turinys: [
      h('h2', { tabindex: '-1' }, 'Išsinešk tai'),
      h('ul', { class: 'issinesk' }, p.issinesk.map((x, j) => h('li', h('span', { 'aria-hidden': 'true' }, j + 1), h('span', tekstas(x))))),
      darboKortele(p),
      h('p', { class: 'maza blankus' }, b.baigtos[p.id].kartai > 1 ? 'Klausimai iš šitos pamokos ateis patys, kai pradėsi pamiršti.' : `Rytoj paklausiu ${kiek(p.klausimai.length, 'klausimo', 'klausimų', 'klausimų')} iš šitos pamokos. Atsimeni – kitą kartą klausiu vėliau, pamiršai – greičiau.`),
      saltiniai(p),
    ], veiksmai: [
      sit && h('a', { class: 'pag pilnas', href: `#/situacija/${sit}` }, 'Dabar į situaciją'),
      h('a', { class: sit ? 'sal pilnas' : 'pag pilnas', href: '#/' }, 'Į šiandieną'),
    ].filter(Boolean) });
  };
  rodyk();
  return { el: gr.el, baik: () => { gr.baik(); issaugok(); }, pavadinimas: p.v, pilnas: true };
}
