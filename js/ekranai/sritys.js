import { h, svg, pikt, kiek, dienomis } from '../ui.js';
import { SRITYS, SRICIU_ID, srZenklas } from '../sritys.js';
import { pamokos, situacijos, keliai } from '../../turinys/index.js';
import { kelioKortele } from './kelias.js';
import { b } from '../busena.js';
import { sritiesPazanga } from '../planas.js';
import { dienuTarp } from '../kartojimas.js';
import { irankiai } from './irankiai.js';
import { paieskosLaukas } from './paieska.js';

const eile = () => (b.eile.length ? b.eile.filter((s) => SRITYS[s]) : SRICIU_ID);

export function sritys() {
  const tinklas = h('div', { class: 'sr-tinklas' }, eile().map((id) => {
      const s = SRITYS[id], pz = sritiesPazanga(b, id, pamokos, Date.now());
      return h('a', { class: 'plakatas', href: `#/sritis/${id}`, style: { '--sritis': `var(--${id})` } }, svg(srZenklas(id, 52)),
        h('div', { class: 'tarpas', style: 'gap:8px' }, h('h2', s.v), h('p', { class: 'maza' }, pz.baigta ? `${pz.baigta} iš ${pz.viso} pamokų` : s.apie), pz.baigta > 0 && h('div', { class: 'juosta' }, h('i', { style: `width:${100 * pz.baigta / pz.viso}%` }))));
    }));
  const pa = paieskosLaukas('sritys', 'Ieškok: alga, kraujas, nuoma…', [tinklas, h('h2', { style: 'margin:26px 0 12px' }, 'Vientisi keliai'), h('div', { class: 'keliai' }, keliai.map(kelioKortele)), h('h2', { style: 'margin:26px 0 12px' }, 'Čia ne skaitoma, čia daroma'), h('div', { class: 'irank' }, irankiai()), h('a', { class: 'sal', style: 'margin-top:18px', href: '#/riba' }, 'Ko šita programėlė nepakeis')]);
  return { pavadinimas: 'Sritys', el: h('main', { class: 'lapas' }, h('div', { class: 'virsus' }, h('h1', 'Ką nori mokėti?')), ...pa) };
}

export function sritis(id) {
  const s = Object.hasOwn(SRITYS, id) && SRITYS[id];
  if (!s) return null;
  const P = pamokos.filter((p) => p.sritis === id), S = P.flatMap((p) => situacijos.filter((x) => x.pamoka === p.id)), pz = sritiesPazanga(b, id, pamokos, Date.now());
  const zenkl = (yra, n) => h('span', { class: `zenkl ${yra ? 'yra' : ''}` }, yra ? pikt('varnele', 20) : n);
  const kada = (p) => {
    const kk = p.klausimai.map((_, i) => b.korteles[`${p.id}.${i}`]).filter(Boolean);
    if (!kk.length) return p.kabliukas;
    const d = Math.min(...kk.map((k) => dienuTarp(Date.now(), k.kitas)));
    return d <= 0 ? 'Laikas pakartoti' : `Paklausiu ${dienomis(d)}`;
  };
  return { pavadinimas: s.v, el: h('main', { class: 'lapas', style: { '--sritis': `var(--${id})` } },
    h('section', { class: 'plakatas sr-galva' }, h('div', { class: 'eilute', style: 'justify-content:space-between' }, h('a', { class: 'ikona', href: '#/sritys', 'aria-label': 'Atgal į sritis' }, pikt('atgal')), svg(srZenklas(id, 62))),
      h('h1', s.v), h('p', s.apie), pz.atmintis !== null && h('p', { class: 'zyma' }, `Iš to, ką matei, dabar prisimintum apie ${Math.round(pz.atmintis * 100)} %`)),
    keliai.filter((k) => k.sritis === id).map(kelioKortele), h('div', { class: 'irank' }, irankiai(id)),
    h('div', { class: 'dvi' },
      h('section', { class: 'kort' }, h('h2', { style: 'padding:0 10px 8px' }, 'Pamokos'), h('ol', { class: 'sarasas' }, P.map((p, i) => h('li', h('a', { href: `#/pamoka/${p.id}` }, zenkl(b.baigtos[p.id], i + 1), h('span', h('b', p.v), h('br'), h('span', { class: 'maza blankus' }, kada(p)))))))),
      h('section', { class: 'kort' }, h('h2', { style: 'padding:0 10px 8px' }, 'Situacijos'), S.length ? h('ul', { class: 'sarasas' }, S.map((x) => h('li', h('a', { href: `#/situacija/${x.id}` }, zenkl(b.situacijos[x.id], '?'), h('span', h('b', x.v), h('br'), h('span', { class: 'maza blankus' }, x.kabliukas)))))) : h('p', { class: 'blankus', style: 'padding:0 10px' }, `Kol kas ${kiek(0, '', '', 'situacijų')}.`)))) };
}
