// „Kas dabar?“ – krizių kortelės. Viskas veikia be ryšio, vienas žingsnis – vienas ekranas, didelės raidės.
import { h, svg, pikt, tekstas, beDvigubo } from '../ui.js';
import { kortelesKrizei, kortelePagal } from '../../turinys/krizes.js';
import { piesinys } from '../piesiniai/index.js';
import { b, issaugok } from '../busena.js';
import { saltiniai } from './saltiniai.js';
import { taktas } from '../garsas.js';
import { sakyk, tylek, lietuviskas, kaiBalsai } from '../balsas.js';
import { kopijuok } from '../kopijuok.js';
import { manoSantrauka } from './mano.js';
import { seimosNuoroda } from './seima.js';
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
    h('div', { class: 'dvi', style: 'margin-top:22px' }, manoSantrauka(), seimosNuoroda(), h('a', { class: 'kort mano-tuscia', href: '#/spauda' }, h('span', h('b', 'Atsispausdink viską'), h('br'), h('span', { class: 'maza blankus' }, 'Visos kortelės popieriuje, ant šaldytuvo. Kai telefonas išsikrovęs.')), pikt('pirmyn')))])) };
}

// Telefonas perkrovė puslapį vidury krizės: grįžtam į tą patį žingsnį. Tik iškart po perkrovimo ir tik nejautrioms kortelėms.
const VIETA = 'atrama.krize'; let kaTikIkrauta = true;
const vieta = { imk(id) { try { const x = JSON.parse(sessionStorage[VIETA]); return x.id === id && Date.now() - x.kada < 18e5 ? x : null; } catch { return null; } }, dek(x) { try { sessionStorage[VIETA] = JSON.stringify(x); } catch { /* nebūtina */ } }, trink() { try { sessionStorage.removeItem(VIETA); } catch { /* nebūtina */ } } };

