// Visi duomenys gyvena tik šiame įrenginyje (localStorage). Niekur nesiunčiam.
import { nauja, ivertink, dienosPradzia } from './kartojimas.js';
import { pertrauka, PERTRAUKA } from './planas.js';

const RAKTAS = 'atrama.v1';
export const tuscia = () => ({
  versija: 1, pradzia: null, testas: null, eile: [], planas: [], baigtos: {}, situacijos: {}, korteles: {},
  kartota: null, issukis: null, issukiai: [], dienos: {}, mano: {}, darbai: {}, grizo: null, pradeta: null, rastai: {}, ritmas: null, pratybos: [], rankos: {}, kelias: null, irodymas: null, kopija: null, paaiskinta: {}, juodr: {}, nustatymai: { tema: 'auto', sriftas: 'vidutinis', variantai: 'pagal' },
});

const arObjektas = (x) => x !== null && typeof x === 'object' && !Array.isArray(x);

/** Patikrina ir sutvarko įkeltus duomenis. Meta klaidą, jei tai ne mūsų failas. */
export function sutvarkyk(x) {
  if (!arObjektas(x) || x.versija !== 1) throw new Error('Tai ne „Atramos“ atsarginė kopija.');
  const t = tuscia(), r = { ...x, ...t }; // ko ši versija nepažįsta, to netrina: kitame skirtuke gali veikti naujesnė
  for (const k of Object.keys(t)) {
    if (x[k] === undefined || x[k] === null) continue;
    const tinka = Array.isArray(t[k]) ? Array.isArray(x[k]) : arObjektas(t[k]) ? arObjektas(x[k]) : true;
    if (tinka) r[k] = x[k];
  }
  r.nustatymai = { ...t.nustatymai, ...r.nustatymai };
  const geri = (k) => arObjektas(k) && ['S', 'D', 'paskut', 'kitas', 'kartai', 'klaidos'].every((f) => Number.isFinite(k[f])) && k.S > 0;
  r.korteles = Object.fromEntries(Object.entries(r.korteles).filter(([, k]) => geri(k)));
  for (const k of ['baigtos', 'situacijos']) {
    r[k] = Object.fromEntries(Object.entries(r[k]).filter(([, b]) => arObjektas(b) && Number.isFinite(b.kada)));
  }
  r.dienos = Object.fromEntries(Object.entries(r.dienos).filter(([, s]) => Number.isFinite(s)));
  r.mano = Object.fromEntries(Object.entries(r.mano).filter(([, t]) => typeof t === 'string').map(([k, t]) => [k, t.slice(0, 200)]));
  r.darbai = Object.fromEntries(Object.entries(r.darbai).filter(([, d]) => arObjektas(d) && Number.isFinite(d.kada) && ['vakare', 'padaryta', 'ne'].includes(d.b)));
  if (!(arObjektas(r.pradeta) && typeof r.pradeta.id === 'string' && Number.isInteger(r.pradeta.i) && Number.isFinite(r.pradeta.kada))) r.pradeta = null;
  r.rastai = Object.fromEntries(Object.entries(r.rastai).filter(([, x]) => arObjektas(x)).map(([k, x]) => [k, Object.fromEntries(Object.entries(x).filter(([, t]) => typeof t === 'string').map(([l, t]) => [l, t.slice(0, 600)]))]));
  if (!(arObjektas(r.ritmas) && ['tempas', 'pataike', 'kada'].every((f) => Number.isFinite(r.ritmas[f])))) r.ritmas = null;
  r.pratybos = r.pratybos.filter((x) => arObjektas(x) && Number.isFinite(x.kada) && Number.isFinite(x.sek));
  r.rankos = Object.fromEntries(Object.entries(r.rankos).map(([k, l]) => [k, Array.isArray(l) ? l.filter((x) => arObjektas(x) && Number.isFinite(x.kada) && Number.isFinite(x.sek) && Array.isArray(x.ne)) : []]).filter(([, l]) => l.length));
  if (typeof r.kelias !== 'string') r.kelias = null;
  if (!(arObjektas(r.irodymas) && Number.isFinite(r.irodymas.kada) && arObjektas(r.irodymas.atsakymai))) r.irodymas = null;
  if (!(arObjektas(r.kopija) && Number.isFinite(r.kopija.kada))) r.kopija = null;
  r.paaiskinta = Object.fromEntries(Object.entries(r.paaiskinta).filter(([, x]) => arObjektas(x) && Number.isFinite(x.kada) && Array.isArray(x.ats) && x.ats.every((a) => arObjektas(a) && typeof a.t === 'string' && Array.isArray(a.m))));
  // Juodraščiai: pradinis testas, savaitės įrodymas ir „paaiškink draugui“, palikti pusiaukelėje.
  const atsOk = (x) => arObjektas(x) && Object.values(x).every((a) => ['gerai', 'klaida', 'nezinau'].includes(a));
  if (r.irodymas && !atsOk(r.irodymas.atsakymai)) r.irodymas = null;
  r.juodr = Object.fromEntries(Object.entries(r.juodr).filter(([k, x]) => (k.startsWith('pd-') ? Array.isArray(x) && x.every((a) => arObjektas(a) && typeof a.t === 'string' && Array.isArray(a.m)) : k === 'testas' ? arObjektas(x) && atsOk(x.ats) && Array.isArray(x.aktualu) : k === 'irodymas' && atsOk(x))));
  r.planas = r.planas.filter((s) => typeof s === 'string');
  r.eile = r.eile.filter((s) => typeof s === 'string');
  r.issukiai = r.issukiai.filter((i) => arObjektas(i) && typeof i.id === 'string' && Number.isFinite(i.kada));
  return r;
}

