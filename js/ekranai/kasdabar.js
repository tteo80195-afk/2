// „Kas dabar?“ – krizių kortelės. Viskas veikia be ryšio, vienas žingsnis – vienas ekranas, didelės raidės.
import { h, svg, pikt, tekstas } from '../ui.js';
import { kortelesKrizei, kortelePagal } from '../../turinys/krizes.js';
import { piesinys } from '../piesiniai/index.js';
import { b } from '../busena.js';
import { saltiniai } from './saltiniai.js';
import { taktas } from '../garsas.js';
import { kopijuok } from '../kopijuok.js';
import { manoSantrauka } from './mano.js';
import { paieskosLaukas, pamirskPaieska } from './paieska.js';

const k112 = (t = 'Skambinti 112') => h('a', { class: 'k112', href: 'tel:112' }, pikt('telefonas', 30), t);

/** Žingsnyje, kuriame skambinti dar pavojinga (dujos, sprogmuo), vietoj mygtuko – tik užrašas. */
const apie112 = (k, z) => k.skambink && (z?.palauk ? h('p', { class: 'k112 palauk' }, z.palauk) : k112(k.skambink === true ? undefined : k.skambink));
const numeriai = (tel) => tel && h('div', { class: 'numeriai' }, tel.map((x) => h('a', { href: `tel:${x.nr}` }, h('span', x.v), h('b', x.r))));
const kitaKortele = (z) => z?.i && h('a', { class: 'sal i-kita', href: `#/dabar/${z.i[0]}` }, z.i[1], pikt('pirmyn', 24));

export function kasDabar() {
  const gr = (v, sar) => [h('h2', v), h('div', { class: 'sos-tinklas' }, sar.map((k) => h('a', { href: `#/dabar/${k.id}`, style: { '--sritis': `var(--${k.sritis})` } }, svg(piesinys(k.ik ?? k.z[0].pies)), h('span', k.v))))];
  return { pavadinimas: 'Kas dabar?', el: h('main', { class: 'lapas sos' },
    h('div', { class: 'virsus' }, h('h1', 'Kas nutiko?')),
    k112(), h('p', { class: 'maza blankus', style: 'margin-top:9px' }, '112 veikia be SIM kortelės ir su užrakintu telefonu. Kortelės apačioje veikia be interneto.'),
    ...paieskosLaukas('dabar', 'Vienu žodžiu: dega, dūsta, kraujas…', [...gr('Žmogui blogai', kortelesKrizei.filter((k) => k.gr === 'zmogus')), ...gr('Pavojus aplink', kortelesKrizei.filter((k) => k.gr === 'aplink')), ...gr('Spaudžia ar gąsdina', kortelesKrizei.filter((k) => k.gr === 'spaudzia')),
    h('div', { class: 'dvi', style: 'margin-top:22px' }, manoSantrauka(), h('a', { class: 'kort mano-tuscia', href: '#/spauda' }, h('span', h('b', 'Atsispausdink viską'), h('br'), h('span', { class: 'maza blankus' }, 'Visos kortelės popieriuje, ant šaldytuvo. Kai telefonas išsikrovęs.')), pikt('pirmyn')))])) };
}

