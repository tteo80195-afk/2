// Pradinis testas: kas aktualu → 7 klausimai → 7 dienų planas.
import { h, svg, tekstas, maisyk } from '../ui.js';
import { SRITYS, srZenklas } from '../sritys.js';
import { TESTAS } from '../../turinys/testas.js';
import { b, issaugok } from '../busena.js';
import { sriciuEile, septynios, BAZINE } from '../planas.js';
import { grotuvas } from './grotuvas.js';
import { ISDUODA } from '../piesiniai/index.js';

const turinys = () => import('../../turinys/index.js');

/** Vienas testo klausimas grotuve. Tas pats ir pradžioje, ir savaitės įrodyme. */
export function testoKlausimas(gr, q, { i, tolyn, atsake, toliau }) {
  gr.el.style.setProperty('--sritis', `var(--${q.sritis})`);
  const tol = h('button', { type: 'button', class: 'pag pilnas', hidden: true, onclick: toliau }, tolyn);
  const nez = h('button', { type: 'button', class: 'sal pilnas', onclick: () => atsk('nezinau') }, 'Nežinau');
  const po = h('div', { role: 'status' });
  const dez = h('div', { class: 'var' }, maisyk(q.v.map((t, j) => ({ t, ok: j === 0 })), q.sritis).map((v) => { const m = h('button', { type: 'button', onclick: () => atsk(v.ok ? 'gerai' : 'klaida', d) }, h('span', { class: 'taskas', 'aria-hidden': 'true' }), h('span', tekstas(v.t))); const d = h('div', { class: 'v' }, m); d.ok = v.ok; return d; }));
  const atsk = (r, d) => {
    atsake(r); gr.atverk();
    for (const x of dez.children) { x.firstChild.disabled = true; if (x.ok) { x.classList.add('g2'); x.querySelector('.taskas').textContent = '✓'; } else if (x === d) { x.classList.add('g0'); x.querySelector('.taskas').textContent = '×'; } else x.classList.add('blanki'); }
    po.append(h('div', { class: 'ats' }, h('b', { class: 'v1' }, { gerai: 'Taip.', klaida: 'Ne visai.', nezinau: (gr.nezinota = (gr.nezinota ?? 0) + 1) > 1 ? 'Atsakymas:' : 'Sąžininga.' }[r]), tekstas(q.p)));
    nez.hidden = true; tol.hidden = false; tol.focus({ preventScroll: true }); po.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  };
  gr.rodyk({ i, piesinys: q.pies, slepk: ISDUODA.has(q.pies) || q.pies === 'pin', turinys: [h('p', { class: 'zyma' }, SRITYS[q.sritis].v), h('h2', { tabindex: '-1' }, tekstas(q.k)), dez, po], veiksmai: [nez, tol] });
}

