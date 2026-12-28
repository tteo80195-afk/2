import { h, pikt } from './ui.js';
import { b, klausykKitu } from './busena.js';
import { dienosPradzia } from './kartojimas.js';
import { taikykTema, zinute } from './tema.js';

const saknis = document.getElementById('app');
const NAV = [['#/', 'siandien', 'Šiandien'], ['#/sritys', 'sritys', 'Sritys'], ['#/pazanga', 'pazanga', 'Pažanga'], ['#/dabar', 'dabar', 'Kas dabar?']];
// Pirmam vaizdui užtenka mažo gabalo; likę ekranai ir visas turinys atkeliauja iškart po jo.
const pradzia = () => import('./ekranai/pradzia.js'), dabar = () => import('./ekranai/kasdabar.js'), visi = () => import('./ekranai/visi.js');
const KELIAI = { '': [visi, (m) => m.siandien()], sritys: [visi, (m) => m.sritys()], sritis: [visi, (m, id) => m.sritis(id)], kelias: [visi, (m, id) => m.kelias(id)], dabar: [dabar, (m, id) => (id ? m.krizesKortele(id) : m.kasDabar())], pazanga: [visi, (m) => m.pazanga()], nustatymai: [visi, (m) => m.nustatymai(piesk)], pradzia: [pradzia, (m) => m.pradzia()], pamoka: [visi, (m, id) => m.pamoka(id)], situacija: [visi, (m, id) => m.situacija(id)], kartojimas: [visi, (m) => m.kartojimas()], rastai: [visi, (m, id) => (id ? m.rastas(id) : m.rastaiSarasas())], ritmas: [visi, (m) => m.ritmas()], pratybos: [visi, (m) => m.pratybos()], mano: [visi, (m) => m.mano()], spauda: [visi, (m, id) => (id === 'seima' ? m.seimosLapas() : m.spauda())], seima: [visi, (m) => m.seima()], paaiskink: [visi, (m, id) => m.paaiskink(id)], irodymas: [visi, (m) => m.irodymas()], atvejis: [visi, (m, id) => m.situacija(id)], rankoms: [visi, (m, id) => m.rankoms(id)], riba: [visi, (m) => m.riba()] };
const ikelta = new Map();
const krauk = (gauk) => gauk().then((m) => { ikelta.set(gauk, m); return m; });
let ekranas = null, bandymas = 0, keista = false, diena = 0;

function piesk() {
  const [vardas = '', id] = location.hash.replace(/^#\/?/, '').split('/').map((x) => { try { return decodeURIComponent(x); } catch { return x; } });
  // Be pradinio testo pasiekiamos tik krizių kortelės, nustatymai ir tiesiogiai atidaryta pamoka ar situacija.
  if (!b.testas && ['', 'sritys', 'sritis', 'kelias', 'pazanga', 'kartojimas', 'irodymas', 'paaiskink'].includes(vardas)) { location.replace('#/pradzia'); return; }
  const [gauk, kurk] = Object.hasOwn(KELIAI, vardas) ? KELIAI[vardas] : [], n = ++bandymas;
  if (gauk && !ikelta.has(gauk)) { krauk(gauk).then(() => { if (n === bandymas) piesk(); }, () => { if (n === bandymas) nepavyko(); }); return; }
  const naujas = gauk && kurk(ikelta.get(gauk), id);
  // Sena ar klaidinga krizės nuoroda: aiškintis nėra kada, iškart rodom kortelių sąrašą.
  if (!naujas && vardas === 'dabar' && id) { location.replace('#/dabar'); return; }
  diena = dienosPradzia(Date.now());
  ekranas?.baik?.();
  ekranas = naujas || { pavadinimas: 'Nerasta', el: h('main', { class: 'lapas' }, h('section', { class: 'kort nerasta' }, pikt('ieskok', 96), h('h1', 'Tokio puslapio nėra'), h('p', 'Nuoroda sena arba su klaida. Tavo pažanga niekur nedingo.'),
    h('div', { class: 'eilute' }, h('a', { class: 'pag', href: '#/' }, 'Į šiandieną'), h('a', { class: 'sal', href: '#/dabar' }, 'Kas dabar?')))) };
  rodyk(vardas);
}

function rodyk(vardas) {
  document.title = `${ekranas.pavadinimas} · Atrama`;
  const akt = `#/${['sritis', 'rastai', 'kelias', 'rankoms'].includes(vardas) ? 'sritys' : vardas}`;
  const nav = h('nav', { class: 'nav', 'aria-label': 'Pagrindinis meniu' }, h('div', { class: 'zyme' }, 'Atrama'), NAV.map(([href, z, t]) => h('a', { href, class: z === 'dabar' ? 'sos' : '', 'aria-current': href === akt ? 'page' : null }, pikt(z), t)));
  saknis.replaceChildren(ekranas.pilnas ? ekranas.el : h('div', { class: 'rem' }, nav, ekranas.el));
  scrollTo(0, 0);
  // Naujas ekranas – klaviatūra ir skaitytuvas pradeda nuo jo antraštės. Pirmo atidarymo nejudinam.
  const rask = (x) => saknis.querySelector(x), a = keista && (rask('.grot-t h2') ?? rask('.did') ?? rask('h1'));
  if (a) { a.tabIndex = -1; a.focus({ preventScroll: true }); }
}

/** Pirmas atidarymas be ryšio arba ryšys nutrūko pusiaukelėje. */
function nepavyko() {
  ekranas?.baik?.();
  ekranas = { pavadinimas: 'Nėra ryšio', pilnas: true, el: h('main', { class: 'lapas tarpas', style: 'padding-top:40px' }, h('h1', 'Neatsisiuntė iki galo'), h('p', 'Ryšys nutrūko. Atsiųsim vieną kartą – paskui veiks ir be interneto.'),
    h('button', { type: 'button', class: 'pag', style: 'justify-self:start', onclick: () => location.reload() }, 'Bandyti dar kartą'), h('a', { class: 'k112', href: 'tel:112' }, 'Skambinti 112')) };
  rodyk('');
}

taikykTema();
matchMedia('(prefers-color-scheme:dark)').addEventListener('change', taikykTema);
addEventListener('hashchange', () => { keista = true; piesk(); });
klausykKitu(() => { taikykTema(); if (!ekranas?.pilnas) piesk(); });
// Programėlė per naktį liko atidaryta: ryte rodom šiandieną, ne vakarykštį „Diena padaryta“.
document.addEventListener('visibilitychange', () => { if (!document.hidden && ekranas && !ekranas.pilnas && diena !== dienosPradzia(Date.now())) piesk(); });
addEventListener('pagehide', () => ekranas?.baik?.());
piesk();

// Kai pirmas vaizdas jau yra: likęs turinys, o tada – kopija darbui be ryšio.
const poPirmo = async () => {
  await krauk(visi).catch(() => {}); await krauk(dabar).catch(() => {});
  if (globalThis.VIENAS || !('serviceWorker' in navigator) || new URLSearchParams(location.search).has('be-sw')) return;
  const buvo = Boolean(navigator.serviceWorker.controller);
  navigator.serviceWorker.register('sw.js').catch(() => {});
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (buvo) zinute('Atsirado naujesnė versija.', { t: 'Įkelti', f: () => location.reload() }); });
};
new MutationObserver((_, o) => { if (ekranas) { o.disconnect(); setTimeout(poPirmo, 60); } }).observe(saknis, { childList: true });
if (ekranas) setTimeout(poPirmo, 60);
navigator.storage?.persist?.().catch(() => {});
