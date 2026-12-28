// Bendras karkasas pamokai, situacijai, kartojimui ir testui: viršuj eiga, piešinys, tekstas, veiksmas apačioj.
import { h, svg, pikt, beDvigubo } from '../ui.js';
import { piesinys } from '../piesiniai/index.js';
import { pridekLaiko } from '../busena.js';

export function grotuvas({ sritis, isKur, pavadinimas, zingsniu = 0, vienas = false }) {
  const valymai = [];
  const eiga = h('div', { class: 'zing', role: 'img' });
  const pies = h('div', { class: 'grot-p', hidden: vienas });
  const turinys = h('div', { class: 'grot-t' });
  const veiksmai = h('div');
  const el = h('main', { class: `grot${vienas ? ' vienas' : ''}`, style: { '--sritis': `var(--${sritis})` } },
    h('header', { class: 'grot-v' }, h('a', { class: 'ikona', href: isKur, 'aria-label': `Uždaryti: ${pavadinimas}` }, pikt('uzdaryti')), eiga),
    h('h1', { class: 'sr' }, pavadinimas), pies, turinys, beDvigubo(h('div', { class: 'grot-a' }, veiksmai)));
  // Laikas skaičiuojamas tik kai ekranas matomas, ilgiausiai 90 s be jokio paspaudimo.
  let paskut = Date.now(), sek = 0;
  const tak = () => { const d = Date.now(); sek += Math.min(90, (d - paskut) / 1000); paskut = d; };
  const matom = () => { if (document.hidden) tak(); else paskut = Date.now(); };
  el.addEventListener('click', tak, true); document.addEventListener('visibilitychange', matom);
  // Mažame ekrane vietos reikia tam, ką spausi: jei atsakymas lenda po apačia, mažėja piešinys. Žaislo piešinio visai neslepiam – jį ir žaidžiam.
  const SVARBU = '.zaisl-m,.pd-ta,.pasir button,.var button,.tn button,input[type=range]';
  const telpa = (tik = false) => {
    if (!el.isConnected || innerWidth > 899 || el.classList.contains('gale') || pies.hidden || !pies.firstChild) return;
    if (!tik) { el.classList.remove('ankstai'); pies.classList.remove('be-pies'); pies.style.removeProperty('--ph'); }
    // Nėra ką spausti? Tada turi matytis visas tekstas: paskutinis sakinys dažnai svarbiausias.
    const sp = turinys.querySelector(SVARBU), e = sp ?? turinys.querySelector(':scope>p:last-child'), sv = pies.querySelector('svg'); if (!e || !sv) return;
    const zaidzia = e.matches('.zaisl-m'), per = () => (e.matches('.pd-ta') ? e.getBoundingClientRect().top + 90 : e.getBoundingClientRect().bottom + (sp && !zaidzia && document.documentElement.dataset.sriftas === 'didziausias' ? 46 : 10)) + scrollY - (innerHeight - el.lastChild.offsetHeight);
    if (per() <= 0) return;
    if (zaidzia) el.classList.add('ankstai');
    const h0 = sv.getBoundingClientRect().height, h1 = h0 - Math.max(0, per());
    if (!zaidzia && h1 < 80 && (sp || document.documentElement.dataset.sriftas === 'didziausias')) pies.classList.add('be-pies'); else pies.style.setProperty('--ph', `${Math.floor(Math.max(80, h1))}px`);
  };
  // Tekstas tęsiasi po mygtuku? Tada virš mygtuko matyti, kad dar yra. Paslinkus iki galo – dingsta.
  const dar = () => { const a = el.lastChild; a.classList.toggle('dar', el.isConnected && innerWidth <= 899 && turinys.getBoundingClientRect().bottom - a.getBoundingClientRect().top > 24); };
  const perziurek = () => { telpa(); dar(); }; addEventListener('resize', perziurek); addEventListener('scroll', dar, { passive: true }); new ResizeObserver(dar).observe(turinys); el.addEventListener('zaista', () => telpa(true));
  requestAnimationFrame(perziurek); document.fonts?.ready.then(perziurek); // pirmas žingsnis nupiešiamas dar neprikabintas prie puslapio
  const isvalyk = () => { valymai.splice(0).forEach((f) => f()); };
  return {
    el, valymas: (f) => valymai.push(f),
    rodyk({ i, n = zingsniu, piesinys: p, slepk = false, turinys: t, veiksmai: v = [], fokusas = true, gale = false }) {
      el.classList.toggle('gale', gale);
      eiga.replaceChildren(...Array.from({ length: n }, (_, j) => h('i', { class: j <= i ? 'yra' : '' })));
      eiga.setAttribute('aria-label', `${Math.min(i + 1, n)} iš ${n}`);
      pies.classList.toggle('slepk', slepk);
      if (p) { pies.hidden = false; pies.replaceChildren(p instanceof Node ? p : svg(piesinys(p))); } else if (p === null) pies.replaceChildren();
      turinys.classList.remove('ieina'); void turinys.offsetWidth; turinys.classList.add('ieina');
      turinys.replaceChildren(...t); turinys.scrollTop = 0;
      veiksmai.replaceChildren(...v);
      scrollTo({ top: 0, behavior: 'instant' });
      // Pamokos gale svarbiausia – ką daryti šiandien. Jei netelpa, užleidžia vietą piešinys.
      pies.classList.remove('be-pies');
      if (gale) { const e = turinys.querySelector('.salt-d summary'); if (e && e.getBoundingClientRect().bottom > innerHeight - el.lastChild.offsetHeight) pies.classList.add('be-pies'); }
      telpa(); dar();
      if (fokusas) turinys.querySelector('h2')?.focus({ preventScroll: true });
    },
    /** Užrašai piešinyje pasirodo tik atsakius – kitaip jie pasako atsakymą. */
    atverk() { pies.classList.remove('slepk'); },
    isvalyk,
    baik() { tak(); document.removeEventListener('visibilitychange', matom); removeEventListener('resize', perziurek); removeEventListener('scroll', dar); isvalyk(); if (sek > 3) pridekLaiko(sek); sek = 0; },
  };
}
