// „Vienas dalykas šiandienai“: būsena b.darbai[pamokosId] = { kada, b: 'vakare'|'padaryta'|'ne', klausta? }.
import { dienosPradzia } from './kartojimas.js';

const DIENA = 86400000;
export const dienuSkirtumas = (kada, dabar) => Math.round((dienosPradzia(dabar) - dienosPradzia(kada)) / DIENA);

/**
 * Ką rodyti „Šiandien“ ekrane.
 * Tą pačią dieną – priminimas, kol padaryta ar atmesta. Vėliau – vienas klausimas „Ar pavyko?“, ir daugiau nebezyziam.
 * Senesnių nei savaitė nebeklausiam: niekas nebeprisimena.
 */
export function darbaiRodyti(darbai, pamokos, dabar) {
  return Object.entries(darbai).flatMap(([id, d]) => {
    const p = pamokos.find((x) => x.id === id), n = dienuSkirtumas(d.kada, dabar);
    if (!p?.siandien || d.b !== 'vakare') return [];
    if (n <= 0) return [{ p, d, rusis: 'vakare' }];
    return n <= 7 && !d.klausta ? [{ p, d, rusis: 'klausimas' }] : [];
  }).sort((a, b) => b.d.kada - a.d.kada);
}
