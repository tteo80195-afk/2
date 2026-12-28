// Raštų variklis: datos ir laukų įstatymas. Be naršyklės, kad būtų lengva tikrinti.
const MEN = ['sausio', 'vasario', 'kovo', 'balandžio', 'gegužės', 'birželio', 'liepos', 'rugpjūčio', 'rugsėjo', 'spalio', 'lapkričio', 'gruodžio'];
export const MENESIAI = ['sausį', 'vasarį', 'kovą', 'balandį', 'gegužę', 'birželį', 'liepą', 'rugpjūtį', 'rugsėjį', 'spalį', 'lapkritį', 'gruodį'];

// Dienas skaičiuojam vidurdienį: laikrodžio persukimas tada nieko nepastumia.
const vid = (iso) => { const [m, n, d] = iso.split('-').map(Number); return new Date(m, n - 1, d, 12); };
export const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export const arData = (t) => /^\d{4}-\d\d-\d\d$/.test(t ?? '') && iso(vid(t)) === t;
export const zodziais = (t) => { const d = vid(t); return `${d.getFullYear()} m. ${MEN[d.getMonth()]} ${d.getDate()} d.`; };

/** Velykų sekmadienis (Grigaliaus kalendorius). */
export function velykos(m) {
  const a = m % 19, b = Math.floor(m / 100), c = m % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, n = Math.floor((a + 11 * h + 22 * l) / 451), x = h + l - 7 * n + 114;
  return new Date(m, Math.floor(x / 31) - 1, (x % 31) + 1, 12);
}
const SVENTES = new Set(['01-01', '02-16', '03-11', '05-01', '06-24', '07-06', '08-15', '11-01', '11-02', '12-24', '12-25', '12-26']);
export function darboDiena(d) {
  if (d.getDay() === 0 || d.getDay() === 6 || SVENTES.has(iso(d).slice(5))) return false;
  const p = velykos(d.getFullYear()); p.setDate(p.getDate() + 1);
  return iso(p) !== iso(d);
}
export function pridek(t, { dienos = 0, darbo = 0 }) {
  const d = vid(t);
  d.setDate(d.getDate() + dienos);
  while (darbo > 0) { d.setDate(d.getDate() + 1); if (darboDiena(d)) darbo--; }
  return iso(d);
}

const VARD = ['sausis', 'vasaris', 'kovas', 'balandis', 'gegužė', 'birželis', 'liepa', 'rugpjūtis', 'rugsėjis', 'spalis', 'lapkritis', 'gruodis'];
/** Žmogus rašo kaip moka, o raštas turi likti raštu: „1250 eurų“, „Lapkritis“, „nr. 55“, „Neveikia žibintai!“. */
function sutvarkytas(l, x) {
  if (l.skaicius) x = x.replace(/^€\s*/, '').replace(/\s*(€|eur\p{L}*)\.?$/iu, '');
  if (l.menesiai) { x = x.toLowerCase(); const i = VARD.indexOf(x); if (i >= 0) x = MENESIAI[i]; }
  if (l.nr) x = x.replace(/^(nr|numeris)\b\.?\s*/i, '');
  if (l.be) x = x.replace(/[„“”"]/g, '');
  if (l.ilgas) x = x.replace(/[\s.!?]+$/, '');
  if (l.mazaja && /^\p{Lu}\p{Ll}/u.test(x)) x = x[0].toLowerCase() + x.slice(1);
  return x;
}
/** Kas lauke negerai – žmogaus žodžiais. Null, jei viskas tvarkoj arba dar tuščia. */
export function klaida(l, r, siandien) {
  const x = (r[l.k] ?? '').trim(); if (!x) return null;
  if (l.skaicius) { const n = Number(sutvarkytas(l, x).replace(/\s/g, '').replace(',', '.')); return n > 0 ? null : 'Čia reikia skaičiaus, pvz., 1250.'; }
  if (l.data && arData(x)) { const ateis = l.data.dienos || l.data.darbo; if (!ateis && x > siandien) return 'Ši data dar neatėjo. Patikrink metus.'; if (ateis && x < siandien) return 'Ši data jau praėjo. Duok bent kelias darbo dienas.'; }
  return null;
}

/** Lauko reikšmė: įrašyta, apskaičiuota arba nieko. */
export const reiksme = (l, r, siandien) => {
  const x = (r[l.k] ?? '').trim();
  if (l.data) return arData(x) && !klaida(l, r, siandien) ? x : l.data.dienos || l.data.darbo ? pridek(siandien, l.data) : '';
  return klaida(l, r, siandien) ? '' : sutvarkytas(l, x);
};

/** Raštas gabalais: [{ t, tuscia? }]. Tuščias laukas lieka matomas, kad niekas neišsiųstų pusės rašto. */
export function gabalai(rastas, r, siandien) {
  const g = rastas.t.split(/(\{\w+\})/).filter(Boolean).map((d) => {
    const k = /^\{(\w+)\}$/.exec(d)?.[1];
    if (!k) return { t: d };
    if (k === 'ar') return { t: r[rastas.ar.k] === 'taip' ? rastas.ar.t : '' };
    const l = rastas.laukai.find((x) => x.k === k), v = reiksme(l, r, siandien);
    if (l.apgaubk) return { t: v ? l.apgaubk[0] + v + l.apgaubk[1] : '', laukas: k };
    return v ? { t: l.data ? zodziais(v) : v.replace(/\s+/g, ' '), laukas: k } : { t: `[įrašyk ${l.tuscia}]`, laukas: k, tuscia: true };
  }).filter((x) => x.t);
  // Šalia šablono taško nereikia antro: nei po „d.“, nei kai žmogus savo sakinį baigė pats.
  g.forEach((x, i) => { if (x.laukas && !x.tuscia && g[i + 1]?.t.startsWith('.')) x.t = x.t.replace(/[.]+$/, ''); });
  return g;
}
export const tekstu = (rastas, r, siandien) => gabalai(rastas, r, siandien).map((x) => x.t).join('');
export const trukstaLauku = (rastas, r, siandien) => rastas.laukai.filter((l) => !l.apgaubk && !reiksme(l, r, siandien));

/** Terminas pagal įrašytą datą: null, kol jos nėra. */
export function terminas(rastas, r, siandien) {
  const t = rastas.terminas;
  if (!t || !arData(r[t.nuo])) return null;
  const iki = pridek(r[t.nuo], t);
  // Paskutinė diena – savaitgalis ar šventė? ES taisyklė (Reglamentas 1182/71) terminą pratęsia iki kitos darbo dienos. Rodom ankstesnę, bet durų neuždarom.
  let gale = iki; while (!darboDiena(vid(gale))) gale = pridek(gale, { dienos: 1 });
  const praejo = gale < siandien;
  return { iki, praejo, t: praejo ? t.praejo : `${t.spek(zodziais(iki))}` };
}
