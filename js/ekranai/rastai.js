// „Raštai“: užpildai laukus, matai gatavą laišką, nukopijuoji. Nieko nesiunčiam: siunčia pats žmogus.
import { h, pikt, svg } from '../ui.js';
import { srZenklas } from '../sritys.js';
import { b, issaugok } from '../busena.js';
import { rastai as visi, rastasPagal, APACIA } from '../../turinys/rastai.js';
import { gabalai, tekstu, trukstaLauku, reiksme, klaida, terminas, iso, MENESIAI } from '../rastai.js';
import { kopijuok } from '../kopijuok.js';
import { saltiniaiTrumpai } from './saltiniai.js';

const siandien = () => iso(new Date());
const seima = (r) => r.seima ?? r.id;
/** Vardas bendras visiems raštams, kita – kiekvienam savo. */
const imk = (r) => ({ ...(b.rastai.bendra ?? {}), ...(b.rastai[seima(r)] ?? {}) });

export function rastaiSarasas() {
  return { pavadinimas: 'Raštai', el: h('main', { class: 'lapas' },
    h('div', { class: 'virsus' }, h('h1', 'Raštai'), h('a', { class: 'ikona', href: '#/sritys', 'aria-label': 'Atgal į sritis' }, pikt('uzdaryti'))),
    h('p', { style: 'max-width:60ch;margin-bottom:14px' }, 'Gatavi laiškai toms dienoms, kai pyksti ir žodžiai nesidėlioja. Įrašai, ko trūksta, nukopijuoji, siunti. Viskas lieka tik šiame įrenginyje.'),
    h('section', { class: 'kort', style: 'padding:12px;max-width:720px' }, h('ul', { class: 'sarasas' }, visi.map((r) => h('li', h('a', { href: `#/rastai/${r.id}` },
      h('span', { class: 'sr-kv', style: { '--sritis': `var(--${r.sritis})` } }, svg(srZenklas(r.sritis, 30))), h('span', h('b', r.v), h('br'), h('span', { class: 'maza blankus' }, r.apie)))))))) };
}

