import { h, pikt, data } from '../ui.js';
import { b, issaugok, pakeisk, sutvarkyk, istrinkViska, saugoma } from '../busena.js';
import { diegimoKortele, priminimas } from '../diegimas.js';
import { pamokos, situacijos, kortelesKrizei, SALTINIAI } from '../../turinys/index.js';

export function taikykTema() {
  const { tema, sriftas } = b.nustatymai, r = document.documentElement;
  const tamsi = tema === 'tamsi' || (tema === 'auto' && matchMedia('(prefers-color-scheme:dark)').matches);
  r.dataset.tema = tamsi ? 'tamsi' : 'sviesi'; r.dataset.sriftas = sriftas;
  document.querySelector('meta[name=theme-color]')?.setAttribute('content', tamsi ? '#14131d' : '#eceef5');
}

export function zinute(t, veiksmas) {
  document.querySelector('.zinute')?.remove();
  const z = h('div', { class: 'zinute', role: 'status' }, t, veiksmas && h('button', { type: 'button', onclick: () => { z.remove(); veiksmas.f(); } }, veiksmas.t));
  document.body.append(z);
  setTimeout(() => z.remove(), veiksmas ? 9000 : 4000);
}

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
        h('section', { class: 'kort tarpas' }, h('h3', 'Spalvos'), seg('tema', [['auto', 'Savaime'], ['sviesi', 'Šviesu'], ['tamsi', 'Tamsu']]), h('h3', 'Raidės'), seg('sriftas', [['vidutinis', 'Įprastos'], ['didelis', 'Didelės']])),
        priminimas(), diegimoKortele(),
        h('section', { class: 'kort tarpas' }, h('h3', 'Tavo duomenys'), h('p', { class: 'maza' }, saugoma ? 'Viskas lieka tik šiame įrenginyje. Paskyros nėra, tad jei išvalysi naršyklę ar pakeisi telefoną, pažanga dings. Pasidaryk kopiją.' : 'Dėmesio: naršyklė neleidžia saugoti duomenų (gal privatus langas?). Uždarius viskas dings.'),
          h('div', { class: 'eilute' }, h('button', { type: 'button', class: 'sal', onclick: () => {
            const a = h('a', { href: URL.createObjectURL(new Blob([JSON.stringify(b, null, 1)], { type: 'application/json' })), download: `atrama-${new Date().toISOString().slice(0, 10)}.json` }); a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); zinute('Kopija išsaugota failu.');
          } }, 'Išsaugoti kopiją'), h('button', { type: 'button', class: 'sal', onclick: () => failas.click() }, 'Atkurti iš failo'), failas),
          h('button', { type: 'button', class: 'sal', style: 'color:var(--blogai);justify-self:start', onclick: () => { const sena = structuredClone(b); istrinkViska(); taikykTema(); location.hash = '#/pradzia'; zinute('Ištrinta.', { t: 'Grąžinti', f: () => { pakeisk(sena); taikykTema(); location.hash = '#/'; } }); } }, 'Ištrinti viską'))),
      h('div', { class: 'tarpas' },
        h('section', { class: 'kort tarpas' }, h('h3', 'Kuo čia tikėti'), h('p', { class: 'maza' }, `Prie kiekvienos pamokos parašyta, iš kur ji ir kada tikrinta. „Patikrinta“ reiškia, kad šaltinis atidarytas ir perskaitytas. „Nepatikrinta“ – kad tekstas dar laukia palyginimo su originalu.`), h('p', { class: 'maza' }, `Dabar: ${taip} iš ${viso.length} šaltinių patikrinti. ${pamokos.length} pamokos, ${situacijos.length} situacijos, ${kortelesKrizei.length} krizių kortelės.`), h('p', { class: 'maza blankus' }, `Naujausias tikrinimas: ${data(viso.map((s) => s.data).sort().at(-1))}`)),
        h('section', { class: 'kort tarpas' }, h('h3', 'Sąžiningai'), h('p', { class: 'maza' }, 'Tai ne gydytojas ir ne advokatas. Pirmąją pagalbą išmok gyvai: kursai trunka dieną, o rankos prisimena geriau nei akys. Kai bėda didelė – 112, teisininkas arba žmogus, kuris tuo užsiima.'), h('a', { class: 'sal', style: 'justify-self:start', href: 'https://redcross.lt/pirmosios-pagalbos-mokymai-gyventojams-nemokamai/', target: '_blank', rel: 'noopener noreferrer' }, 'Raudonojo Kryžiaus mokymai', pikt('nuoroda', 18)), h('a', { class: 'sal', style: 'justify-self:start', href: '#/pradzia' }, 'Perdaryti pradinį testą'))))) };
}
