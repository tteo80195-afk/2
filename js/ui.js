// Maža pagalba DOM'ui kurti. Tekstai eina per textContent, tad jokio HTML iš duomenų.
export function h(zyma, attr = {}, ...vaikai) {
  if (attr === null || typeof attr !== 'object' || attr instanceof Node || Array.isArray(attr)) { vaikai.unshift(attr); attr = {}; }
  const e = document.createElement(zyma);
  for (const [k, v] of Object.entries(attr)) {
    if (v === undefined || v === null || v === false) continue;
    if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
    else if (k === 'style' && typeof v === 'object') for (const [sk, sv] of Object.entries(v)) e.style.setProperty(sk, sv);
    else if (k in e && typeof v !== 'string' && k !== 'role') e[k] = v;
    else e.setAttribute(k, v === true ? '' : v);
  }
  e.append(...vaikai.flat(3).filter((v) => v !== null && v !== undefined && v !== false && v !== true).map((v) => typeof v === 'string' ? tarpai(v) : v));
  return e;
}

/** Dvigubas bakstelėjimas: antras paliestų jau kito ekrano mygtuką ir praleistų žingsnį ar atsakymą. */
export function beDvigubo(el) {
  let kada = 0;
  el.addEventListener('click', (e) => { const d = performance.now(); if (e.detail > 1 && d - kada < 450) { e.preventDefault(); e.stopPropagation(); } else kada = d; }, true);
  return el;
}

/** Mūsų pačių SVG tekstas → elementas. */
export function svg(tekstas) {
  const d = document.createElement('div');
  d.innerHTML = tekstas;
  return d.firstElementChild;
}