/** „vaikas“ arba iškart šaka: „vaikas.ikimetu“. */
export function krizesKortele(adr) {
  const [id, sk0] = String(adr).split('.'), k = kortelePagal(id);
  if (!k) return null;
  // Kortelė su šakomis (oro pavojus): kelias – ką žmogus jau pasirinko.
  const kelias = [k.sakos?.v.find((x) => x.id === sk0)].filter(Boolean), nuo = /^\d$/.test(sk0 ?? '') ? Number(sk0) : 0; // „nekvepuoja.2“ – iškart prie paspaudimų
  const saka = () => kelias.at(-1) ?? k, nes = () => kelias.findLast((x) => x.ne)?.ne ?? k.ne;
  const adresas = location.hash, jautri = k.slapta || k.rimta, buvo = kaTikIkrauta && !jautri ? vieta.imk(id) : null; kaTikIkrauta = false;
  if (buvo?.kelias?.length) { kelias.length = 0; for (const x of buvo.kelias) { const s = (kelias.at(-1) ?? k).sakos?.v.find((y) => y.id === x || y.v === x); if (!s) break; kelias.push(s); } }
  let i = saka().z?.[buvo?.i ?? -1] ? buvo.i : k.z[nuo] ? nuo : 0, visi = false, rit = null; const valymai = [], pabaigai = [];
  // Ritmas vienas visai kortelei: perėjus į kitą žingsnį neišsijungia.
  const ritmo = (z) => { const r = [z, ...(saka().z ?? k.z)].find((x) => x?.ritmas); if (!r) return null; rit ??= ritmas(pabaigai, r.ritmas); return z?.ritmas || rit.classList.contains('eina') ? rit : null; };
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
  // Slaptos kortelės adresas toks pat kaip sąrašo, tad „atgal“ telefone pats nieko neperpieštų.
  const atgalN = () => { if (location.hash === '#/dabar') persok('#/dabar'); };
  if (k.slapta) addEventListener('popstate', atgalN);
  beDvigubo(el);
  const isvalyk = () => valymai.splice(0).forEach((f) => f());
  // Krizės metu niekas neslenka žemyn ieškoti teksto: jei netelpa, traukiasi piešinys, o paskui ir „Didelės“ raidės – bet ne mažiau nei įprastos.
  const talpink = () => {
    el.style.removeProperty('--d'); el.style.fontSize = ''; el.classList.remove('ankstai');
    if (visi) return;
    const p = el.querySelector('.krk-t>.pies'), per = () => document.documentElement.scrollHeight - innerHeight;
    if (p) {
      p.style.maxHeight = ''; p.hidden = false; p.style.display = '';
      if (per() <= 0) return;
      const liks = p.getBoundingClientRect().height - per();
      if (liks >= 60) p.style.maxHeight = `${Math.floor(liks)}px`; else p.style.display = 'none';
    }
    el.classList.toggle('ankstai', per() > 0);
    const d = Number(getComputedStyle(document.documentElement).getPropertyValue('--d')) || 1, sf = parseFloat(getComputedStyle(el).fontSize);
    for (let m = d; m > 1 && per() > 0;) { m = Math.max(1, m - 0.06); el.style.setProperty('--d', String(m)); el.style.fontSize = `${sf * m / d}px`; }
  };
  addEventListener('resize', talpink); document.fonts?.ready.then(talpink);
  // Skaitom garsiai tik ten, kur rankos užimtos ir niekam nepakenks: ne slaptose ir ne jautriose kortelėse.
  const kalba = Boolean(k.skambink) && !k.slapta && !k.rimta, garsiai = () => kalba && b.nustatymai.balsas !== 'ne';
  const skaityk = () => { const z = saka().z?.[i]; if (z && !visi && garsiai()) sakyk(`${z.d} ${z.t ?? ''}`); };
  const balsoMyg = () => {
    const dez = h('span', { class: 'balsas-k' });
    const dek = () => dez.replaceChildren(lietuviskas()
      ? h('button', { type: 'button', class: 'balsas-m', 'aria-pressed': String(garsiai()), onclick: () => { b.nustatymai.balsas = garsiai() ? 'ne' : 'taip'; issaugok(); tylek(); dek(); skaityk(); } }, garsiai() ? 'Skaitau garsiai' : 'Skaityti garsiai')
      : '');
    let buvo = Boolean(lietuviskas()); // balsai kartais atsiunčiami jau atidarius kortelę
    dek(); valymai.push(kaiBalsai(() => { dek(); if (!buvo && lietuviskas()) { buvo = true; skaityk(); } }), tylek);
    return dez;
  };
  const pies = () => {
    isvalyk();
    if (!jautri) vieta.dek({ id, kelias: kelias.map((x) => x.id ?? x.v), i, kada: Date.now() });
    const s = saka(), Z = s.z, z = Z?.[i], pask = i === (Z?.length ?? 0) - 1;
    const linija = k.linija && h('a', { class: 'sal linija', href: `tel:${k.linija.nr}` }, pikt('telefonas', 24), k.linija.v);
    const atgal = () => { if (i > 0) i--; else kelias.pop(); pies(); };
    const virsus = h('header', { class: 'krk-v' }, k.slapta && h('button', { type: 'button', class: 'uzdaryk', onclick: () => persok('#/sritys') }, 'Greitai uždaryti'), h('a', { class: 'ikona', href: '#/dabar', 'aria-label': 'Atgal į sąrašą', ...i_sarasa }, pikt('atgal')), h('h1', k.v),
      h('button', { type: 'button', class: 'sal', style: 'min-height:46px;font-size:1em', onclick: () => { visi = !visi; pies(); } }, visi ? 'Po vieną' : 'Visi žingsniai'));
    const sk = apie112(k, z);
    if (visi) {
      const V = k.rimta && s.z ? s : k, laukt = V.z.find((x) => x.palauk);
      const sar = (Z) => h('ol', { class: 'visi' }, Z.map((x, j) => h('li', h('span', `${j + 1}`), h('div', tekstas(x.d), x.t && h('p', tekstas(x.t)), nepatikrinta(x), x.palauk && h('p', { class: 'palauk-e' }, x.palauk), numeriai(x.tel), kitaKortele(x)))));
      el.replaceChildren(virsus, h('div', { class: 'krk-t', style: 'justify-content:start' }, V.atskirai ? V.atskirai.map((x) => [h('h2', x.v), sar(x.z)]) : sar(V.z), nedaryk(V.ne ? V : k), ritmo(k.z.find((x) => x.ritmas)), !k.slapta && nusiusk(k), h('div', { style: 'font-size:.95em' }, saltiniai(k))), h('div', { class: 'krk-a' }, apie112(k, laukt), linija));
      scrollTo(0, 0); return;
    }
    if (s.sakos) { el.replaceChildren(virsus, ...pasirink(s.sakos, { linija, sk: k.rimta && sk, atgal: kelias.length > 0 && atgal, eik: (x) => { kelias.push(x); i = 0; pies(); } })); scrollTo(0, 0); el.querySelector('.did').focus({ preventScroll: true }); return; }
    const did = h('p', { class: 'did', tabindex: '-1' }, tekstas(z.d));
    el.replaceChildren(virsus,
      h('div', { class: 'krk-t' }, z.pies && svg(piesinys(z.pies)), h('p', { class: 'zyma' }, `${kelias.length ? `${kelias.map((x) => x.v).join(' · ')} · ` : ''}${i + 1} iš ${Z.length}`, kalba && balsoMyg()), did, ritmo(z), z.t && h('p', { class: 'pap' }, tekstas(z.t)), numeriai(z.tel), kitaKortele(z), pask && nes() && nedaryk({ ne: nes() }), z.skelbk && skelbk(z.skelbk), nepatikrinta(z), isKur(k, () => { visi = true; pies(); })),
      h('div', { class: 'krk-a' }, sk, pask && kelias.length > 1 && linija, h('div', { class: 'du' }, // „Toliau“ visada toje pačioje vietoje ir to paties dydžio: nykščiui ieškoti nereikia.
        i > 0 || kelias.length > 0 ? h('button', { type: 'button', class: 'sal', 'aria-label': i > 0 ? 'Ankstesnis žingsnis' : 'Atgal, pasirinkti kitaip', onclick: atgal }, pikt('atgal', 30)) : h('a', { class: 'sal', href: '#/dabar', 'aria-label': 'Į kortelių sąrašą', ...i_sarasa }, pikt('atgal', 30)),
        pask ? (k.ciklas !== undefined ? h('button', { type: 'button', class: 'pag pilnas', onclick: () => { i = k.ciklas; pies(); } }, 'Kartoti') : h('a', { class: 'pag pilnas', href: b.testas || k.rimta ? '#/dabar' : '#/pradzia', ...(k.slapta ? i_sarasa : { onclick: pamirskPaieska }) }, k.rimta ? 'Uždaryti' : 'Baigta')) : h('button', { type: 'button', class: 'pag pilnas', onclick: () => { i++; pies(); } }, 'Toliau'))));
    scrollTo(0, 0); did.focus({ preventScroll: true });
    talpink(); skaityk();
  };
  pies();
  return { el, pavadinimas: k.slapta ? 'Kas dabar?' : k.v, pilnas: true, baik: () => { if (location.hash !== adresas) vieta.trink(); isvalyk(); pabaigai.forEach((f) => f()); removeEventListener('resize', talpink); removeEventListener('popstate', atgalN); document.removeEventListener('visibilitychange', matom); uzraktas?.release?.().catch?.(() => {}); } };
}