export function rastas(id) {
  const r = rastasPagal(id);
  if (!r) return null;
  let v = imk(r);
  const rasyk = (k, t) => {
    const kur = k === 'vardas' ? 'bendra' : seima(r), o = { ...(b.rastai[kur] ?? {}) };
    if (t) o[k] = t.slice(0, 600); else delete o[k];
    if (Object.keys(o).length) b.rastai[kur] = o; else delete b.rastai[kur];
    issaugok(); v = imk(r); atnaujink();
  };
  const laiskas = h('div', { class: 'laiskas', 'aria-label': 'Tavo raštas', role: 'group' }), term = h('div', { class: 'term', 'aria-live': 'polite' }), busena = h('p', { class: 'maza', role: 'status' });
  const atnaujink = () => {
    laiskas.replaceChildren(...gabalai(r, v, siandien()).map((g) => (g.laukas ? h('mark', { class: g.tuscia ? 'tuscia' : '' }, document.createTextNode(g.t)) : document.createTextNode(g.t))));
    const t = terminas(r, v, siandien());
    term.replaceChildren(...(t ? [h('div', { class: `ats ${t.praejo ? 'g0' : 'g2'}` }, h('p', t.t), t.praejo && r.id === 'grazinu' && h('a', { class: 'sal', style: 'margin-top:10px', href: '#/rastai/sugedo' }, 'Prekė sugedo'))] : []));
    busena.textContent = '';
  };
  const zinia = (pr) => { const tr = trukstaLauku(r, v, siandien()); busena.textContent = tr.length ? `${pr} Bet dar įrašyk: ${tr.map((l) => l.tuscia).join(', ')}.` : `${pr} Perskaityk dar kartą ir siųsk.`; };
  const kopija = async () => {
    if (await kopijuok(tekstu(r, v, siandien()))) return zinia('Nukopijuota.');
    getSelection().selectAllChildren(laiskas); busena.textContent = 'Naršyklė neleido. Tekstą pažymėjau – kopijuok ranka.';
  };
  const dalinkis = async () => { try { await navigator.share({ text: tekstu(r, v, siandien()) }); } catch { /* žmogus persigalvojo */ } };
  const laukas = (l) => {
    const at = { 'data-k': l.k, maxlength: '600', autocomplete: l.k === 'vardas' ? 'name' : 'off', placeholder: l.pvz ?? null };
    const e = l.ilgas ? h('textarea', { ...at, rows: '2' }) : h('input', { ...at, type: l.data ? 'date' : 'text', inputmode: l.skaicius ? 'decimal' : null, list: l.menesiai ? 'menesiai' : null });
    e.value = l.data ? reiksme(l, v, siandien()) : v[l.k] ?? '';
    const kl = h('span', { class: 'maza lauko-kl', role: 'status' }), tikr = () => { kl.textContent = klaida(l, { [l.k]: e.value }, siandien()) ?? ''; };
    e.addEventListener('input', () => { rasyk(l.k, e.value.trim()); tikr(); });
    // Išvalyta data su numatyta reikšme: laukelis ir raštas turi rodyti tą patį.
    if (l.data) e.addEventListener('change', () => { if (!e.value) e.value = reiksme(l, v, siandien()); });
    tikr();
    return h('label', h('span', l.v), e, kl, l.menesiai && h('datalist', { id: 'menesiai' }, MENESIAI.map((m) => h('option', { value: m }))));
  };
  const forma = h('fieldset', { class: 'kort tarpas laukai' });
  const pildyk = () => {
    forma.replaceChildren(h('legend', 'Įrašyk'), ...r.laukai.map(laukas),
      ...(r.ar ? [h('label', { class: 'varn' }, h('input', { type: 'checkbox', 'data-k': r.ar.k, checked: v[r.ar.k] === 'taip', onchange: (e) => rasyk(r.ar.k, e.target.checked ? 'taip' : '') }), h('span', h('b', r.ar.v), h('br'), h('span', { class: 'maza blankus' }, r.ar.apie)))] : []),
      h('button', { type: 'button', class: 'nuor', style: 'justify-self:start', onclick: () => { delete b.rastai[seima(r)]; delete b.rastai.bendra; issaugok(); v = imk(r); pildyk(); atnaujink(); busena.textContent = 'Išvalyta.'; } }, 'Išvalyti'));
  };
  pildyk(); atnaujink();
  return { pavadinimas: r.v, el: h('main', { class: 'lapas', style: { '--sritis': `var(--${r.sritis})` } },
    h('div', { class: 'virsus' }, h('h1', r.v), h('a', { class: 'ikona', href: '#/rastai', 'aria-label': 'Atgal į raštus' }, pikt('uzdaryti'))),
    r.kitas && h('p', { style: 'margin-bottom:14px' }, h('a', { class: 'sal', href: `#/rastai/${r.kitas[0]}` }, r.kitas[1])),
    h('div', { class: 'dvi' }, forma,
      h('div', { class: 'tarpas' }, term, h('section', { class: 'kort tarpas' }, h('h2', 'Tavo raštas'), laiskas,
        h('div', { class: 'eilute' }, h('button', { type: 'button', class: 'pag', onclick: kopija }, 'Kopijuoti'), typeof navigator.share === 'function' && h('button', { type: 'button', class: 'sal', onclick: dalinkis }, 'Bendrinti')), busena,
        r.pat && !terminas(r, v, siandien())?.praejo && h('p', r.pat), h('p', { class: 'maza blankus' }, APACIA), h('p', { class: 'maza' }, h('a', { href: `#/pamoka/${r.pamoka}` }, 'Pamoka apie tai')), saltiniaiTrumpai(r))))) };
}
