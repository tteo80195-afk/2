// Paieškos laukas „Sritys“ ir „Kas dabar?“ ekranams. Krizės kortelė visada viršuje, didelė.
import { h, svg, pikt } from '../ui.js';
import { srZenklas } from '../sritys.js';
import { kortelesKrizei } from '../../turinys/krizes.js';
import { RAKTAZODZIAI } from '../../turinys/raktazodziai.js';
import { indeksas, ieskok } from '../paieska.js';
import { IRANKIAI } from './irankiai.js';
import { trumpai } from '../../turinys/trumpai.js';
import { SALTINIAI } from '../../turinys/saltiniai.js';
import { piesinys } from '../piesiniai/index.js';

const RUSYS = { dabar: 'Krizės kortelė', pamoka: 'Pamoka', situacija: 'Situacija', rastai: 'Gatavas raštas', irankis: 'Įrankis' };
const uzklausos = {}; // prisimenam tik tam, kad grįžus iš ką tik atidaryto radinio nereikėtų rašyti iš naujo
let atidaryta = 0;
export const pamirskPaieska = () => { for (const k of Object.keys(uzklausos)) delete uzklausos[k]; };
// Kol pamokos dar kraunasi, ieškom bent tarp krizių kortelių: jų reikia pirmiausia.
let ind = null, viskas = false;
const visas = () => Promise.all([import('../../turinys/index.js'), import('../../turinys/rastai.js')]).then(([m, { rastai }]) => { if (viskas) return; viskas = true; ind = indeksas({ pamokos: m.visosPamokos, situacijos: m.situacijos, rastai, irankiai: Object.entries(IRANKIAI).map(([id, x]) => ({ id, v: x.v, apie: x.t, zodziai: x.zodziai ?? '', sritis: x.sritys[0] })), korteles: kortelesKrizei, raktazodziai: RAKTAZODZIAI }); });

const trumpas = (x) => h('section', { class: `kort tarpas${x.rimta ? ' rimtas' : ''}` }, x.rimta && h('button', { type: 'button', class: 'pag', onclick: () => { pamirskPaieska(); location.replace('#/sritys'); if (location.hash === '#/sritys') dispatchEvent(new HashChangeEvent('hashchange')); } }, 'Greitai uždaryti'), h('h2', x.v), ...((T, S) => (x.rimta ? [T[0], S, T.slice(1)] : [T, S]))(x.t.map((t) => h('p', t)), [x.tel && h('a', { class: 'sal', href: `tel:${x.tel[1].replace(/\s/g, '')}` }, pikt('telefonas', 22), `${x.tel[0]} ${x.tel[1]}`), x.sos && h('a', { class: 'k112', href: 'tel:112' }, 'Skambinti 112')]),
  x.kr && h('a', { class: 'sal', href: `#/dabar/${x.kr}` }, `${x.krv} Atidaryk kortelę`), x.kr2 && h('a', { class: 'sal', href: `#/dabar/${x.kr2[0]}` }, x.kr2[1]), x.np && h('p', { class: 'maza nepatikr' }, h('b', 'Nepatikrinta. '), x.np), h('p', { class: 'maza blankus' }, x.np && !x.s.length ? 'Svarbiausia čia – 112.' : x.s.length ? [`Pagal: ${x.s.map((k) => SALTINIAI[k].v).join('; ')}`] : 'Trumpas patarimas be atskiro šaltinio. Svarbiausia čia – 112.'));

