// „Ko šita programėlė nepakeis“: vienas ekranas, be smulkaus šrifto.
import { h, pikt } from '../ui.js';
import { SALTINIAI } from '../../turinys/saltiniai.js';
const isore = (href, t) => h('a', { href, target: '_blank', rel: 'noopener noreferrer' }, t);
export function riba() {
  const e = (sr, v, ...t) => h('li', { style: { '--sritis': `var(--${sr})` } }, h('b', v), h('p', { class: 'maza' }, t));
  return { pavadinimas: 'Ko šita programėlė nepakeis', el: h('main', { class: 'lapas' },
    h('div', { class: 'virsus' }, h('h1', { class: 'riba-h' }, 'Ko šita programėlė nepakeis'), h('a', { class: 'ikona', href: '#/', 'aria-label': 'Uždaryti' }, pikt('uzdaryti'))),
    h('ul', { class: 'riba' },
      e('pagalba', 'Gyvų kursų', 'Kur spausti, sužinai čia. Kaip stipriai – parodys tik manekenas. ', isore('https://redcross.lt/pirmosios-pagalbos-mokymai-gyventojams-nemokamai/', 'Raudonojo Kryžiaus kursai')),
      e('kunas', 'Gydytojo', 'Ji nemato, kaip atrodai. Neramu – klausk žmogaus. Blogai dabar – 112.'),
      e('teises', 'Teisininko', 'Ji teisme šalia nestovės. Yra ', isore(SALTINIAI.VGTPT.url, 'nemokama teisinė pagalba'), '.'),
      e('krize', 'Oficialių nurodymų', 'Klausyk LRT ir perspėjimų telefone. Čia parašyta kitaip? Teisūs jie.')),
    h('p', { class: 'maza', style: 'margin-top:12px;max-width:60ch' }, 'O ką ji gali? Kad blogą dieną nepradėtum nuo nulio.'),
    h('a', { class: 'sal', style: 'margin-top:12px', href: '#/rankoms' }, 'Išbandyti rankomis')) };
}
