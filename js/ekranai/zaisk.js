// Žaislo valdymas: piešinys viršuje, mygtukai ir paaiškinimas apačioje. Tą patį galima paliesti ir pačiame piešinyje.
import { h, svg, tekstas, pranesk } from '../ui.js';
import { pies } from '../piesiniai/pagrindas.js';
import { ZAISLAI } from '../piesiniai/zaislai.js';

export function zaislas(kas, { leisk }) {
  const z = ZAISLAI[kas], b = z.pradzia();
  const scena = h('div', { class: 'zaislas' }), sako = h('p', { class: 'zaisl-t' }), mygt = h('div', { class: 'zaisl-m' });
  const daryk = (k) => {
    const m = z.mygt(b).find((x) => x.k === k); if (!m || m.iks) return;
    z.daryk(b, k); perpiesk(k); pranesk(z.sako(b));
    if (z.gana(b)) leisk(true);
    mygt.closest('.grot')?.classList.add('zaidzia'); mygt.dispatchEvent(new CustomEvent('zaista', { bubbles: true }));
  };
  const perpiesk = (fok) => {
    scena.replaceChildren(svg(pies(z.pies(b))));
    sako.replaceChildren(...tekstas(z.sako(b)));
    // Mygtukus atnaujinam vietoje, kad klaviatūros ir skaitytuvo vieta nedingtų.
    const M = z.mygt(b), seni = [...mygt.children];
    if (seni.length !== M.length || seni.some((x, i) => x.dataset.k !== M[i].k)) mygt.replaceChildren(...M.map((x) => h('button', { type: 'button', class: 'sal', 'data-k': x.k, onclick: () => daryk(x.k) })));
    M.forEach((x, i) => { const e = mygt.children[i]; e.textContent = x.t; e.disabled = Boolean(x.iks); e.classList.toggle('yra', Boolean(x.yra)); if (x.ak !== undefined) e.setAttribute('aria-pressed', String(x.ak)); });
    if (fok && !mygt.contains(document.activeElement)) mygt.querySelector(`button:not(:disabled)`)?.focus({ preventScroll: true });
  };
  scena.addEventListener('click', (e) => { const d = e.target.closest?.('[data-k]'); if (d) daryk(d.dataset.k); });
  perpiesk(); leisk(z.gana(b));
  return { scena, turinys: [sako, mygt] };
}
export { ZAISLAI };
