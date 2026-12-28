// Vientisas kelias: pamokos iš eilės, kiekviena remiasi ankstesne. Galima pasirinkti, kad dienos pamoka būtų iš čia.
import { h, svg, pikt, kiek } from '../ui.js';
import { keliasPagal } from '../../turinys/index.js';
import { b, issaugok } from '../busena.js';
import { paaiskinkKortele } from './paaiskink.js';
import { piesinys } from '../piesiniai/index.js';

const nueita = (k) => k.pamokos.filter((p) => b.baigtos[p.id]).length;
const juosta = (k) => h('div', { class: 'juosta' }, h('i', { style: `width:${100 * nueita(k) / k.pamokos.length}%` }));

export const kelioKortele = (k) => h('a', { class: 'kort kelias-k', href: `#/kelias/${k.id}`, style: { '--sritis': `var(--${k.sritis})` } }, svg(piesinys(k.pamokos[0].pies)),
  h('span', h('b', k.v), h('br'), h('span', { class: 'maza blankus' }, nueita(k) ? `${nueita(k)} iš ${k.pamokos.length} pamokų` : k.apie), nueita(k) > 0 && juosta(k)));

export function kelias(id) {
  const k = keliasPagal(id);
  if (!k) return null;
  const kita = k.pamokos.find((p) => !b.baigtos[p.id]), n = nueita(k);
  const pas = h('div', { class: 'tarpas', style: 'gap:10px' });
  const piesk = (fokusas) => {
    const mano = b.kelias === k.id;
    pas.replaceChildren(h('button', { type: 'button', class: 'sal', 'aria-pressed': String(mano), onclick: () => { b.kelias = mano ? null : k.id; issaugok(); piesk(true); } }, mano ? 'Kasdien iš šito kelio ✓' : 'Noriu kasdien po vieną iš čia'),
      h('p', { class: 'maza', role: 'status' }, mano ? 'Gerai. „Šiandien“ ekrane kita pamoka bus iš čia. Kitos sritys palauks.' : 'Arba eik savo tempu, tiesiog paspausk.'));
    if (fokusas) pas.firstChild.focus();
  };
  piesk();
  return { pavadinimas: k.v, el: h('main', { class: 'lapas', style: { '--sritis': `var(--${k.sritis})` } },
    h('section', { class: 'plakatas sr-galva' }, h('div', { class: 'eilute', style: 'justify-content:space-between' }, h('a', { class: 'ikona', href: '#/sritys', 'aria-label': 'Atgal į sritis' }, pikt('atgal')), h('span', { class: 'zyma' }, n === k.pamokos.length ? 'Nueita' : `${n} iš ${k.pamokos.length}`)),
      h('h1', k.v), h('p', n === k.pamokos.length ? k.baigta : k.apie), juosta(k),
      kita && h('a', { class: 'pag', style: 'justify-self:start', href: `#/pamoka/${kita.id}` }, n ? 'Tęsti' : 'Pradėti', pikt('pirmyn', 20)), kita && pas),
    h('section', { class: 'kort' }, h('h2', { style: 'padding:0 10px 4px' }, 'Pamokos iš eilės'), h('p', { class: 'maza blankus', style: 'padding:0 10px 8px' }, `${kiek(k.pamokos.length, 'pamoka', 'pamokos', 'pamokų')}. Kiekviena remiasi ankstesne, tad geriau nešokinėti.`),
      h('ol', { class: 'sarasas' }, k.pamokos.map((p) => h('li', h('a', { href: `#/pamoka/${p.id}`, 'aria-current': p === kita ? 'step' : null }, h('span', { class: `zenkl ${b.baigtos[p.id] ? 'yra' : p === kita ? 'dabar' : ''}` }, b.baigtos[p.id] ? pikt('varnele', 20) : p.nr), h('span', h('b', p.v), h('br'), h('span', { class: 'maza blankus' }, p.kabliukas))))))), h('div', { style: 'margin-top:14px' }, paaiskinkKortele(k))) };
}