export function krizesKortele(id) {
  const k = kortelePagal(id);
  if (!k) return null;
  // Kortelė su šakomis (oro pavojus): kelias – ką žmogus jau pasirinko.
  const kelias = [];
  const saka = () => kelias.at(-1) ?? k, nes = () => kelias.findLast((x) => x.ne)?.ne ?? k.ne;
  let i = 0, visi = false; const valymai = [];
  // Slapta kortelė: adreso juostoje ir naršyklės istorijoje lieka tik „Kas dabar?“, tad „atgal“ jos nebeatidaro.
  if (k.slapta) history.replaceState(null, '', '#/dabar');
  const persok = (kur) => { pamirskPaieska(); if (location.hash === kur) dispatchEvent(new HashChangeEvent('hashchange')); else location.replace(kur); };
  const i_sarasa = k.slapta ? { onclick: (e) => { e.preventDefault(); persok('#/dabar'); } } : {};
  const el = h('main', { class: 'krk', style: { '--sritis': `var(--${k.sritis})` } });
  let uzraktas = null;
  const laikyk = async () => { try { uzraktas = await navigator.wakeLock?.request('screen'); } catch { /* nebūtina */ } };
  laikyk();
  const matom = () => { if (!document.hidden) laikyk(); };
  document.addEventListener('visibilitychange', matom);
  const isvalyk = () => valymai.splice(0).forEach((f) => f());
  // Krizės metu niekas neslenka žemyn ieškoti teksto: jei netelpa, traukiasi piešinys, o paskui ir „Didelės“ raidės – bet ne mažiau nei įprastos.
  const talpink = () => {
    el.style.removeProperty('--d'); el.style.fontSize = '';
    if (visi) return;
    const p = el.querySelector('.krk-t>.pies'), per = () => document.documentElement.scrollHeight - innerHeight;
    if (p) {
      p.style.maxHeight = ''; p.hidden = false; p.style.display = '';
      if (per() <= 0) return;
      const liks = p.getBoundingClientRect().height - per();
      if (liks >= 80) p.style.maxHeight = `${Math.floor(liks)}px`; else p.style.display = 'none';
    }
    const d = Number(getComputedStyle(document.documentElement).getPropertyValue('--d')) || 1, sf = parseFloat(getComputedStyle(el).fontSize);
    for (let m = d; m > 1 && per() > 0;) { m = Math.max(1, m - 0.06); el.style.setProperty('--d', String(m)); el.style.fontSize = `${sf * m / d}px`; }
  };
  addEventListener('resize', talpink); document.fonts?.ready.then(talpink);
  const pies = () => {
    isvalyk();
    const s = saka(), Z = s.z, z = Z?.[i], pask = i === (Z?.length ?? 0) - 1;
    const linija = k.linija && h('a', { class: 'sal linija', href: `tel:${k.linija.nr}` }, pikt('telefonas', 24), k.linija.v);
    const atgal = () => { if (i > 0) i--; else kelias.pop(); pies(); };
    const virsus = h('header', { class: 'krk-v' }, k.slapta && h('button', { type: 'button', class: 'uzdaryk', onclick: () => persok('#/sritys') }, 'Greitai uždaryti'), h('a', { class: 'ikona', href: '#/dabar', 'aria-label': 'Atgal į sąrašą', ...i_sarasa }, pikt('atgal')), h('h1', k.v),
      h('button', { type: 'button', class: 'sal', style: 'min-height:46px;font-size:1em', onclick: () => { visi = !visi; pies(); } }, visi ? 'Po vieną' : 'Visi žingsniai'));
    const sk = apie112(k, z);
    if (visi) {
      const V = k.rimta && s.z ? s : k, laukt = V.z.find((x) => x.palauk);
      el.replaceChildren(virsus, h('div', { class: 'krk-t', style: 'justify-content:start' }, h('ol', { class: 'visi' }, V.z.map((x, j) => h('li', h('span', `${j + 1}`), h('div', tekstas(x.d), x.t && h('p', tekstas(x.t)), x.palauk && h('p', { class: 'palauk-e' }, x.palauk), numeriai(x.tel), kitaKortele(x))))), nedaryk(V.ne ? V : k), k.z.some((x) => x.ritmas) && ritmas(valymai), !k.slapta && nusiusk(k), h('div', { style: 'font-size:.95em' }, saltiniai(k))), h('div', { class: 'krk-a' }, apie112(k, laukt), linija));
      scrollTo(0, 0); return;
    }
    if (s.sakos) { el.replaceChildren(virsus, ...pasirink(s.sakos, { linija, sk: k.rimta && sk, atgal: kelias.length > 0 && atgal, eik: (x) => { kelias.push(x); i = 0; pies(); } })); scrollTo(0, 0); el.querySelector('.did').focus({ preventScroll: true }); return; }
    const did = h('p', { class: 'did', tabindex: '-1' }, tekstas(z.d));
    el.replaceChildren(virsus,
      h('div', { class: 'krk-t' }, z.pies && svg(piesinys(z.pies)), h('p', { class: 'zyma' }, `${kelias.length ? `${kelias.map((x) => x.v).join(' · ')} · ` : ''}${i + 1} iš ${Z.length}`), did, z.ritmas && ritmas(valymai), z.t && h('p', { class: 'pap' }, tekstas(z.t)), numeriai(z.tel), kitaKortele(z), pask && nes() && nedaryk({ ne: nes() }), z.skelbk && skelbk(z.skelbk)),
      h('div', { class: 'krk-a' }, sk, pask && kelias.length > 1 && linija, h('div', { class: i > 0 || kelias.length ? 'du' : '' },
        (i > 0 || kelias.length > 0) && h('button', { type: 'button', class: 'sal', 'aria-label': i > 0 ? 'Ankstesnis žingsnis' : 'Atgal, pasirinkti kitaip', onclick: atgal }, pikt('atgal', 30)),
        pask ? (k.ciklas !== undefined ? h('button', { type: 'button', class: 'pag pilnas', onclick: () => { i = k.ciklas; pies(); } }, 'Kartoti') : h('a', { class: 'pag pilnas', href: b.testas || k.rimta ? '#/dabar' : '#/pradzia', ...(k.slapta ? i_sarasa : { onclick: pamirskPaieska }) }, k.rimta ? 'Uždaryti' : 'Baigta')) : h('button', { type: 'button', class: 'pag pilnas', onclick: () => { i++; pies(); } }, 'Toliau'))));
    scrollTo(0, 0); did.focus({ preventScroll: true });
    talpink();
  };
  pies();
  return { el, pavadinimas: k.slapta ? 'Kas dabar?' : k.v, pilnas: true, baik: () => { isvalyk(); removeEventListener('resize', talpink); document.removeEventListener('visibilitychange', matom); uzraktas?.release?.().catch?.(() => {}); } };
}

