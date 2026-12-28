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

/** Lauko reikšmė: įrašyta, apskaičiuota arba nieko. */
export const reiksme = (l, r, siandien) => {
  const x = (r[l.k] ?? '').trim();
  if (l.data) return arData(x) ? x : l.data.dienos || l.data.darbo ? pridek(siandien, l.data) : '';
  return l.skaicius ? x.replace(/\s*(€|eur\w*)\.?$/i, '') : x;
};

/** Raštas gabalais: [{ t, tuscia? }]. Tuščias laukas lieka matomas, kad niekas neišsiųstų pusės rašto. */
export function gabalai(rastas, r, siandien) {
  const g = rastas.t.split(/(\{\w+\})/).filter(Boolean).map((d) => {
    const k = /^\{(\w+)\}$/.exec(d)?.[1];
    if (!k) return { t: d };
    if (k === 'ar') return { t: r[rastas.ar.k] === 'taip' ? rastas.ar.t : '' };
    const l = rastas.laukai.find((x) => x.k === k), v = reiksme(l, r, siandien);
    return v ? { t: l.data ? zodziais(v) : v.replace(/\s+/g, ' '), laukas: k } : { t: `[įrašyk ${l.tuscia}]`, laukas: k, tuscia: true };
  }).filter((x) => x.t);
  // Šalia šablono taško nereikia antro: nei po „d.“, nei kai žmogus savo sakinį baigė pats.
  g.forEach((x, i) => { if (x.laukas && !x.tuscia && g[i + 1]?.t.startsWith('.')) x.t = x.t.replace(/[.]+$/, ''); });
  return g;
}
export const tekstu = (rastas, r, siandien) => gabalai(rastas, r, siandien).map((x) => x.t).join('');
export const trukstaLauku = (rastas, r, siandien) => rastas.laukai.filter((l) => !reiksme(l, r, siandien));

/** Terminas pagal įrašytą datą: null, kol jos nėra. */
export function terminas(rastas, r, siandien) {
  const t = rastas.terminas;
  if (!t || !arData(r[t.nuo])) return null;
  const iki = pridek(r[t.nuo], t);
  return { iki, praejo: iki < siandien, t: iki < siandien ? t.praejo : `${t.spek(zodziais(iki))}` };
}
