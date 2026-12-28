// „Kas dabar?“ – krizių kortelės. Viskas veikia be ryšio, vienas žingsnis – vienas ekranas, didelės raidės.
import { h, svg, pikt, tekstas } from '../ui.js';
import { kortelesKrizei, kortelePagal } from '../../turinys/index.js';
import { piesinys } from '../piesiniai/index.js';
import { b } from '../busena.js';
import { saltiniai } from './pamoka.js';
import { manoSantrauka } from './mano.js';

const k112 = (t = 'Skambinti 112') => h('a', { class: 'k112', href: 'tel:112' }, pikt('telefonas', 30), t);

export function kasDabar() {
  const gr = (v, sar) => [h('h2', v), h('div', { class: 'sos-tinklas' }, sar.map((k) => h('a', { href: `#/dabar/${k.id}`, style: { '--sritis': `var(--${k.sritis})` } }, svg(piesinys(k.ik ?? k.z[0].pies)), h('span', k.v))))];
  return { pavadinimas: 'Kas dabar?', el: h('main', { class: 'lapas sos' },
    h('div', { class: 'virsus' }, h('h1', 'Kas nutiko?')),
    k112(), h('p', { class: 'maza blankus', style: 'margin-top:9px' }, '112 veikia be SIM kortelės ir su užrakintu telefonu. Kortelės apačioje veikia be interneto.'),
    ...gr('Žmogui blogai', kortelesKrizei.filter((k) => k.gr === 'zmogus')), ...gr('Pavojus aplink', kortelesKrizei.filter((k) => k.gr === 'aplink')), ...gr('Spaudžia ar gąsdina', kortelesKrizei.filter((k) => k.gr === 'spaudzia')),
    h('div', { class: 'dvi', style: 'margin-top:22px' }, manoSantrauka(), h('a', { class: 'kort mano-tuscia', href: '#/spauda' }, h('span', h('b', 'Atsispausdink viską'), h('br'), h('span', { class: 'maza blankus' }, 'Visos kortelės popieriuje, ant šaldytuvo. Kai telefonas išsikrovęs.')), pikt('pirmyn')))) };
}

