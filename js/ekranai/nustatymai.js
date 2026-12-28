import { saugokKopija, kopijosIspejimas } from './kopija.js';
import { h, pikt, dataM, kiek } from '../ui.js';
import { b, issaugok, pakeisk, sutvarkyk, istrinkViska, saugoma } from '../busena.js';
import { taikykTema, zinute } from '../tema.js';
import { lietuviskas } from '../balsas.js';
import { diegimoKortele, priminimas } from '../diegimas.js';
import { visosPamokos as pamokos, situacijos, kortelesKrizei, SALTINIAI } from '../../turinys/index.js';

export function nustatymai(perpiesk) {
  const seg = (k, v) => h('div', { class: 'seg', role: 'group' }, v.map(([id, t]) => h('button', { type: 'button', 'aria-pressed': String(b.nustatymai[k] === id), onclick: () => { b.nustatymai[k] = id; issaugok(); taikykTema(); perpiesk(); } }, t)));
  const failas = h('input', { type: 'file', accept: 'application/json,.json', hidden: true, onchange: async () => {
    const f = failas.files[0]; if (!f) return;
    try { const nauja = sutvarkyk(JSON.parse(await f.text())), sena = structuredClone(b); pakeisk(nauja); taikykTema(); perpiesk(); zinute('Atkurta iš failo.', { t: 'Atšaukti', f: () => { pakeisk(sena); taikykTema(); perpiesk(); } }); } catch (e) { zinute(e instanceof SyntaxError ? 'Šito failo perskaityti nepavyko.' : e.message); }
    failas.value = '';
  } });
  const viso = Object.values(SALTINIAI), taip = viso.filter((s) => s.patikrinta).length;
  return { pavadinimas: 'Nustatymai', el: h('main', { class: 'lapas' },
    h('div', { class: 'virsus' }, h('h1', 'Nustatymai'), h('a', { class: 'ikona', href: '#/', 'aria-label': 'Uždaryti' }, pikt('uzdaryti'))),
    h('div', { class: 'dvi' },
      h('div', { class: 'tarpas' },
        h('section', { class: 'kort tarpas' }, h('h2', { class: 'maz' }, 'Spalvos'), seg('tema', [['auto', 'Savaime'], ['sviesi', 'Šviesu'], ['tamsi', 'Tamsu']]), h('h2', { class: 'maz' }, 'Raidės'), seg('sriftas', [['vidutinis', 'Įprastos'], ['didelis', 'Didelės'], ['didziausias', 'Didžiausios']]), h('p', { class: 'maza blankus' }, lietuviskas() ? 'Krizių kortelės moka skaityti balsu: mygtukas pačioje kortelėje.' : 'Krizių kortelių balsu neskaitom: šis įrenginys neturi lietuviško balso, o su svetimu akcentu būtų tik blogiau.'), h('h2', { class: 'maz' }, 'Kartojimo klausimai'), seg('variantai', [['pagal', 'Vis sunkiau'], ['visada', 'Visada su variantais']]), h('p', { class: 'maza blankus' }, '„Vis sunkiau“: ką jau prisiminei du kartus, to klausiam be variantų. Taip įstringa stipriau.')),
        priminimas(), diegimoKortele(),
        h('section', { class: 'kort tarpas' }, h('h2', { class: 'maz' }, 'Tavo duomenys'), globalThis.VIENAS && h('p', { class: 'maza' }, h('b', 'Čia vieno failo versija. '), 'Joje pažanga gali neišlikti: tai priklauso nuo naršyklės. Kas svarbu, išsaugok į kopiją.'), h('p', { class: 'maza' }, saugoma ? 'Viskas lieka tik šiame įrenginyje. Paskyros nėra, tad jei išvalysi naršyklę ar pakeisi telefoną, pažanga dings. Pasidaryk kopiją.' : 'Dėmesio: naršyklė neleidžia saugoti duomenų (gal privatus langas?). Uždarius viskas dings.'),
          kopijosIspejimas(), h('div', { class: 'eilute' }, h('button', { type: 'button', class: 'sal', onclick: saugokKopija }, 'Išsaugoti kopiją'), h('button', { type: 'button', class: 'sal', onclick: () => failas.click() }, 'Atkurti iš failo'), failas),
          trinti())),
      h('div', { class: 'tarpas' },
        h('section', { class: 'kort tarpas' }, h('h2', { class: 'maz' }, 'Kuo čia tikėti'), h('p', { class: 'maza' }, `Prie kiekvienos pamokos parašyta, iš kur ji ir kada tikrinta. „Patikrinta“ reiškia, kad šaltinis atidarytas ir perskaitytas. „Nepatikrinta“ – kad tekstas dar laukia palyginimo su originalu.`), h('p', { class: 'maza' }, `Dabar: ${taip} iš ${viso.length} šaltinių patikrinti. ${kiek(pamokos.length, 'pamoka', 'pamokos', 'pamokų')}, ${situacijos.length} situacijos, ${kortelesKrizei.length} krizių kortelės.`), h('p', { class: 'maza blankus' }, `Naujausias tikrinimas: ${dataM(viso.map((s) => s.data).sort().at(-1))}`)),
        h('section', { class: 'kort tarpas' }, h('h2', { class: 'maz' }, 'Sąžiningai'), h('p', { class: 'maza' }, 'Tai ne gydytojas ir ne advokatas. Pirmąją pagalbą išmok gyvai: kursai trunka dieną, o rankos prisimena geriau nei akys. Kai bėda didelė – 112, teisininkas arba žmogus, kuris tuo užsiima.'), h('a', { class: 'sal', style: 'justify-self:start', href: 'https://redcross.lt/pirmosios-pagalbos-mokymai-gyventojams-nemokamai/', target: '_blank', rel: 'noopener noreferrer' }, 'Raudonojo Kryžiaus mokymai', pikt('nuoroda', 18)), h('a', { class: 'sal', style: 'justify-self:start', href: '#/riba' }, 'Ko šita programėlė nepakeis'), h('a', { class: 'sal', style: 'justify-self:start', href: '#/pradzia' }, 'Perdaryti pradinį testą'))))) };
}

/** Trinam per du kartus: pirma parodom, kas dings. */
function trinti() {
  const dez = h('div', { class: 'tarpas' });
  const klausk = () => { dez.replaceChildren(h('p', { role: 'alert' }, `Dings ${kiek(Object.keys(b.baigtos).length, 'pamoka', 'pamokos', 'pamokų')}, visas kartojimas${Object.keys(b.mano).length ? ', „Mano kortelė“' : ''} ir raštai. Kopijos niekur nėra, nebent ją išsaugojai.`),
    h('div', { class: 'eilute' }, h('button', { type: 'button', class: 'sal', style: 'color:var(--blogai)', onclick: istrink }, 'Taip, ištrinti'), h('button', { type: 'button', class: 'sal', onclick: ramu }, 'Palikti'))); dez.querySelector('button:last-child').focus(); };
  const ramu = () => dez.replaceChildren(h('button', { type: 'button', class: 'sal', style: 'color:var(--blogai);justify-self:start', onclick: klausk }, 'Ištrinti viską'));
  const istrink = () => { const sena = structuredClone(b); istrinkViska(); taikykTema(); location.hash = '#/pradzia'; zinute('Ištrinta.', { t: 'Grąžinti', f: () => { pakeisk(sena); taikykTema(); location.hash = '#/'; } }); };
  ramu();
  return dez;
}
