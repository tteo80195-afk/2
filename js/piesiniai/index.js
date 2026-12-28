// Piešinių sąrašas. Trūkstamas vardas nesugriauna ekrano, bet testas jį pagauna.
import { pies, g, zvaigzdute } from './pagrindas.js';
import pagalba from './pagalba.js';
import krize from './krize.js';
import teises from './teises.js';
import pinigai from './pinigai.js';
import mastymas from './mastymas.js';
import kunas from './kunas.js';
import igudziai from './igudziai.js';
import bendri from './bendri.js';
import korteles from './korteles.js';

export const PIESINIAI = { ...pagalba, ...krize, ...teises, ...pinigai, ...mastymas, ...kunas, ...igudziai, ...bendri, ...korteles };
const talpykla = new Map();
export function piesinys(vardas) {
  if (!talpykla.has(vardas)) talpykla.set(vardas, pies(PIESINIAI[vardas]?.() ?? g(zvaigzdute(160, 110, 40))));
  return talpykla.get(vardas);
}
