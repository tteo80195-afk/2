// Vientisi keliai: pamokos iš eilės, kiekviena remiasi ankstesne. Sąraše „Sritys“ jie atskirai nuo 56 dienos pamokų.
import * as lastele from './kelias-lastele.js';
import * as valstybe from './kelias-valstybe.js';
export const KELIAI = {
  lastele: { v: 'Nuo ląstelės iki žmogaus', sritis: 'kunas', apie: 'Dvylika trumpų pamokų iš eilės. Kiekviena remiasi ankstesnėmis, ir kiekvienoje yra ką pajudinti pirštu.', baigta: 'Nuo vienos DNR raidės iki dumblių miško. Dabar straipsnį apie genus ar hormonus gali skaityti kaip žmogus, kuris supranta.', pamokos: lastele.pamokos },
  valstybe: { v: 'Kaip veikia valstybė', sritis: 'teises', apie: 'Aštuonios pamokos nuo tautos iki teismo. Kiekvienoje – situacija „Ką gali?“ su Konstitucijos straipsniu.', baigta: 'Kitą kartą, kai kas nors sakys „valdžia turėtų…“, gali ramiai paklausti: o kuri?', pamokos: valstybe.pamokos },
};
