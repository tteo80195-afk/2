// Gaivinimo ritmas: iš paspaudimų laikų – tempas ir pataikymai. ERC: 100–120 paspaudimų per minutę.
export const NUO = 100, IKI = 120, KIEK = 30;
const PAKLAIDA = 0.5; // 120,3 per minutę dar yra 120
export const vertink = (t) => (t < NUO - PAKLAIDA ? 'letai' : t > IKI + PAKLAIDA ? 'greitai' : 'gerai');
const tempas = (l) => (l.length < 2 ? null : 60000 * (l.length - 1) / (l.at(-1) - l[0]));

/** Paskutinių kelių paspaudimų tempas: vienas suklydimas dar nieko nereiškia. */
export const dabartinis = (laikai) => tempas(laikai.slice(-5));

/** Viso bandymo rezultatas. Tarpų vienu mažiau nei paspaudimų. */
export function rezultatas(laikai) {
  const tarpai = laikai.slice(1).map((t, i) => 60000 / (t - laikai[i])), v = Math.round(tempas(laikai));
  const pataike = tarpai.filter((t) => vertink(t) === 'gerai').length, kaip = vertink(v);
  return { tempas: v, kaip: kaip === 'gerai' && pataike < tarpai.length / 2 ? 'netolygu' : kaip, pataike, is: tarpai.length };
}
/** Ar naujas bandymas geresnis: daugiau pataikymų, paskui be garso, paskui arčiau 110. */
export function geresnis(n, s) {
  if (!s) return true;
  return n.pataike - s.pataike || Number(Boolean(n.be)) - Number(Boolean(s.be)) || Math.abs(s.tempas - 110) - Math.abs(n.tempas - 110);
}
