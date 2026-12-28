// Pirmas atidarymas: kas čia → kas aktualu → 7 klausimai → 7 dienų planas.
import { h, svg, pikt, tekstas, maisyk } from '../ui.js';
import { SRITYS, srZenklas } from '../sritys.js';
import { TESTAS, pamokos, pamokaPagal } from '../../turinys/index.js';
import { b, issaugok } from '../busena.js';
import { sriciuEile, septynios, BAZINE } from '../planas.js';
import { piesinys } from '../piesiniai/index.js';
import { grotuvas } from './grotuvas.js';

export function pradzia() {
  const el = h('div');
  let gr = null; const aktualu = new Set(), ats = {};
  const viso = TESTAS.length + 1;
  const sveiki = () => el.replaceChildren(h('main', { class: 'pradzia', style: { '--sritis': 'var(--krize)' } }, svg(piesinys('pradzia')), h('div', { class: 't' },
    h('h1', 'Gyvenimas be instrukcijos'), h('p', { style: 'font-size:1.12em' }, 'Mokykloje mokė sinusų, bet nepasakė, ką daryti, kai sustabdo policija, žmogus nukrenta gatvėje ar kaukia sirena. Čia tą sutvarkom po dešimt minučių per dieną.'),
    h('button', { type: 'button', class: 'pag pilnas', style: 'background:var(--tusas);color:#fff', onclick: aktualuma }, b.testas ? 'Perdaryti testą' : 'Pradedam', pikt('pirmyn', 20)),
    h('a', { class: 'sal pilnas', style: 'background:rgba(27,26,43,.12)', href: b.testas ? '#/' : '#/dabar' }, b.testas ? 'Grįžti atgal' : 'Man blogai dabar – į krizių korteles'))));
  const aktualuma = () => {
    gr = grotuvas({ sritis: 'krize', isKur: '#/pradzia', pavadinimas: 'Pradžia', zingsniu: viso });
    gr.el.querySelector('header a').addEventListener('click', (e) => { if (location.hash === '#/pradzia') { e.preventDefault(); sveiki(); } });
    el.replaceChildren(gr.el);
    gr.rodyk({ i: 0, piesinys: 'kryzkele', turinys: [
      h('h2', { tabindex: '-1' }, 'Kas tau dabar skauda?'), h('p', { class: 'blankus' }, 'Pasirink iki trijų. Nuo jų ir pradėsim. Jei nieko – irgi gerai.'),
      h('div', { class: 'pasir' }, BAZINE.map((id) => { const m = h('button', { type: 'button', 'aria-pressed': 'false', style: { '--sritis': `var(--${id})` }, onclick: () => { if (aktualu.has(id)) aktualu.delete(id); else if (aktualu.size < 3) aktualu.add(id); m.setAttribute('aria-pressed', String(aktualu.has(id))); } }, svg(srZenklas(id)), SRITYS[id].v); return m; })),
    ], veiksmai: [h('button', { type: 'button', class: 'pag pilnas', onclick: () => klausk(0) }, 'Toliau')] });
  };
  const klausk = (n) => {
    if (n >= TESTAS.length) return planas();
    const q = TESTAS[n];
    gr.el.style.setProperty('--sritis', `var(--${q.sritis})`);
    const tol = h('button', { type: 'button', class: 'pag pilnas', hidden: true, onclick: () => klausk(n + 1) }, n === TESTAS.length - 1 ? 'Rodyk planą' : 'Toliau');
    const nez = h('button', { type: 'button', class: 'sal pilnas', onclick: () => atsk('nezinau') }, 'Nežinau');
    const po = h('div', { role: 'status' });
    const dez = h('div', { class: 'var' }, maisyk(q.v.map((t, j) => ({ t, ok: j === 0 })), q.sritis).map((v) => { const m = h('button', { type: 'button', onclick: () => atsk(v.ok ? 'gerai' : 'klaida', d) }, h('span', { class: 'taskas', 'aria-hidden': 'true' }), h('span', tekstas(v.t))); const d = h('div', { class: 'v' }, m); d.ok = v.ok; return d; }));
    const atsk = (r, d) => {
      ats[q.sritis] = r;
      for (const x of dez.children) { x.firstChild.disabled = true; if (x.ok) { x.classList.add('g2'); x.querySelector('.taskas').textContent = '✓'; } else if (x === d) { x.classList.add('g0'); x.querySelector('.taskas').textContent = '×'; } else x.classList.add('blanki'); }
      po.append(h('div', { class: 'ats' }, h('b', { class: 'v1' }, { gerai: 'Taip.', klaida: 'Ne visai.', nezinau: 'Sąžininga.' }[r]), tekstas(q.p)));
      nez.hidden = true; tol.hidden = false; tol.focus({ preventScroll: true }); po.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    };
    gr.rodyk({ i: n + 1, piesinys: q.pies, turinys: [h('p', { class: 'zyma' }, SRITYS[q.sritis].v), h('h2', { tabindex: '-1' }, tekstas(q.k)), dez, po], veiksmai: [nez, tol] });
  };
  const planas = () => {
    const eile = sriciuEile(ats, [...aktualu]);
    b.pradzia ??= Date.now(); b.testas = { kada: Date.now(), atsakymai: ats, aktualu: [...aktualu] }; b.eile = eile; b.planas = septynios(eile, pamokos); b.issukis = null; issaugok();
    const gerai = Object.values(ats).filter((x) => x === 'gerai').length;
    gr.el.style.setProperty('--sritis', 'var(--pinigai)');
    gr.rodyk({ i: viso, n: viso, piesinys: 'planas', turinys: [
      h('h2', { tabindex: '-1' }, 'Tavo septynios dienos'), h('p', `Žinojai ${gerai} iš ${TESTAS.length}. ${gerai >= 5 ? 'Stiprus startas, bus įdomu.' : gerai >= 3 ? 'Normalus startas.' : 'Puiku: vadinasi, bus ko pasiimti.'} Pradedam nuo to, ko reikia labiausiai.`),
      h('ol', { class: 'planas7' }, b.planas.map((id, i) => { const p = pamokaPagal(id); return h('li', { style: { '--sritis': `var(--${p.sritis})` } }, svg(srZenklas(p.sritis)), h('span', h('span', { class: 'maza blankus' }, `${i + 1} diena`), h('b', p.v))); })),
    ], veiksmai: [h('a', { class: 'pag pilnas', href: `#/pamoka/${b.planas.find((id) => !b.baigtos[id]) ?? b.planas[0]}` }, 'Pirma pamoka'), h('a', { class: 'sal pilnas', href: '#/' }, 'Vėliau')] });
  };
  sveiki();
  return { el, pavadinimas: 'Pradžia', pilnas: true, baik: () => gr?.baik() };
}
