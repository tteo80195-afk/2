// Išskirstyto kartojimo variklis.
// Remiasi FSRS v4 formulėmis: kiekvienai kortelei sekam stabilumą S (per kiek dienų
// tikimybė prisiminti nukrenta iki 90 %) ir sunkumą D (1 lengva … 10 sunku).
// Klausiam tada, kai tikimybė prisiminti pasiekia 90 %, t. y. po S dienų.

const W = [0.4, 0.6, 2.4, 5.8, 4.93, 0.94, 0.86, 0.01, 1.49, 0.14, 0.94, 2.18, 0.05, 0.34, 1.26, 0.29, 2.61];
export const DIENA = 86400000;
export const KLYDAU = 1, SPEJAU = 2, PRISIMINIAU = 3, LENGVA = 4;
export const MAX_DIENU = 365;

const riba = (x, a, b) => Math.min(b, Math.max(a, x));

/** Tikimybė prisiminti po `dienu` dienų, kai stabilumas `S`. */
export function tikimybe(dienu, S) {
  return 1 / (1 + Math.max(0, dienu) / (9 * S));
}

const pradinisD = (g) => riba(W[4] - (g - 3) * W[5], 1, 10);

/** Vietinės dienos pradžia, kad „rytoj“ reikštų rytoj, o ne „po 24 val.“. Diena prasideda 4 val. ryto. */
export function dienosPradzia(ms) {
  const d = new Date(ms);
  if (d.getHours() < 4) d.setDate(d.getDate() - 1); // ne „minus 4 val.“: laikrodžio persukimo naktį tai klystų
  d.setHours(4, 0, 0, 0);
  return d.getTime();
}

export function pridekDienu(ms, n) {
  const d = new Date(dienosPradzia(ms));
  d.setDate(d.getDate() + n);
  return d.getTime();
}

/** Kiek pilnų kalendorinių dienų tarp dviejų laikų (atsparu vasaros laikui). */
export function dienuTarp(a, b) {
  return Math.round((dienosPradzia(b) - dienosPradzia(a)) / DIENA);
}

/** Nauja kortelė iš ką tik baigtos pamokos: pirmas pakartojimas rytoj. */
export function nauja(dabar) {
  return { S: 1, D: pradinisD(3), paskut: dabar, kitas: pridekDienu(dabar, 1), kartai: 0, klaidos: 0 };
}

/** Grąžina naują kortelės būseną po atsakymo. Senos nekeičia. */
export function ivertink(kortele, g, dabar) {
  if (![1, 2, 3, 4].includes(g)) throw new RangeError('Įvertis turi būti 1–4');
  const praejo = Math.max(0, dienuTarp(kortele.paskut, dabar));
  let { S, D } = kortele;
  const R = tikimybe(praejo, S);
  if (kortele.kartai === 0) {
    // Pirmas tikras bandymas: pradinis stabilumas pagal atsakymą.
    S = Math.max(W[g - 1], g === KLYDAU ? 0 : S);
    D = pradinisD(g);
  } else {
    if (g === KLYDAU) {
      S = Math.min(S, W[11] * D ** -W[12] * ((S + 1) ** W[13] - 1) * Math.exp(W[14] * (1 - R)));
    } else {
      const daugiklis = (g === SPEJAU ? W[15] : 1) * (g === LENGVA ? W[16] : 1);
      S *= 1 + Math.exp(W[8]) * (11 - D) * S ** -W[9] * (Math.exp(W[10] * (1 - R)) - 1) * daugiklis;
    }
    D = riba(W[7] * pradinisD(3) + (1 - W[7]) * (D - W[6] * (g - 3)), 1, 10);
  }
  S = riba(S, 0.1, MAX_DIENU);
  const po = g === KLYDAU ? 1 : riba(Math.round(S), 1, MAX_DIENU);
  return {
    S: +S.toFixed(3), D: +D.toFixed(3), paskut: dabar, kitas: pridekDienu(dabar, po),
    kartai: kortele.kartai + 1, pamirsta: g === KLYDAU, klaidos: kortele.klaidos + (g === KLYDAU ? 1 : 0),
  };
}

/**
 * Ar klausti be variantų? Pažinti teisingą eilutę lengviau nei prisiminti, tad nuo trečio karto variantų neberodom,
 * o krizių ir pirmosios pagalbos klausimams – jau nuo antro. Suklydai – kitą kartą variantai grįžta.
 */
export const beVariantu = (k, sritis, visada = false) => !visada && !k.pamirsta && k.kartai >= (['pagalba', 'krize'].includes(sritis) ? 1 : 2);

/** Kortelės, kurių laikas atėjo: pirmos tos, kurias labiausiai rizikuoji pamiršti. */
export function laikasKartoti(korteles, dabar, max = Infinity) {
  return Object.entries(korteles)
    .filter(([, k]) => k.kitas <= dabar)
    .sort(([, a], [, b]) =>
      tikimybe(dienuTarp(a.paskut, dabar), a.S) - tikimybe(dienuTarp(b.paskut, dabar), b.S) || a.kitas - b.kitas)
    .slice(0, max)
    .map(([id]) => id);
}

/** Vidutinė tikimybė prisiminti dabar (0…1) arba null, jei kortelių nėra. */
export function atmintis(sarasas, dabar) {
  if (!sarasas.length) return null;
  return sarasas.reduce((s, k) => s + (k.pamirsta && dienuTarp(k.paskut, dabar) === 0 ? 0 : tikimybe(dienuTarp(k.paskut, dabar), k.S)), 0) / sarasas.length;
}

/** Kiek kortelių ateina kiekvieną iš artimiausių `n` dienų (vėluojančios priskiriamos šiandienai). */
export function prognoze(korteles, dabar, n = 7) {
  const kiek = Array(n).fill(0);
  for (const k of Object.values(korteles)) {
    const d = Math.max(0, dienuTarp(dabar, k.kitas));
    if (d < n) kiek[d]++;
  }
  return kiek;
}