/** Kad eilutė nesibaigtų „3“ ar „į“: skaičius laikosi vieneto, viena raidė – kito žodžio, brūkšnys – ankstesnio. */
/** Pavadinimas kabutėse. Jei jis pats su kabutėmis, antrų nededam, o vidines keičiam viengubomis: „„Skambinu iš banko““ atrodo kaip klaida. */
export const kab = (v) => (/^„[^“]*“$/.test(v) ? v : `„${v.replaceAll('„', '‚').replaceAll('“', '‘')}“`);
export const tarpai = (t) => t.replace(/(\d) (?=[€%°×]|(?:km|cm|m|l|kg|g|min|val|proc)(?![a-ząčęėįšųūž]))/g, '$1\u00a0').replace(/ (?=[–—])/g, '\u00a0').replace(/(^|[\s(„])(\p{L}) (?=\S)/gu, '$1$2\u00a0').replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0').replace(/(\d[–-])(?=[\p{L}\d])/gu, '$1\u2060');

/** „**stipru**“ ir „_pabrėžta_“ → DOM gabalai. */
export function tekstas(t) {
  return t.split(/(\*\*[^*]+\*\*|_[^_]+_)/).filter(Boolean).map((d) =>
    d.startsWith('**') ? h('strong', d.slice(2, -2)) : d.startsWith('_') && d.length > 2 ? h('em', d.slice(1, -1)) : d);
}
export const pastraipos = (t, kl) => t.split('\n').filter(Boolean).map((p) => h('p', { class: kl }, tekstas(p)));

/** Lietuviškas skaičius ir daiktavardis: kiek(3, 'pamoka', 'pamokos', 'pamokų'). */
export function kiek(n, vns, dgs, kilm) {
  const d = n % 10, s = n % 100;
  return `${n} ${s >= 11 && s <= 19 || d === 0 ? kilm : d === 1 ? vns : dgs}`;
}

/** Pastovus maišymas: ta pati pamoka tą pačią dieną nesimaišo iš naujo perpiešus ekraną. */
export function maisyk(sarasas, sekla) {
  let x = 0;
  for (const c of String(sekla)) x = (x * 31 + c.charCodeAt(0)) >>> 0;
  const r = [...sarasas];
  for (let i = r.length - 1; i > 0; i--) {
    x = (Math.imul(x, 1664525) + 1013904223) >>> 0;
    const j = Math.floor((x / 4294967296) * (i + 1));
    [r[i], r[j]] = [r[j], r[i]];
  }
  return r;
}

const PIKTOGRAMOS = {
  ieskok: 'M10.5 4a6.5 6.5 0 1 0 0 13a6.5 6.5 0 0 0 0-13ZM15.5 15.5L21 21',
  siandien: 'M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M5.6 18.4l1.4-1.4M17 7l1.4-1.4M12 8a4 4 0 1 0 0 8a4 4 0 0 0 0-8Z',
  sritys: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',
  dabar: 'M12 3L22 20H2ZM12 10v4.5M12 17.2v.1',
  pazanga: 'M4 20V11M10 20V5M16 20v-6M21 20H3',
  atgal: 'M15 5l-7 7l7 7', uzdaryti: 'M6 6l12 12M18 6L6 18', pirmyn: 'M9 5l7 7l-7 7',
  nustatymai: 'M4 7h9M17 7h3M4 17h3M11 17h9M15 4.5v5M9 14.5v5', telefonas: 'M6 3h3l2 5l-2.5 2a12 12 0 0 0 5.5 5.5l2-2.5l5 2v3a2 2 0 0 1-2 2A17 17 0 0 1 4 5a2 2 0 0 1 2-2Z',
  varnele: 'M5 12.5l4.5 4.5L19 7', kartok: 'M4 12a8 8 0 0 1 14-5.3L20 9M20 4v5h-5M20 12a8 8 0 0 1-14 5.3L4 15M4 20v-5h5', garsas: 'M4 9v6h4l5 4V5L8 9ZM16.5 9a4 4 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11',
  nuoroda: 'M9 5H5v14h14v-4M13 4h7v7M20 4l-9 9',
};
export const pikt = (v, d = 24) => svg(`<svg class="pikt" width="${d}" height="${d}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${PIKTOGRAMOS[v]}"/></svg>`);

const MEN = ['sausio', 'vasario', 'kovo', 'balandžio', 'gegužės', 'birželio', 'liepos', 'rugpjūčio', 'rugsėjo', 'spalio', 'lapkričio', 'gruodžio'];
const DIEN = ['sekmadienis', 'pirmadienis', 'antradienis', 'trečiadienis', 'ketvirtadienis', 'penktadienis', 'šeštadienis'];
export const data = (d) => { const x = new Date(d); return `${MEN[x.getMonth()]} ${x.getDate()} d.`; };
export const savDiena = (d) => DIEN[new Date(d).getDay()];
export const dienomis = (n) => (n <= 1 ? 'rytoj' : n < 14 ? `po ${kiek(n, 'dienos', 'dienų', 'dienų')}` : n < 60 ? `po ${kiek(Math.round(n / 7), 'savaitės', 'savaičių', 'savaičių')}` : `po ${kiek(Math.round(n / 30), 'mėnesio', 'mėnesių', 'mėnesių')}`);

/** Pasakom ekrano skaitytuvui. Vieta puslapyje nuolatinė: naujai įdėtų pranešimų dalis skaitytuvų neperskaito. */
export function pranesk(t) {
  let e = document.getElementById('balsas');
  if (!e) { e = h('div', { id: 'balsas', class: 'sr', role: 'status', 'aria-live': 'polite' }); document.body.append(e); }
  e.textContent = ''; setTimeout(() => { e.textContent = t.replaceAll('**', '').replace(/(^|\s)_([^_]+)_/g, '$1$2'); }, 80);
}

/** Data su metais: „2026 m. gruodžio 28 d.“ */
export const dataM = (x) => `${new Date(x).getFullYear()} m. ${data(x)}`;

/** Ar tai pirmas ekranas po (per)krovimo: tik tada krizės kortelė tęsiama nuo to paties žingsnio. */
export const krauta = { ka: true };
globalThis.addEventListener?.('hashchange', () => { krauta.ka = false; }, { once: true });