/** Klausimas su dideliais mygtukais: spalva arba vieta. Spalva niekada nėra vienintelis ženklas – šalia visada žodis. */
function pasirink(s, { linija, sk, atgal, eik }) {
  return [h('div', { class: 'krk-t rinkis' }, h('p', { class: 'did', tabindex: '-1' }, s.k), s.t && h('p', { class: 'pap' }, s.t),
    h('div', { class: 'sakos' }, s.v.filter((x) => !x.nerodyk).map((x) => h('button', { type: 'button', class: `saka ${x.pies ? '' : `sp-${x.id}`}`, onclick: () => (x.i ? location.assign(`#/dabar/${x.i}`) : eik(x)) }, x.pies && svg(piesinys(x.pies)), h('span', h('b', x.v), x.t && h('small', x.t))))),
    s.be && h('button', { type: 'button', class: 'sal', onclick: () => eik(s.v.find((x) => x.id === s.be.i)) }, s.be.v), numeriai(s.tel)),
  h('div', { class: 'krk-a' }, sk, h('div', { class: atgal ? 'du' : '' }, atgal && h('button', { type: 'button', class: 'sal', 'aria-label': 'Atgal, pasirinkti kitaip', onclick: atgal }, pikt('atgal', 30)), linija))];
}

const nedaryk = (k) => h('div', { class: 'ats', style: 'background:var(--popierius);color:var(--tusas)' }, h('b', { class: 'v1' }, 'Atsargiai'), h('ul', { style: 'padding-left:1.1em' }, k.ne.map((x) => h('li', tekstas(x)))));

