// Visas turinys vienoje vietoje: prideda sritį ir šaltinius, kad ekranams nereikėtų galvoti.
import * as pagalba from './pagalba.js';
import * as krize from './krize.js';
import * as teises from './teises.js';
import * as pinigai from './pinigai.js';
import * as mastymas from './mastymas.js';
import * as kunas from './kunas.js';
import * as igudziai from './igudziai.js';
import * as antra from './situacijos1.js';
import { SALTINIAI } from './saltiniai.js';
import { issukiai } from './issukiai.js';
import { korteles } from './korteles.js';
import { TESTAS } from './testas.js';

const SRITYS = { pagalba, krize, teises, pinigai, mastymas, kunas, igudziai };
const papildyk = (raktas) => Object.entries(SRITYS).flatMap(([sritis, m]) => [...m[raktas], ...(raktas === 'situacijos' ? antra[sritis] : [])].map((x) => {
  const s = x.s ?? m.pamokos.find((p) => p.id === x.pamoka)?.s ?? [];
  return { ...x, sritis, saltiniai: s.map((k) => SALTINIAI[k]) };
}));

export const pamokos = papildyk('pamokos');
export const situacijos = papildyk('situacijos');
export const kortelesKrizei = korteles.map((k) => ({ ...k, saltiniai: k.s.map((x) => SALTINIAI[x]) }));
export { issukiai, TESTAS, SALTINIAI };

const pagal = (sar) => { const m = new Map(sar.map((x) => [x.id, x])); return (id) => m.get(id); };
export const pamokaPagal = pagal(pamokos);
export const situacijaPagal = pagal(situacijos);
export const kortelePagal = pagal(kortelesKrizei);
export const issukisPagal = pagal(issukiai);
/** „pagalba-1.0“ → { k: klausimas, pamoka } */
export const klausimasPagal = (id) => {
  const [p, n] = String(id).split('.'), pamoka = pamokaPagal(p), k = pamoka?.klausimai[Number(n)];
  return k && { k, pamoka };
};
