// Dalykai, kuriuos gali daryti, o ne skaityti: raštai, gaivinimo ritmas, pratybos.
import { h, pikt } from '../ui.js';
import { rastasPo } from '../../turinys/rastai.js';

export const IRANKIAI = {
  rankoms: { v: 'Rankoms', t: 'Penki išbandymai, kuriuos darai be telefono', sritys: ['pagalba', 'krize', 'igudziai'], po: ['pagalba-7', 'igudziai-2', 'krize-3', 'krize-5'], zodziai: 'išbandymas praktika šoninė padėtis ventilis krepšys radijas' },
  rastai: { v: 'Raštai', t: 'Gatavi laiškai darbdaviui, šeimininkui, savivaldybei, parduotuvei', sritys: ['teises', 'pinigai'], zodziai: 'raštas laiškas prašymas skundas šablonas' },
  ritmas: { v: 'Gaivinimo ritmas', t: 'Paspausk 30 kartų į taktą', sritys: ['pagalba', 'igudziai'], po: ['pagalba-1'], zodziai: 'gaivinti metronomas širdies masažas treniruoklis' },
  seima: { v: 'Šeimos planas', t: 'Kur susitinkam, kas paima vaiką, kas neša krepšį', sritys: ['krize'], po: ['krize-1'], zodziai: 'šeima vaikas vaikai mokykla darželis susitikti planas evakuacija' },
  pratybos: { v: 'Pratybos', t: 'Per kiek laiko visi atsidursit saugioje vietoje?', sritys: ['krize'], po: ['krize-2', 'krize-7'], zodziai: 'šeimos pratybos slėptis repeticija' },
};
const nuoroda = (href, v, t, kort) => h('a', { class: `i-iranki ${kort ? 'kort' : ''}`, href }, h('span', h('b', v), h('br'), h('span', { class: 'maza' }, t)), pikt('pirmyn'));
export const irankiai = (sritis) => Object.entries(IRANKIAI).filter(([, x]) => !sritis || x.sritys.includes(sritis)).map(([k, x]) => nuoroda(`#/${k}`, x.v, x.t, true));

/** Nuoroda pamokos ar situacijos gale. */
export function irankisPo(id, pabaiga) {
  const r = rastasPo(id, pabaiga); if (r) return nuoroda(`#/rastai/${r.id}`, 'Gatavas raštas', r.v);
  const [k, x] = Object.entries(IRANKIAI).find(([, y]) => y.po?.includes(id)) ?? [];
  return k ? nuoroda(`#/${k}`, x.v, x.t) : null;
}
