import { g, lin, plot, ap, st, sirdis, moneta, T, B, kryzius } from './piesiniai/pagrindas.js';

export const SRITYS = {
  pagalba: { v: 'Pirmoji pagalba', trumpai: 'Pagalba', apie: 'Kol greitoji važiuoja, esi tu.', z: () => kryzius(0, 0, 1.15, B) },
  krize: { v: 'Karas ir krizė', trumpai: 'Krizė', apie: 'Sirena, šviesos nėra, reikia išvykti. Ką darai?', z: () => plot('M-16 8Q-16 -18 0 -18Q16 -18 16 8Z', B) + lin('M-22 9H22') + lin('M-24 -14l-5 -4M24 -14l5 -4M0 -25v-5') },
  teises: { v: 'Mano teisės', trumpai: 'Teisės', apie: 'Policija, darbas, nuoma ir kas ką valdo.', z: () => plot('M-15 -20H9L17 -12V20H-15Z', B) + lin('M-8 -6H9M-8 2H9M-8 10H3', { st: 3 }) },
  pinigai: { v: 'Pinigai', trumpai: 'Pinigai', apie: 'Kad jie dirbtų tau, o ne atvirkščiai.', z: () => moneta(0, 0, 19) },
  mastymas: { v: 'Mąstymas ir ginčai', trumpai: 'Mąstymas', apie: 'Kaip tave spaudžia ir kaip nepasiduoti.', z: () => plot('M-20 -16H20V8H2L-8 19V8H-20Z', B) + lin('M-5 -8Q0 -14 5 -8Q5 -4 0 -2M0 2.5v.5', { st: 3 }) },
  kunas: { v: 'Mano kūnas', trumpai: 'Kūnas', apie: 'Kas ten viduje dirba, kol tu skaitai.', z: () => sirdis(0, 0, 0.72, B, '') },
  igudziai: { v: 'Praktiniai įgūdžiai', trumpai: 'Įgūdžiai', apie: 'Saugikliai, vamzdžiai, ratai ir gaisrai.', z: () => g(plot('M-4 -4L-16 -16Q-22 -8 -15 -1Q-10 3 -4 1L10 17Q15 20 18 16Q20 12 16 9L1 -4Q3 -11 -2 -16Q-7 -20 -13 -19L-6 -10Z', B), { x: 0, y: 0 }) },
};
export const SRICIU_ID = Object.keys(SRITYS);
export const srZenklas = (id, dydis = 44) =>
  `<svg class="srz" width="${dydis}" height="${dydis}" viewBox="-34 -34 68 68" aria-hidden="true" fill="none" stroke="${T}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">${SRITYS[id].z()}</svg>`;