/** Nuoroda draugui: atsidaro iškart ties šia kortele. */
function nusiusk(k) {
  if (globalThis.VIENAS) return null; // nuoroda į failą tavo telefone draugui nieko nepasakytų
  const busena = h('span', { class: 'maza', role: 'status' }), url = `${location.origin}${location.pathname}#/dabar/${k.id}`;
  return h('div', { class: 'eilute' }, h('button', { type: 'button', class: 'sal', style: 'min-height:52px', onclick: async () => {
    if (navigator.share) { try { await navigator.share({ title: k.v, url }); } catch { /* žmogus persigalvojo */ } return; }
    busena.textContent = await kopijuok(url) ? 'Nuoroda nukopijuota.' : url;
  } }, 'Nusiųsti kortelę'), busena);
}

/** Tekstas, kurį galima perskaityti garsiai policijai, bankui ar 112. */
const skelbk = (t) => h('blockquote', { style: '--kortele:#fff;background:var(--popierius)' }, h('p', t));

/** Kas ir kada tikrinta – prie kiekvieno žingsnio, ne tik sąrašo gale. Paspaudus – visi šaltiniai. */
const isKur = (k, rodyk) => {
  const ne = k.saltiniai.filter((x) => !x.patikrinta).length, vardas = (x) => x.v.split(/[,(]/)[0].trim(), pirmas = k.saltiniai.find((x) => x.patikrinta) ?? k.saltiniai[0];
  return h('button', { type: 'button', class: 'is-kur', onclick: rodyk }, ne === k.saltiniai.length ? `Nepatikrinta. Turėtų būti: ${vardas(pirmas)}` : `Pagal: ${vardas(pirmas)} · ${pirmas.data}${ne ? ' · ne viskas patikrinta' : ''}`);
};
const nepatikrinta = (z) => z.nepatikrinta && h('p', { class: 'nepatikr' }, h('b', 'Nepatikrinta. '), z.nepatikrinta === true ? 'Šito žingsnio šaltinio atverti nepavyko.' : z.nepatikrinta);

/** Gaivinimo ritmas: 110 k./min. garsas, vibracija ir didelis skaičius. `serija` 30 – po trisdešimties stoja įpūtimams. */
function ritmas(valymai, serija) {
  let tylu = null; const kas = serija === 30 ? 30 : 0;
  const sk = h('i', { 'aria-hidden': 'true' }), v = h('b', 'Įjungti ritmą'), ap = h('small', kas ? '30 paspaudimų, tada 2 įpūtimai' : '110 kartų per minutę');
  const stok = () => { tylu?.(); tylu = null; sk.textContent = ''; btn.classList.remove('eina', 'pusk'); v.textContent = 'Įjungti ritmą'; };
  const btn = h('button', { type: 'button', class: 'ritmas', onclick: () => {
    if (tylu) return stok();
    v.textContent = 'Spausk į taktą'; ap.textContent = 'Paliesk, kad sustotų'; btn.classList.add('eina');
    let viso = 0;
    tylu = taktas((n) => {
      btn.classList.toggle('pusk', n === 0);
      sk.textContent = n === 0 ? '2' : String(kas ? n : (viso++ % 30) + 1);
      v.textContent = n === 0 ? 'Įpūsk 2 kartus' : 'Spausk į taktą';
      if (n && !matchMedia('(prefers-reduced-motion:reduce)').matches) sk.animate([{ scale: 0.82 }, { scale: 1 }], 220);
    }, kas);
  } }, sk, h('span', v, ap));
  valymai.push(stok);
  return btn;
}
