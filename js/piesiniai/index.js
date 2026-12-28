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
import istorijos from './istorijos.js';
import tylus from './tylus.js';
import zaislai from './zaislai.js';

export const PIESINIAI = { ...pagalba, ...krize, ...teises, ...pinigai, ...mastymas, ...kunas, ...igudziai, ...bendri, ...korteles, ...istorijos, ...tylus, ...zaislai };
/** Piešiniai, kurių užrašai pasako atsakymą į klausimą. Rodom juos be raidžių, kol žmogus pasirenka pats. */
export const ISDUODA = new Set(('gargia gaivinimas uzspringo kosti kudikis heimlich spaudimas turniketas nosis kranas plevele insultas sonas bite traukuliai cukrus aed '
  + 'sienos automobilis rusys dronas vanduo suo telefonas112 mociuteT vaikasK mokykla tyliu durys telefonasS skundas stalcius du sniegas antra vokelis kreive deze telefonasG '
  + 'skuba lupaG proc ledai trys3 arbata kinas mitochondrija bakterijos karstis antibiotikai imunitetas spaudimas2 kava panika bandele skaidulos smegenys '
  + 'veto ventilis lasa keptuve dumai langas krosnis mazgas2 tiltelis miskas saltis').split(' '));
/** Ar šitam žingsniui piešinį rodyti be užrašų, kol neatsakyta. */
export const slaptas = (z, vardas) => ['spek', 'eile'].includes(z.tipas) || (['scena', 'mitas'].includes(z.tipas) && ISDUODA.has(vardas));
const talpykla = new Map();
export function piesinys(vardas) {
  if (!talpykla.has(vardas)) talpykla.set(vardas, pies(PIESINIAI[vardas]?.() ?? g(zvaigzdute(160, 110, 40))));
  return talpykla.get(vardas);
}
