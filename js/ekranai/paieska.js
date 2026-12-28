// Paieškos laukas „Sritys“ ir „Kas dabar?“ ekranams. Krizės kortelė visada viršuje, didelė.
import { h, svg, pikt } from '../ui.js';
import { srZenklas } from '../sritys.js';
import { kortelesKrizei } from '../../turinys/krizes.js';
import { RAKTAZODZIAI } from '../../turinys/raktazodziai.js';
import { indeksas, ieskok } from '../paieska.js';
import { IRANKIAI } from './irankiai.js';
import { piesinys } from '../piesiniai/index.js';

const RUSYS = { dabar: 'Krizės kortelė', pamoka: 'Pamoka', situacija: 'Situacija', rastai: 'Gatavas raštas', irankis: 'Įrankis' };
const uzklausos = {}; // prisimenam tik tam, kad grįžus iš ką tik atidaryto radinio nereikėtų rašyti iš naujo
let atidaryta = 0;
export const pamirskPaieska = () => { for (const k of Object.keys(uzklausos)) delete uzklausos[k]; };
// Kol pamokos dar kraunasi, ieškom bent tarp krizių kortelių: jų reikia pirmiausia.
let ind = null, viskas = false;
const visas = () => Promise.all([import('../../turinys/index.js'), import('../../turinys/rastai.js')]).then(([m, { rastai }]) => { if (viskas) return; viskas = true; ind = indeksas({ pamokos: m.visosPamokos, situacijos: m.situacijos, rastai, irankiai: Object.entries(IRANKIAI).map(([id, x]) => ({ id, v: x.v, apie: x.t, zodziai: x.zodziai ?? '', sritis: x.sritys[0] })), korteles: kortelesKrizei, raktazodziai: RAKTAZODZIAI }); });

function radiniai(q, kur) {
  ind ??= indeksas({ pamokos: [], situacijos: [], korteles: kortelesKrizei, raktazodziai: RAKTAZODZIAI });
  const r = ieskok(ind, q);
  // Sunkiausių žodžių neprisimenam: grįžus laukas būna tuščias.
  if (kortelesKrizei.find((k) => k.id === r[0]?.id)?.rimta) pamirskPaieska();
  const nera = kur === 'dabar' && r[0]?.rusis !== 'dabar' && h('section', { class: 'kort tarpas' }, h('h2', 'Tokios krizės kortelės nėra'), h('p', 'Rimta ar neaišku? Skambink – ten pasakys, ką daryti.'), h('a', { class: 'k112', href: 'tel:112' }, 'Skambinti 112'));
  if (!r.length) return [nera, h('section', { class: 'kort tarpas' }, h('h2', 'Tokio žodžio nepažįstu'),
    h('p', { class: 'blankus' }, 'Pabandyk kitu, vienu žodžiu: „dega“, „kraujas“, „alga“, „nuoma“.'),
    kur !== 'dabar' && h('a', { class: 'pag', href: '#/dabar' }, 'Kažkas nutiko? „Kas dabar?“', pikt('pirmyn', 20)))].filter(Boolean);
  let n = 0; while (r[n]?.rusis === 'dabar') n++;
  const kr = r.slice(0, n), kiti = r.slice(n), kortele = (id) => kortelesKrizei.find((k) => k.id === id);
  return [
    nera, kr.length > 0 && h('div', { class: 'rad-kr' }, kr.map((x, i) => { const k = kortele(x.id); return h('a', { href: `#/dabar/${x.id}`, class: i ? '' : 'pirma', style: { '--sritis': `var(--${x.sritis})` } }, svg(piesinys(k.ik ?? k.z[0].pies)), h('span', h('small', 'Jei tai vyksta dabar'), h('b', x.v)), pikt('pirmyn')); })),
    kiti.length > 0 && h('section', { class: 'kort', style: 'padding:12px' }, h('ul', { class: 'sarasas' }, kiti.map((x) => h('li', h('a', { href: x.rusis === 'irankis' ? `#/${x.id}` : `#/${x.rusis}/${x.id}` },
      h('span', { class: 'sr-kv', style: { '--sritis': `var(--${x.sritis})` } }, svg(srZenklas(x.sritis, 30))), h('span', h('b', x.v), h('br'), h('span', { class: 'maza blankus' }, RUSYS[x.rusis], x.rusis !== 'dabar' && ` · ${x.apie}`))))))),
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
