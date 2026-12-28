// Krizių kortelės su šaltiniais. Atskirai nuo pamokų, kad kortelė atsidarytų greitai ir lėtu ryšiu.
import { korteles } from './korteles.js';
import { SALTINIAI } from './saltiniai.js';
// Kortelė vien iš šakų (vaiko gaivinimas): bendro žingsnių sąrašo nėra, spaudoje ir „Visi žingsniai“ šakos rodomos atskirai.
// `paslepta` – kortelė nesutampa su šaltiniu: kol nepataisyta, žmogus jos nemato.
export const kortelesKrizei = korteles.filter((k) => !k.paslepta).map((k) => ({ ...k, ...(!k.z && { z: k.sakos.v.flatMap((x) => x.z), atskirai: k.sakos.v }), saltiniai: k.s.map((x) => SALTINIAI[x]) }));
const zem = new Map(kortelesKrizei.map((k) => [k.id, k]));
export const kortelePagal = (id) => zem.get(id);