/** Klausimas su dideliais mygtukais: spalva arba vieta. Spalva niekada nėra vienintelis ženklas – šalia visada žodis. */
function pasirink(s, { linija, sk, atgal, eik }) {
  return [h('div', { class: 'krk-t rinkis' }, h('p', { class: 'did', tabindex: '-1' }, s.k), s.t && h('p', { class: 'pap' }, s.t),
    h('div', { class: 'sakos' }, s.v.map((x) => h('button', { type: 'button', class: `saka ${x.pies ? '' : `sp-${x.id}`}`, onclick: () => eik(x) }, x.pies && svg(piesinys(x.pies)), h('span', h('b', x.v), x.t && h('small', x.t))))),
    s.be && h('button', { type: 'button', class: 'sal', onclick: () => eik(s.v.find((x) => x.id === s.be.i)) }, s.be.v), numeriai(s.tel)),
  h('div', { class: 'krk-a' }, sk, h('div', { class: atgal ? 'du' : '' }, atgal && h('button', { type: 'button', class: 'sal', 'aria-label': 'Atgal, pasirinkti kitaip', onclick: atgal }, pikt('atgal', 30)), linija))];
}

const nedaryk = (k) => h('div', { class: 'ats', style: 'background:var(--popierius);color:var(--tusas)' }, h('b', { class: 'v1' }, 'Atsargiai'), h('ul', { style: 'padding-left:1.1em' }, k.ne.map((x) => h('li', tekstas(x)))));

/** Nuoroda draugui: atsidaro iškart ties šia kortele. */
function nusiusk(k) {
  const busena = h('span', { class: 'maza', role: 'status' }), url = `${location.origin}${location.pathname}#/dabar/${k.id}`;
  return h('div', { class: 'eilute' }, h('button', { type: 'button', class: 'sal', style: 'min-height:52px', onclick: async () => {
    if (navigator.share) { try { await navigator.share({ title: k.v, url }); } catch { /* žmogus persigalvojo */ } return; }
    busena.textContent = await kopijuok(url) ? 'Nuoroda nukopijuota.' : url;
  } }, 'Nusiųsti kortelę'), busena);
}

/** Tekstas, kurį galima perskaityti garsiai policijai, bankui ar 112. */
const skelbk = (t) => h('blockquote', { style: '--kortele:#fff;background:var(--popierius)' }, h('p', t));

/** Gaivinimo ritmas: 110 k./min. garsas ir pulsuojantis taškas. */
function ritmas(valymai) {
  let tylu = null;
  const taskas = h('i'), v = h('b', 'Įjungti ritmą');
  const stok = () => { tylu?.(); tylu = null; taskas.className = ''; v.textContent = 'Įjungti ritmą'; };
  const btn = h('button', { type: 'button', class: 'ritmas', onclick: () => {
    if (tylu) return stok();
    tylu = taktas(); taskas.className = 'sv-spaud'; v.textContent = 'Spausk į taktą. Stabdyti';
  } }, taskas, h('span', v, '110 kartų per minutę'));
  valymai.push(stok);
  return btn;
}
