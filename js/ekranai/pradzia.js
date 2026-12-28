// Pirmas atidarymas: sveikinimas. Testas ir planas – pradzia-testas.js, kraunamas, kol žmogus skaito.
import { h, svg, pikt } from '../ui.js';
import { b, issaugok } from '../busena.js';
import { taikykTema } from '../tema.js';
import { pies } from '../piesiniai/pagrindas.js';
import bendri from '../piesiniai/bendri.js';

const testas = () => import('./pradzia-testas.js');

/** Be akinių nustatymų niekas neras, tad raidės didinamos čia pat. */
const DYDZIAI = ['vidutinis', 'didelis', 'didziausias'];
const raides = () => {
  const t = () => ({ vidutinis: 'Didesnės raidės', didelis: 'Dar didesnės', didziausias: 'Įprastos raidės' }[b.nustatymai.sriftas]);
  const m = h('button', { type: 'button', class: 'raides', onclick: () => { b.nustatymai.sriftas = DYDZIAI[(DYDZIAI.indexOf(b.nustatymai.sriftas) + 1) % 3]; issaugok(); taikykTema(); m.lastChild.textContent = t(); } }, h('b', { 'aria-hidden': 'true' }, 'Aa'), h('span', t()));
  return m;
};

export function pradzia() {
  const el = h('div');
  let baigk = null;
  const pradedam = async (e) => {
    const m = e.currentTarget; m.disabled = true; m.textContent = 'Sekundėlę…';
    try { baigk = (await testas()).testas(el, sveiki); } catch { m.disabled = false; m.textContent = 'Nėra ryšio. Bandyti dar kartą'; }
  };
  const sveiki = () => el.replaceChildren(h('main', { class: 'pradzia', style: { '--sritis': 'var(--krize)' } }, svg(pies(bendri.pradzia())), h('div', { class: 't' },
    h('h1', 'Gyvenimas be instrukcijos'), h('p', { style: 'font-size:1.12em' }, 'Mokykloje mokė sinusų, bet nepasakė, ką daryti, kai sustabdo policija, žmogus nukrenta gatvėje ar kaukia sirena. Čia tą sutvarkom po dešimt minučių per dieną.'),
    !b.testas && h('p', { class: 'maza' }, 'Be paskyros, be reklamos, be sekimo. Prie pamokų parašyta, iš kur tai žinom.'),
    h('button', { type: 'button', class: 'pag pilnas', style: 'background:var(--tusas);color:#fff', onclick: pradedam }, b.testas ? 'Perdaryti testą' : b.juodr.testas ? 'Tęsiam testą' : 'Pradedam', pikt('pirmyn', 20)),
    h('a', { class: 'sal pilnas', style: 'background:rgba(27,26,43,.12)', href: b.testas ? '#/' : '#/dabar' }, b.testas ? 'Grįžti atgal' : 'Man blogai dabar – į krizių korteles'),
    !b.testas && raides())));
  sveiki(); testas().catch(() => {});
  return { el, pavadinimas: 'Pradžia', pilnas: true, baik: () => baigk?.() };
}
