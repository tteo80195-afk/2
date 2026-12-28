// Krizių kortelės su šaltiniais. Atskirai nuo pamokų, kad kortelė atsidarytų greitai ir lėtu ryšiu.
import { korteles } from './korteles.js';
import { SALTINIAI } from './saltiniai.js';
export const kortelesKrizei = korteles.map((k) => ({ ...k, saltiniai: k.s.map((x) => SALTINIAI[x]) }));
const zem = new Map(kortelesKrizei.map((k) => [k.id, k]));
export const kortelePagal = (id) => zem.get(id);
