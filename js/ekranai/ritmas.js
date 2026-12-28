// Gaivinimo treniruoklis: 30 paspaudimų ekrane, telefonas matuoja tempą. Pirma su garsu, tada be jo.
import { h, svg, pikt } from '../ui.js';
import { piesinys } from '../piesiniai/index.js';
import { b, issaugok } from '../busena.js';
import { taktas } from '../garsas.js';
import { KIEK, vertink, dabartinis, rezultatas, geresnis } from '../ritmas.js';

const ZODIS = { letai: 'Per lėtai', gerai: 'Gerai', greitai: 'Per greitai', netolygu: 'Netolygu' };
const PATARK = { letai: 'Greičiau. Širdžiai reikia bent 100 kartų per minutę.', gerai: 'Toks ritmas ir varo kraują į smegenis.', greitai: 'Lėčiau. Krūtinė turi spėti pakilti, kitaip širdis neprisipildo.', netolygu: 'Vidurkis geras, bet tarpai šokinėja. Klausyk takto ir laikykis jo.' };

export function ritmas() {
  let tylu = () => {}, klaus = () => {};
  const t = h('div', { class: 'krk-t' }), a = h('div', { class: 'krk-a' });
  const el = h('main', { class: 'krk', style: { '--sritis': 'var(--pagalba)' } },
    h('div', { class: 'krk-v' }, h('a', { class: 'ikona', href: '#/sritis/pagalba', 'aria-label': 'Uždaryti' }, pikt('uzdaryti')), h('h1', 'Gaivinimo ritmas')), t, a);
  const valyk = () => { tylu(); tylu = () => {}; klaus(); klaus = () => {}; };
  const rodyk = (turinys, veiksmai) => { valyk(); t.replaceChildren(...turinys.filter(Boolean)); a.replaceChildren(...veiksmai.filter(Boolean)); t.querySelector('.did')?.focus({ preventScroll: true }); scrollTo(0, 0); };
  const myg = (x, onclick, kl = 'pag') => h('button', { type: 'button', class: kl, onclick }, x);

  const pradzia = () => rodyk([svg(piesinys('gaivinimas')), h('h2', { class: 'did', tabindex: '-1' }, 'Paspausk 30 kartų. Į taktą.'), h('p', { class: 'pap' }, 'Telefonas moko ritmo, ne gylio. Gyliui – kursai su manekenu.'),
    b.ritmas && h('p', `Geriausias bandymas: ${geriausias()}`)], [myg('Pradėti su garsu', () => spausk(false)), myg('Iškart be garso', () => spausk(true), 'sal')]);

  function spausk(be) {
    let laikai = [], paskut = 0;
    const sk = h('b', { 'aria-hidden': 'true' }, '0'), kaip = h('span', be ? 'Spausk savo ritmu' : 'Spausk į taktą'), balsas = h('p', { class: 'sr', role: 'status' });
    const btn = h('button', { type: 'button', class: 'spaudykla' }, sk, h('small', `iš ${KIEK}`), kaip);
    const kartas = (kada) => {
      if (laikai.length && kada - laikai.at(-1) > 2500) laikai = []; // sustojo – skaičiuojam iš naujo
      laikai.push(kada); sk.textContent = String(laikai.length);
      const d = dabartinis(laikai), v = d && laikai.length > 3 ? vertink(d) : null;
      if ((btn.dataset.kaip ?? null) !== v) { if (v) { btn.dataset.kaip = v; balsas.textContent = ZODIS[v]; } else delete btn.dataset.kaip; }
      kaip.textContent = v ? ZODIS[v] : 'Dar…';
      if (!matchMedia('(prefers-reduced-motion:reduce)').matches) btn.animate([{ scale: 0.95 }, { scale: 1 }], 160);
      if (laikai.length === KIEK) pabaiga(laikai, be);
    };
    // Matuojam prisilietimo, ne atleidimo akimirką. „click“ lieka ekrano skaitytuvams.
    btn.addEventListener('pointerdown', (e) => { e.preventDefault(); paskut = e.timeStamp; kartas(e.timeStamp); });
    btn.addEventListener('click', (e) => { if (e.timeStamp - paskut > 700) { paskut = e.timeStamp; kartas(e.timeStamp); } });
    const klav = (e) => { if ((e.key !== ' ' && e.key !== 'Enter') || (e.target.closest?.('a,button') && e.target !== btn)) return; e.preventDefault(); if (e.repeat) return; paskut = e.timeStamp; kartas(e.timeStamp); };
    const atleido = (e) => { if (e.key === ' ' && e.target === btn) e.preventDefault(); };
    rodyk([btn, balsas, !be && h('p', { class: 'maza', style: 'text-align:center' }, 'Negirdi? Patikrink garsumą ir tylos jungiklį telefono šone.')], [myg('Sustoti', pradzia, 'sal')]);
    addEventListener('keydown', klav); addEventListener('keyup', atleido); klaus = () => { removeEventListener('keydown', klav); removeEventListener('keyup', atleido); };
    btn.focus({ preventScroll: true });
    if (!be) tylu = taktas();
  }

  function pabaiga(laikai, be) {
    const r = rezultatas(laikai), n = { ...r, be, kada: Date.now() };
    const rek = n.pataike > 0 && (geresnis(n, b.ritmas) > 0 || !b.ritmas);
    if (rek) { b.ritmas = { tempas: n.tempas, pataike: n.pataike, is: n.is, be, kada: n.kada }; issaugok(); }
    rodyk([h('h2', { class: 'did', tabindex: '-1' }, `${ZODIS[r.kaip]}. ${r.tempas} per minutę.`), h('p', { class: 'pap' }, `Į ritmą pataikė ${r.pataike} iš ${r.is} tarpų. Reikia 100–120 per minutę.`), h('p', { class: 'pap' }, PATARK[r.kaip]),
      h('p', rek ? (be ? 'Tai geriausias tavo bandymas.' : 'Geriausias kol kas. Dabar svarbiausia: be garso.') : b.ritmas ? `Geriausias lieka: ${geriausias()}` : 'Šito dar nesaugau: pabandyk su garsu.'),
      h('p', { class: 'maza' }, 'Telefonas moko ritmo, ne gylio. Gyliui – kursai su manekenu.')],
    [be ? myg('Dar kartą be garso', () => spausk(true)) : myg('Dabar be garso', () => spausk(true)), myg('Su garsu', () => spausk(false), 'sal')]);
    // Trisdešimt pirmas paspaudimas iš įpročio neturi paspausti mygtuko.
    const mg = [...a.querySelectorAll('button')]; mg.forEach((x) => { x.disabled = true; }); setTimeout(() => mg.forEach((x) => { x.disabled = false; }), 700);
  }
  pradzia();
  return { pavadinimas: 'Gaivinimo ritmas', pilnas: true, el, baik: valyk };
}
export const geriausias = () => `${b.ritmas.tempas} per minutę, pataikyta ${b.ritmas.pataike}${b.ritmas.is ? ` iš ${b.ritmas.is}` : ''}${b.ritmas.be ? ', be garso' : ''}.`;