function radiniai(q, kur) {
  ind ??= indeksas({ pamokos: [], situacijos: [], korteles: kortelesKrizei, raktazodziai: RAKTAZODZIAI });
  const r = ieskok(ind, q);
  // Sunkiausių žodžių neprisimenam: grįžus laukas būna tuščias.
  if (kortelesKrizei.find((k) => k.id === r[0]?.id)?.rimta) pamirskPaieska();
  if (r[0]?.id !== 'sunku' && trumpai(q)?.rimta) pamirskPaieska();
  const n = r.tikros ?? 0, tr = !n || r[0].id !== 'sunku' ? trumpai(q) : null, kortele = (id) => kortelesKrizei.find((k) => k.id === id);
  const kr = tr ? [] : r.slice(0, n), kiti = tr && kur === 'dabar' ? [] : r.slice(n).filter((x) => kur !== 'dabar' || x.rusis !== 'dabar');
  // Kortelės nėra: taip ir pasakom. Žemiau – artimiausios, bet be „tai vyksta dabar“.
  const artimos = !tr && kur === 'dabar' && !n ? [...new Set([...r.filter((x) => x.rusis === 'dabar').map((x) => x.id), 'nekvepuoja', 'kraujas', 'uzspringo'])].slice(0, 3) : [];
  // Raštas ar įrankis – tai, ką gali padaryti iškart: jis pirmas.
  if (kur === 'dabar' && !n) kiti.sort((a, z) => ['rastai', 'irankis'].includes(z.rusis) - ['rastai', 'irankis'].includes(a.rusis));
  const nera = tr ? trumpas(tr) : kur === 'dabar' && !n && h('section', { class: 'kort tarpas' }, h('h2', 'Tokios kortelės neturiu'), h('p', kiti.length ? 'Jei pavojus – 112. Jei ne, gal tiks kas nors iš šitų.' : 'Jei pavojus – 112. Ten pasakys, ką daryti.'), !kiti.length && h('a', { class: 'k112', href: 'tel:112' }, 'Skambinti 112'));
  if (!r.length && !tr && kur !== 'dabar') return [h('section', { class: 'kort tarpas' }, h('h2', 'Tokio žodžio nepažįstu'),
    h('p', { class: 'blankus' }, 'Pabandyk kitu, vienu žodžiu: „dega“, „kraujas“, „alga“, „nuoma“.'),
    h('a', { class: 'pag', href: '#/dabar' }, 'Kažkas nutiko? „Kas dabar?“', pikt('pirmyn', 20)))];
  const sarasas = kiti.length > 0 && h('section', { class: 'kort', style: 'padding:12px' }, h('ul', { class: 'sarasas' }, kiti.map((x) => h('li', h('a', { href: x.rusis === 'irankis' ? `#/${x.id}` : `#/${x.rusis}/${x.id}` },
      h('span', { class: 'sr-kv', style: { '--sritis': `var(--${x.sritis})` } }, svg(srZenklas(x.sritis, 30))), h('span', h('b', x.v), h('br'), h('span', { class: 'maza blankus' }, RUSYS[x.rusis], x.rusis !== 'dabar' && ` · ${x.apie}`)))))));
  return [
    nera, kr.length > 0 && h('div', { class: 'rad-kr' }, kr.map((x, i) => { const k = kortele(x.id); return h('a', { href: `#/dabar/${x.id}`, class: i ? '' : 'pirma', style: { '--sritis': `var(--${x.sritis})` } }, svg(piesinys(k.ik ?? k.z[0].pies)), h('span', h('small', 'Jei tai vyksta dabar'), h('b', x.v)), pikt('pirmyn')); })),
    ...(n ? [] : [sarasas]), artimos.length > 0 && h('div', { class: 'rad-kr' }, h('p', { class: 'maza', style: 'margin:4px 0 0' }, 'Gal kuri iš šitų?'), artimos.map((id) => { const k = kortele(id); return h('a', { href: `#/dabar/${id}`, style: { '--sritis': `var(--${k.sritis})` } }, svg(piesinys(k.ik ?? k.z[0].pies)), h('span', h('b', k.v)), pikt('pirmyn')); })),
    n > 0 && sarasas,
  ].filter(Boolean);
}

/** @param {'sritys'|'dabar'} kur  @param {string} uzuomina  @param {Node[]} kitaip  kas rodoma, kol nieko neieškoma */
export function paieskosLaukas(kur, uzuomina, kitaip) {
  if (Date.now() - atidaryta > 600000) pamirskPaieska();
  atidaryta = 0;
  const vieta = h('div', { class: 'rad', 'aria-live': 'polite', onclick: (e) => { if (e.target.closest('a')) atidaryta = Date.now(); } });
  const laukas = h('input', { type: 'search', class: 'paieska', placeholder: uzuomina, 'aria-label': 'Ieškoti pamokų ir krizių kortelių', value: uzklausos[kur] ?? '', autocomplete: 'off', enterkeyhint: 'search', oninput: () => { uzklausos[kur] = laukas.value; rodyk(); } });
  const rodyk = () => { const q = laukas.value.trim(); vieta.replaceChildren(...(q.length > 1 ? radiniai(q, kur) : kitaip.flat(3))); };
  rodyk(); if (!viskas) visas().then(() => { if (laukas.isConnected && laukas.value.trim()) rodyk(); }).catch(() => {});
  return [laukas, vieta];
}
