// Išbandymai rankoms: perskaitai, padedi telefoną, padarai, grįžti ir atsakai į tris klausimus. Laikas – tik sau.
import { h, svg, pikt, dataM, tekstas } from '../ui.js';
import { piesinys } from '../piesiniai/index.js';
import { b, issaugok } from '../busena.js';
import { dienuTarp } from '../kartojimas.js';
import { RANKOMS } from '../../turinys/rankoms.js';
import { pamokaPagal, ATVEJAI } from '../../turinys/index.js';
import { laikas } from './pratybos.js';
import { saltiniai } from './saltiniai.js';

const pask = (id) => (Array.isArray(b.rankos[id]) ? b.rankos[id].at(-1) : null);
const gerai = (x, p) => x.tikrink.filter((_, i) => !p.ne.includes(i)).length;

export function rankoms(id) {
  if (!id) return sarasas();
  const x = RANKOMS.find((r) => r.id === id); if (!x) return null;
  let laik = null, uzr = null;
  const t = h('div', { class: 'krk-t' }), a = h('div', { class: 'krk-a' });
  const el = h('main', { class: 'krk rankos', style: { '--sritis': `var(--${x.sritis})` } }, h('div', { class: 'krk-v' }, h('a', { class: 'ikona', href: '#/rankoms', 'aria-label': 'Atgal į išbandymus' }, pikt('uzdaryti')), h('h1', 'Rankoms')), t, a);
  const valyk = () => { clearInterval(laik); laik = null; uzr?.release?.().catch?.(() => {}); uzr = null; };
  const rodyk = (turinys, veiksmai) => { valyk(); t.replaceChildren(...turinys.flat().filter(Boolean)); a.replaceChildren(...veiksmai.filter(Boolean)); t.querySelector('.did')?.focus({ preventScroll: true }); scrollTo(0, 0); };
  const myg = (v, onclick, kl = 'pag') => h('button', { type: 'button', class: kl, onclick }, v);
  const zingsniai = () => h('ol', { class: 'r-z' }, x.z.map((z) => h('li', tekstas(z))));

  const pradzia = () => { const p = pask(x.id);
    rodyk([h('h2', { class: 'did', tabindex: '-1' }, x.v), h('p', { class: 'maza' }, x.reikia), zingsniai(), p && h('p', { class: 'maza' }, `Praeitą kartą, ${dataM(p.kada)}: ${laikas(p.sek)}, ${gerai(x, p)} iš ${x.tikrink.length}.`)],
      [myg('Įsidėmėjau. Padedu telefoną', eina)]); };

  function eina() {
    const nuo = Date.now(), sek = () => Math.floor((Date.now() - nuo) / 1000);
    const rodo = () => { const s = x.sek ? Math.abs(x.sek - sek()) : sek(); return `${x.sek && sek() > x.sek ? '+' : ''}${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
    const sk = h('p', { class: 'laikm', role: 'timer' }, rodo());
    rodyk([h('h2', { class: 'did', tabindex: '-1' }, 'Dabar dirba rankos.'), sk, h('p', { class: 'pap' }, 'Telefonas – ant stalo. Grįžk, kai baigsi.'), h('details', h('summary', { style: 'cursor:pointer;font-weight:650;padding:10px 0' }, 'Pamiršau žingsnį'), zingsniai())],
      [myg('Padaryta', () => klausk(Math.max(1, sek()))), myg('Nutraukti', pradzia, 'sal')]);
    laik = setInterval(() => { sk.textContent = rodo(); }, 250);
    navigator.wakeLock?.request('screen').then((u) => { if (laik) uzr = u; else u.release(); }, () => {});
  }

  function klausk(sek, i = 0, ne = []) {
    if (i === x.tikrink.length) { b.rankos[x.id] = [...(Array.isArray(b.rankos[x.id]) ? b.rankos[x.id] : []), { kada: Date.now(), sek, ne }].slice(-10); issaugok(); return pabaiga(); }
    const [k, geras] = x.tikrink[i], imk = (v) => () => klausk(sek, i + 1, v === geras ? ne : [...ne, i]);
    rodyk([h('p', `${i + 1} iš ${x.tikrink.length}`), h('h2', { class: 'did', tabindex: '-1' }, k)], [myg('Taip', imk(true)), myg('Ne', imk(false))]);
  }

  function pabaiga() {
    const p = pask(x.id), g = gerai(x, p), pm = pamokaPagal(x.pamoka);
    rodyk([h('h2', { class: 'did', tabindex: '-1' }, p.ne.length ? `${g} iš ${x.tikrink.length}. Dar vienas kartas – ir bus.` : 'Moki. Ne skaitei, o moki.'), h('p', { class: 'pap' }, `Užtruko ${laikas(p.sek).replace(/\.$/, '')}.`, !p.ne.length && ` ${x.po}`),
      p.ne.length > 0 && h('ul', { class: 'taisyk' }, p.ne.map((i) => h('li', x.tikrink[i][2]))), pm && saltiniai(pm)],
      [p.ne.length ? myg('Dar kartą', pradzia) : x.nuoroda ? h('a', { class: 'pag', href: x.nuoroda[0] }, x.nuoroda[1]) : h('a', { class: 'pag', href: '#/' }, 'Į šiandieną'), h('a', { class: 'sal', href: '#/rankoms' }, 'Kiti išbandymai')]);
  }
  pradzia();
  return { pavadinimas: x.v, pilnas: true, el, baik: valyk };
}

function sarasas() {
  return { pavadinimas: 'Rankoms', el: h('main', { class: 'lapas' },
    h('div', { class: 'virsus' }, h('h1', 'Rankoms'), h('a', { class: 'ikona', href: '#/sritys', 'aria-label': 'Atgal į sritis' }, pikt('uzdaryti'))),
    h('p', { style: 'max-width:60ch;margin-bottom:14px' }, 'Perskaitai, padedi telefoną, padarai. Tada trys klausimai, ar tikrai. Galva pamiršta greičiau nei rankos.'),
    h('div', { class: 'r-sar' }, RANKOMS.map((x) => { const p = pask(x.id);
      return h('a', { class: 'plakatas r-k', href: `#/rankoms/${x.id}`, style: { '--sritis': `var(--${x.sritis})` } }, svg(piesinys(x.pies)), h('div', h('h2', x.v), h('p', { class: 'maza' }, p ? `${dataM(p.kada)}: ${gerai(x, p)} iš ${x.tikrink.length}${p.ne.length ? '. Verta pakartoti.' : ''}` : `${x.t} ${x.min} min.`))); }))) };
}

const SAV = 7;
/** Vienas pasiūlymas „Šiandien“ ekrane, ne du: kartą per savaitę – sudurtinis atvejis, tarp jų kas dvi dienas – darbas rankoms. */
export function savaitesKortele(dabar = Date.now()) {
  const n = Object.keys(b.baigtos).length, praejo = (l) => (l.length ? dienuTarp(Math.max(...l), dabar) : Infinity);
  const atv = ATVEJAI.find((x) => !b.situacijos[x.id]);
  if (n >= 3 && atv && praejo(ATVEJAI.map((x) => b.situacijos[x.id]?.kada).filter(Boolean)) >= SAV) return h('section', { class: 'kort tarpas irodymas-k', style: { '--sritis': `var(--${atv.sritis})` } }, h('h3', { class: 'zyma' }, 'Savaitės atvejis · kelios bėdos iš karto'), h('h2', { class: 'maz' }, atv.v), h('p', { class: 'maza' }, atv.kabliukas), h('a', { class: 'sal', style: 'justify-self:start', href: `#/atvejis/${atv.id}` }, 'Kas pirma?'));
  const r = RANKOMS.find((x) => !pask(x.id)) ?? RANKOMS.find((x) => pask(x.id).ne.length > 0) ?? RANKOMS.find((x) => dienuTarp(pask(x.id).kada, dabar) >= 60); // ir rankos pamiršta
  if (n >= 1 && r && praejo(RANKOMS.map((x) => pask(x.id)?.kada).filter(Boolean)) >= 2) return h('section', { class: 'kort tarpas irodymas-k', style: { '--sritis': `var(--${r.sritis})` } }, h('h3', { class: 'zyma' }, `Rankoms · ${r.min} min. be telefono`), h('h2', { class: 'maz' }, r.v), h('p', { class: 'maza' }, r.t), h('a', { class: 'sal', style: 'justify-self:start', href: `#/rankoms/${r.id}` }, 'Išbandyti'));
  return null;
}