export function krizesKortele(id) {
  const k = kortelePagal(id);
  if (!k) return null;
  let i = 0, visi = false; const valymai = [];
  const el = h('main', { class: 'krk', style: { '--sritis': `var(--${k.sritis})` } });
  let uzraktas = null;
  const laikyk = async () => { try { uzraktas = await navigator.wakeLock?.request('screen'); } catch { /* nebūtina */ } };
  laikyk();
  const matom = () => { if (!document.hidden) laikyk(); };
  document.addEventListener('visibilitychange', matom);
  const isvalyk = () => valymai.splice(0).forEach((f) => f());
  // Krizės metu niekas neslenka žemyn ieškoti teksto: jei netelpa, traukiasi piešinys.
  const talpink = () => {
    const p = el.querySelector('.krk-t>.pies'); if (!p) return;
    p.style.maxHeight = ''; p.hidden = false; p.style.display = '';
    const per = document.documentElement.scrollHeight - innerHeight; if (per <= 0) return;
    const liks = p.getBoundingClientRect().height - per;
    if (liks >= 80) p.style.maxHeight = `${Math.floor(liks)}px`; else p.style.display = 'none';
  };
  addEventListener('resize', talpink); document.fonts?.ready.then(talpink);
  const pies = () => {
    isvalyk();
    const z = k.z[i], pask = i === k.z.length - 1;
    const virsus = h('header', { class: 'krk-v' }, h('a', { class: 'ikona', href: '#/dabar', 'aria-label': 'Atgal į sąrašą' }, pikt('atgal')), h('h1', k.v),
      h('button', { type: 'button', class: 'sal', style: 'min-height:46px;font-size:1em', onclick: () => { visi = !visi; pies(); } }, visi ? 'Po vieną' : 'Visi žingsniai'));
    const sk = k.skambink && k112(k.skambink === true ? undefined : k.skambink);
    if (visi) {
      el.replaceChildren(virsus, h('div', { class: 'krk-t', style: 'justify-content:start' }, h('ol', { class: 'visi' }, k.z.map((x, j) => h('li', h('span', `${j + 1}`), h('div', tekstas(x.d), x.t && h('p', tekstas(x.t)))))), k.ne && nedaryk(k), k.z.some((x) => x.ritmas) && ritmas(valymai), h('div', { style: 'font-size:.95em' }, saltiniai(k))), h('div', { class: 'krk-a' }, sk));
      scrollTo(0, 0); return;
    }
    const did = h('p', { class: 'did', tabindex: '-1' }, tekstas(z.d));
    el.replaceChildren(virsus,
      h('div', { class: 'krk-t' }, z.pies && svg(piesinys(z.pies)), h('p', { class: 'zyma' }, `${i + 1} iš ${k.z.length}`), did, z.ritmas && ritmas(valymai), z.t && h('p', { class: 'pap' }, tekstas(z.t)), pask && k.ne && nedaryk(k), z.skelbk && skelbk(z.skelbk)),
      h('div', { class: 'krk-a' }, sk, h('div', { class: i > 0 ? 'du' : '' },
        i > 0 && h('button', { type: 'button', class: 'sal', 'aria-label': 'Ankstesnis žingsnis', onclick: () => { i--; pies(); } }, pikt('atgal', 30)),
        pask ? (k.ciklas !== undefined ? h('button', { type: 'button', class: 'pag pilnas', onclick: () => { i = k.ciklas; pies(); } }, 'Kartoti') : h('a', { class: 'pag pilnas', href: b.testas ? '#/dabar' : '#/pradzia' }, 'Baigta')) : h('button', { type: 'button', class: 'pag pilnas', onclick: () => { i++; pies(); } }, 'Toliau'))));
    scrollTo(0, 0); did.focus({ preventScroll: true });
    talpink();
  };
  pies();
  return { el, pavadinimas: k.v, pilnas: true, baik: () => { isvalyk(); removeEventListener('resize', talpink); document.removeEventListener('visibilitychange', matom); uzraktas?.release?.().catch?.(() => {}); } };
}

const nedaryk = (k) => h('div', { class: 'ats', style: 'background:var(--popierius);color:var(--tusas)' }, h('b', { class: 'v1' }, 'Tik nedaryk šito'), h('ul', { style: 'padding-left:1.1em' }, k.ne.map((x) => h('li', tekstas(x)))));

/** Tekstas, kurį galima perskaityti garsiai policijai, bankui ar 112. */
const skelbk = (t) => h('blockquote', { style: '--kortele:#fff;background:var(--popierius)' }, h('p', t));

/** Gaivinimo ritmas: 110 k./min. garsas ir pulsuojantis taškas. */
function ritmas(valymai) {
  let ac = null, t = null, kitas = 0;
  const TARP = 60 / 110, taskas = h('i'), v = h('b', 'Įjungti ritmą');
  const stok = () => { clearInterval(t); t = null; ac?.close(); ac = null; taskas.className = ''; v.textContent = 'Įjungti ritmą'; };
  const btn = h('button', { type: 'button', class: 'ritmas', onclick: () => {
    if (t) return stok();
    const AC = globalThis.AudioContext ?? globalThis.webkitAudioContext;
    try { ac = AC && new AC(); } catch { ac = null; }
    kitas = ac ? ac.currentTime + 0.06 : 0;
    const pil = () => { while (ac && kitas < ac.currentTime + 0.25) { const o = ac.createOscillator(), g = ac.createGain(); o.frequency.value = 880; g.gain.setValueAtTime(0.5, kitas); g.gain.exponentialRampToValueAtTime(0.001, kitas + 0.07); o.connect(g).connect(ac.destination); o.start(kitas); o.stop(kitas + 0.08); kitas += TARP; } };
    pil(); t = setInterval(pil, 80); taskas.className = 'sv-spaud'; v.textContent = 'Spausk į taktą. Stabdyti';
  } }, taskas, h('span', v, '110 kartų per minutę'));
  valymai.push(() => t && stok());
  return btn;
}
