// Ką pirmas ekranas sako šiandien. Tas pats sakinys grįžta tik po savaitės.
import { APIE, SVEIKINIMAI } from '../turinys/apie.js';
import { dienosPradzia, dienuTarp, DIENA } from './kartojimas.js';

const dienosNr = (ms) => { const d = new Date(dienosPradzia(ms)); return Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / DIENA); };
const isEiles = (sar, dabar) => sar[dienosNr(dabar) % sar.length];
export const metas = (v) => (v < 5 ? 'naktis' : v < 11 ? 'rytas' : v < 18 ? 'diena' : 'vakaras');

export function sveikinimas(busena, dp, dabar) {
  const v = new Date(dabar).getHours();
  if (!Object.keys(busena.baigtos).length) return busena.pradeta?.i > 0 ? 'Tęsiam nuo tos vietos.' : 'Na, pradedam.';
  const pamoka = dp.pamoka.atlikta || !dp.pamoka.id, situacija = dp.situacija.atlikta || !dp.situacija.id;
  if (pamoka && situacija && !dp.kartojimas.kiek) return isEiles(v >= 21 || v < 5 ? SVEIKINIMAI.baigtaVelai : SVEIKINIMAI.baigta, dabar);
  if (dp.grizta && dp.kartojimas.kiek) return 'Seniai nesimatėm.';
  return isEiles(SVEIKINIMAI[metas(v)], dabar);
}

/** Vienam klausimui – apie 25 sekundes: perskaityti, pagalvoti, paspausti. */
export const kartojimoMin = (n) => Math.max(1, Math.ceil(n * 25 / 60));

const KADA = [[1, 'Vakar'], [2, 'Užvakar'], [6, 'Prieš kelias dienas'], [10, 'Prieš savaitę'], [45, 'Prieš kelias savaites'], [Infinity, 'Seniai']];
const SABLONAI = [
  (k, a) => `${k} šnekėjom apie ${a}. Pažiūrėkim, kas liko.`,
  (k, a) => `${k} buvo apie ${a}. Galva jau tikrina, ar to dar reikia.`,
  (k, a) => `Pameni, ${k.toLowerCase()} šnekėjom apie ${a}? Patikrinam.`,
  (k, a) => `${k} – apie ${a}. Kol dar neišgaravo.`,
  (k, a) => `Grįžtam prie to, ką ${k.toLowerCase()} matei apie ${a}.`,
];
/** @param {string} pamoka  pirmo klausimo pamokos ID */
export function kartojimoTekstas(busena, dp, pamoka, dabar) {
  const n = dp.kartojimas.kiek, dar = n > 1 ? ` Iš viso klausimų: ${n}.` : ' Vienas klausimas, ir viskas.';
  if (dp.grizta) return `Pradedam nuo lengvo: ${n > 1 ? `tik ${n} klausimai` : 'vienas klausimas'}. Kita palauks.`;
  const d = Math.max(1, dienuTarp(busena.korteles[dp.kartojimas.pirma].paskut, dabar));
  return isEiles(SABLONAI, dabar)(KADA.find(([r]) => d <= r)[1], APIE[pamoka]) + dar;
}
