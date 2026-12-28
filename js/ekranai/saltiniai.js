// „Iš kur tai žinau“: šaltinių sąrašas po pamoka, situacija ar krizės kortele.
import { h, dataM, kiek } from '../ui.js';

/** Pamokos gale – viena eilutė, kuri atsiskleidžia: vieta reikalinga tam, ką daryti šiandien. */
export function saltiniaiTrumpai(p) {
  const n = p.saltiniai.length, ne = p.saltiniai.filter((s) => !s.patikrinta).length, s = saltiniai(p);
  s.firstChild.remove();
  return h('details', { class: 'salt-d' }, h('summary', h('b', 'Iš kur tai žinau'), ` · ${kiek(n, 'šaltinis', 'šaltiniai', 'šaltinių')}${ne ? (ne === n ? ', dar nepatikrinta' : `, ${ne} dar nepatikr.`) : ''}`), s);
}

export function saltiniai(p) {
  if (!p.saltiniai.length) return h('section', { class: 'salt' }, h('b', 'Iš kur tai žinau'), h('p', { class: 'blankus' }, 'Čia gyvenimiška istorija ir sveikas protas, ne taisyklė. Šaltinio nėra.'));
  return h('section', { class: 'salt' }, h('b', 'Iš kur tai žinau'),
    h('ul', p.saltiniai.map((s) => h('li',
      h('span', { class: `busena ${s.patikrinta ? 'taip' : 'ne'}` }, s.patikrinta ? 'patikrinta' : 'nepatikrinta'), ' ',
      h('a', { href: s.url, target: '_blank', rel: 'noopener noreferrer' }, s.v),
      h('span', { class: 'blankus' }, s.patikrinta ? ` · ${dataM(s.data)}${s.pastaba ? `. ${s.pastaba}` : ''}` : ` · žiūrėta ${dataM(s.data)}${s.pastaba ? `. ${s.pastaba}` : ''}`)))));
}
