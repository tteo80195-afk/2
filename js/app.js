import { h, pikt } from './ui.js';
import { b, klausykKitu } from './busena.js';
import { siandien } from './ekranai/siandien.js';
import { sritys, sritis } from './ekranai/sritys.js';
import { kasDabar, krizesKortele } from './ekranai/kasdabar.js';
import { pazanga } from './ekranai/pazanga.js';
import { nustatymai, taikykTema, zinute } from './ekranai/nustatymai.js';
import { pradzia } from './ekranai/pradzia.js';
import { pamoka } from './ekranai/pamoka.js';
import { mano, spauda } from './ekranai/mano.js';
import { situacija } from './ekranai/situacija.js';
import { kartojimas } from './ekranai/kartojimas.js';

const saknis = document.getElementById('app');
const NAV = [['#/', 'siandien', 'Šiandien'], ['#/sritys', 'sritys', 'Sritys'], ['#/pazanga', 'pazanga', 'Pažanga'], ['#/dabar', 'dabar', 'Kas dabar?']];
const KELIAI = { '': siandien, sritys, sritis, dabar: (id) => (id ? krizesKortele(id) : kasDabar()), pazanga, nustatymai: () => nustatymai(piesk), pradzia, pamoka, situacija, kartojimas, mano, spauda };
let ekranas = null;

function piesk() {
  const [vardas = '', id] = location.hash.replace(/^#\/?/, '').split('/').map((x) => { try { return decodeURIComponent(x); } catch { return x; } });
  // Be pradinio testo pasiekiamos tik krizių kortelės, nustatymai ir tiesiogiai atidaryta pamoka ar situacija.
  if (!b.testas && ['', 'sritys', 'sritis', 'pazanga', 'kartojimas'].includes(vardas)) { location.replace('#/pradzia'); return; }
  ekranas?.baik?.();
  ekranas = (Object.hasOwn(KELIAI, vardas) && KELIAI[vardas](id)) || { pavadinimas: 'Nerasta', el: h('main', { class: 'lapas tarpas' }, h('h1', 'Tokio puslapio nėra'), h('p', 'Nuoroda sena arba su klaida.'), h('a', { class: 'pag', style: 'justify-self:start', href: '#/' }, 'Į šiandieną')) };
  document.title = `${ekranas.pavadinimas} · Atrama`;
  const akt = `#/${vardas === 'sritis' ? 'sritys' : vardas}`;
  const nav = h('nav', { class: 'nav', 'aria-label': 'Pagrindinis meniu' }, h('div', { class: 'zyme' }, 'Atrama'), NAV.map(([href, z, t]) => h('a', { href, class: z === 'dabar' ? 'sos' : '', 'aria-current': href === akt ? 'page' : null }, pikt(z), t)));
  saknis.replaceChildren(ekranas.pilnas ? ekranas.el : h('div', { class: 'rem' }, nav, ekranas.el));
  scrollTo(0, 0);
}

taikykTema();
matchMedia('(prefers-color-scheme:dark)').addEventListener('change', taikykTema);
addEventListener('hashchange', piesk);
klausykKitu(() => { taikykTema(); if (!ekranas?.pilnas) piesk(); });
addEventListener('pagehide', () => ekranas?.baik?.());
piesk();

if ('serviceWorker' in navigator && !new URLSearchParams(location.search).has('be-sw')) {
  const buvo = Boolean(navigator.serviceWorker.controller);
  navigator.serviceWorker.register('sw.js').catch(() => {});
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (buvo) zinute('Atsirado naujesnė versija.', { t: 'Įkelti', f: () => location.reload() }); });
}
navigator.storage?.persist?.().catch(() => {});