/** @returns {() => void} ką daryti išeinant iš ekrano */
export function testas(el, sveiki) {
  let gr = null; const aktualu = new Set(b.juodr.testas?.aktualu ?? []), ats = { ...b.juodr.testas?.ats };
  const sauk = () => { b.juodr.testas = { aktualu: [...aktualu], ats: { ...ats } }; issaugok(); };
  const viso = TESTAS.length + 1; let be = false;
  const aktualuma = () => {
    const jau = h('p', { class: 'pasir-z', role: 'status' });
    gr = grotuvas({ sritis: 'krize', isKur: '#/pradzia', pavadinimas: 'Pradžia', zingsniu: viso });
    gr.el.querySelector('header a').addEventListener('click', (e) => { if (location.hash === '#/pradzia') { e.preventDefault(); sveiki(); } });
    el.replaceChildren(gr.el);
    gr.rodyk({ i: 0, piesinys: 'kryzkele', turinys: [
      h('h2', { tabindex: '-1' }, 'Kas tau dabar skauda?'), h('p', { class: 'blankus' }, 'Pasirink iki trijų. Nuo jų ir pradėsim. Toliau – 7 klausimai, trys minutės.'),
      h('div', { class: 'pasir' }, BAZINE.map((id) => { const m = h('button', { type: 'button', 'aria-pressed': String(aktualu.has(id)), style: { '--sritis': `var(--${id})` }, onclick: () => { const per = !aktualu.has(id) && aktualu.size >= 3; if (aktualu.has(id)) aktualu.delete(id); else if (!per) aktualu.add(id); m.setAttribute('aria-pressed', String(aktualu.has(id))); jau.textContent = per ? 'Jau trys. Vieną atleisk, ir tilps ši.' : ''; if (per) jau.scrollIntoView({ block: 'nearest' }); } }, svg(srZenklas(id)), SRITYS[id].v); return m; })), jau,
    ], veiksmai: [h('button', { type: 'button', class: 'pag pilnas', onclick: () => { sauk(); klausk(0); } }, 'Toliau'), h('button', { type: 'button', class: 'sal pilnas', onclick: () => { be = true; planas(); } }, 'Be testo, iškart į pamokas')] });
  };
  const klausk = (n) => (n >= TESTAS.length ? planas() : testoKlausimas(gr, TESTAS[n], { i: n + 1, tolyn: n === TESTAS.length - 1 ? 'Rodyk planą' : 'Toliau', atsake: (r) => { ats[TESTAS[n].sritis] = r; sauk(); }, toliau: () => klausk(n + 1) }));
  const planas = async () => {
    let m; try { m = await turinys(); } catch { alert('Nutrūko ryšys. Kai grįš, spausk „Rodyk planą“ dar kartą.'); return; }
    const { pamokos, pamokaPagal } = m;
    const eile = sriciuEile(ats, [...aktualu]);
    b.pradzia ??= Date.now(); b.testas = { kada: Date.now(), atsakymai: be ? null : ats, aktualu: [...aktualu] }; delete b.juodr.testas; b.eile = eile; b.planas = septynios(eile, pamokos, b.baigtos, Object.fromEntries(TESTAS.filter((q) => ats[q.sritis] && ats[q.sritis] !== 'gerai').map((q) => [q.sritis, q.pamoka]))); issaugok();
    const gerai = Object.values(ats).filter((x) => x === 'gerai').length;
    gr.el.style.setProperty('--sritis', 'var(--pinigai)');
    gr.rodyk({ i: viso, n: viso, piesinys: 'planas', turinys: [
      h('h2', { tabindex: '-1' }, 'Tavo septynios dienos'), h('p', `${be ? '' : `Žinojai ${gerai} iš ${TESTAS.length}. ${gerai >= 5 ? 'Stiprus startas.' : gerai >= 3 ? 'Normalus startas.' : 'Mokykloje šito ir nemokė.'} `}${aktualu.size ? 'Pirma – tai, ką pasirinkai.' : be ? 'Pirma – tai, kas gelbsti gyvybę.' : gerai === TESTAS.length ? 'Jei per lengva, žvilgtelk į „Sritis“: ten 76 pamokos.' : 'Pirma – tai, ko nežinojai.'}`),
      h('ol', { class: 'planas7' }, b.planas.map((id, i) => { const p = pamokaPagal(id); return h('li', { style: { '--sritis': `var(--${p.sritis})` } }, svg(srZenklas(p.sritis)), h('span', h('span', { class: 'maza blankus' }, `${i + 1} diena`), h('b', p.v))); })),
    ], veiksmai: [h('a', { class: 'pag pilnas', href: `#/pamoka/${b.planas.find((id) => !b.baigtos[id]) ?? b.planas[0]}` }, Object.keys(b.baigtos).length ? 'Kita pamoka' : 'Pirma pamoka'), h('a', { class: 'sal pilnas', href: '#/' }, 'Vėliau')] });
  };
  // Skambutis, vaikas, autobusas: grįžus tęsiam nuo to paties klausimo.
  if (b.juodr.testas) { gr = grotuvas({ sritis: 'krize', isKur: '#/pradzia', pavadinimas: 'Pradžia', zingsniu: viso }); el.replaceChildren(gr.el); const n = TESTAS.findIndex((q) => !ats[q.sritis]); klausk(n < 0 ? TESTAS.length : n); } else aktualuma();
  turinys().catch(() => {});
  return () => gr?.baik();
}
