// Savaitės iššūkis: vienas tikras darbas už ekrano ribų.
import { h, svg, tekstas, data, kiek } from '../ui.js';
import { srZenklas } from '../sritys.js';
import { issukiai, issukisPagal } from '../../turinys/index.js';
import { b, issaugok } from '../busena.js';
import { dienuTarp } from '../kartojimas.js';

/** Kitas iššūkis: dar nedarytas, iš srities, kurios pamoką jau matei; „kitas“ praleidžia dabartinį. */
export function parinkIssuki(busena, visi, praleisk) {
  const atm = new Set(praleisk ? busena.issukis?.atmesti ?? [] : []); // ką tik atmesti šią savaitę nebegrįžta
  const daryti = new Set(busena.issukiai.map((i) => i.id));
  const matytos = new Set(Object.keys(busena.baigtos).map((id) => id.split('-')[0]));
  const eile = [...visi.filter((i) => matytos.has(i.sritis)), ...visi.filter((i) => !matytos.has(i.sritis))].filter((i) => !daryti.has(i.id));
  if (!eile.some((i) => i.id !== praleisk)) { // visi padaryti: grįžta tas, kurį darei seniausiai
    const kada = (id) => Math.max(0, ...busena.issukiai.filter((i) => i.id === id).map((i) => i.kada));
    return visi.filter((i) => i.id !== praleisk).sort((a, b) => kada(a.id) - kada(b.id))[0]?.id ?? null;
  }
  if (!praleisk) return eile[0].id;
  const visoEil = visi.filter((i) => !daryti.has(i.id));
  const k = visoEil.findIndex((i) => i.id === praleisk), paeiliui = [...visoEil.slice(k + 1), ...visoEil.slice(0, k)];
  return (paeiliui.find((i) => !atm.has(i.id)) ?? paeiliui[0]).id;
}

/** Įvykdžius kitas ateina po savaitės – nebent žmogus nori iškart. */
const poilsis = () => { const k = Math.max(0, ...b.issukiai.map((x) => x.kada)); return !b.issukis && k ? Math.max(0, 7 - dienuTarp(k, Date.now())) : 0; };

export function issukioKortele() {
  const liko = poilsis();
  if (liko) { const d = h('section', { class: 'kort tarpas', id: 'issukis' }, h('h3', 'Savaitės iššūkis įveiktas'), h('p', { class: 'maza blankus' }, `Kitas ateis po ${kiek(liko, 'dienos', 'dienų', 'dienų')}.`), h('button', { type: 'button', class: 'sal', style: 'justify-self:start', onclick: () => { const id = parinkIssuki(b, issukiai); b.issukis = { id, nuo: Date.now() }; issaugok(); d.replaceWith(issukioKortele()); } }, 'Noriu dabar')); return d; }
  if (!b.issukis || !issukisPagal(b.issukis.id)) { const id = parinkIssuki(b, issukiai); b.issukis = id ? { id, nuo: Date.now() } : null; issaugok(); }
  if (!b.issukis) return null;
  const dez = h('section', { class: 'kort issukis tarpas', id: 'issukis' });
  const pies = (rasau) => {
    const i = issukisPagal(b.issukis.id), d = dienuTarp(b.issukis.nuo, Date.now());
    dez.style.setProperty('--sritis', `var(--${i.sritis})`);
    const ta = h('textarea', { rows: '2', maxlength: '400', placeholder: 'Ką pastebėjai? Vienas sakinys sau.', 'aria-label': 'Ką pastebėjai' });
    dez.replaceChildren(...[
      h('p', { class: 'zyma blankus' }, 'Savaitės iššūkis', d > 0 && d < 7 && ` · dar ${7 - d} d.`, d >= 7 && ' · laikas neskubina'),
      h('h3', i.v), h('p', { class: 'maza' }, tekstas(i.t)),
      rasau && ta,
      h('div', { class: 'eilute' },
        rasau ? h('button', { type: 'button', class: 'pag', style: 'min-height:48px;padding:10px 18px', onclick: () => {
          b.issukiai.push({ id: i.id, kada: Date.now(), pastaba: ta.value.trim() });
          b.issukis = null; issaugok();
          dez.replaceChildren(h('h3', 'Įskaityta'), h('p', { class: 'maza' }, i.po ?? 'Vienas tikras veiksmas vertas dešimties perskaitytų.'), h('p', { class: 'maza blankus' }, 'Kitas ateis po savaitės.'));
        } }, 'Išsaugoti') : h('button', { type: 'button', class: 'sal', onclick: () => { pies(true); dez.querySelector('textarea').focus(); } }, 'Padariau'),
        rasau ? h('button', { type: 'button', class: 'sal', onclick: () => pies() }, 'Dar ne')
          : h('button', { type: 'button', class: 'sal', onclick: () => { const sena = b.issukis; b.issukis = { id: parinkIssuki(b, issukiai, i.id), nuo: sena.nuo, atmesti: [...(sena.atmesti ?? []), i.id] }; issaugok(); pies(); } }, 'Duok kitą'),
        !rasau && b.issukis.atmesti?.length > 0 && h('button', { type: 'button', class: 'sal', onclick: () => { const a = [...b.issukis.atmesti]; b.issukis = { id: a.pop(), nuo: b.issukis.nuo, atmesti: a }; issaugok(); pies(); } }, 'Grąžinti ankstesnį')),
    ].filter(Boolean));
  };
  pies();
  return dez;
}

export const issukiuIstorija = () => b.issukiai.length > 0 && h('section', { class: 'kort tarpas' }, h('h2', 'Padaryta tikrame gyvenime'),
  h('ul', { class: 'sarasas' }, [...b.issukiai].reverse().map((x) => { const i = issukisPagal(x.id); return i && h('li', { style: { '--sritis': `var(--${i.sritis})`, display: 'grid', 'grid-template-columns': '44px 1fr', gap: '12px', padding: '8px 0' } }, h('span', { style: 'background:var(--sritis);border-radius:13px;width:44px;height:44px;padding:7px' }, svg(srZenklas(i.sritis, 30))), h('span', h('b', i.v), h('br'), h('span', { class: 'maza blankus' }, data(x.kada), x.pastaba && ` · ${x.pastaba}`))); })));