let saugykla = null;
try { saugykla = globalThis.localStorage ?? null; saugykla?.getItem(RAKTAS); } catch { saugykla = null; }

export let b = ikelk();
export let saugoma = Boolean(saugykla);

function ikelk() {
  try {
    const t = saugykla?.getItem(RAKTAS);
    return t ? sutvarkyk(JSON.parse(t)) : tuscia();
  } catch { return tuscia(); }
}

export function issaugok() {
  try { saugykla?.setItem(RAKTAS, JSON.stringify(b)); saugoma = Boolean(saugykla); } catch { saugoma = false; }
}

/** Kitas skirtukas pakeitė duomenis – perskaitom iš naujo, kad neperrašytume senais. */
export function klausykKitu(fn) {
  globalThis.addEventListener?.('storage', (e) => { if (e.key === RAKTAS || e.key === null) { b = ikelk(); fn(); } });
}

export function pakeisk(nauji) { b = nauji; issaugok(); }
export function istrinkViska() { b = tuscia(); try { saugykla?.removeItem(RAKTAS); } catch { /* nėra ko trinti */ } }

const raktasDienai = (ms) => { const d = new Date(dienosPradzia(ms)); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
export function pridekLaiko(sek, dabar = Date.now()) {
  if (!(sek > 0)) return;
  const k = raktasDienai(dabar);
  b.dienos[k] = Math.round((b.dienos[k] ?? 0) + sek);
}

/** Prisimenam dieną, kai grįžta po pertraukos: tą dieną krūvis mažesnis. */
const grizk = (dabar) => { if (pertrauka(b, dabar) >= PERTRAUKA) b.grizo = dabar; };

/** Kurį žingsnį žmogus paliko vidury pamokos (0 – niekur). Po dviejų savaičių pradedam iš naujo. */
export const pradetaPamoka = (id, dabar = Date.now()) => (b.pradeta?.id === id && b.pradeta.i > 0 && dabar - b.pradeta.kada < 14 * 86400000 ? b.pradeta.i : 0);
export function zymekZingsni(id, i, dabar = Date.now()) { b.pradeta = i > 0 ? { id, i, kada: dabar } : b.pradeta?.id === id ? null : b.pradeta; issaugok(); }

export function baikPamoka(p, dabar = Date.now()) {
  grizk(dabar); b.pradeta = null;
  const buvo = b.baigtos[p.id];
  b.baigtos[p.id] = { kada: dabar, kartai: (buvo?.kartai ?? 0) + 1 };
  p.klausimai.forEach((_, i) => { b.korteles[`${p.id}.${i}`] ??= nauja(dabar); });
  issaugok();
}

export function atsakyk(id, g, dabar = Date.now()) {
  grizk(dabar);
  b.korteles[id] = ivertink(b.korteles[id] ?? nauja(dabar), g, dabar);
  b.kartota = dabar;
  issaugok();
}

export function baikSituacija(id, pabaiga, dabar = Date.now(), mazgas = null) {
  grizk(dabar);
  const buvo = b.situacijos[id], rasta = [...new Set([...(Array.isArray(buvo?.rasta) ? buvo.rasta : []), ...(mazgas ? [mazgas] : [])])];
  b.situacijos[id] = { kada: dabar, pabaiga, kartai: (buvo?.kartai ?? 0) + 1, rasta };
  issaugok();
}

/** „Vienas dalykas šiandienai“: 'vakare' – primink, 'padaryta', 'ne' – atmesta. */
export function pazymekDarba(id, kas, dabar = Date.now()) {
  b.darbai[id] = { kada: dabar, b: kas };
  issaugok();
}
export function klaustaApieDarba(id, dabar = Date.now()) {
  if (b.darbai[id]) { b.darbai[id].klausta = dabar; issaugok(); }
}
