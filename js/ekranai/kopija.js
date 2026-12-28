// Atsarginė kopija: failas pas žmogų ir vienas ramus priminimas po dviejų savaičių.
import { h } from '../ui.js';
import { b, issaugok } from '../busena.js';
import { zinute } from '../tema.js';
import { kopijosLaikas } from '../irodymas.js';

export function saugokKopija() {
  b.kopija = { kada: Date.now() }; issaugok();
  const a = h('a', { href: URL.createObjectURL(new Blob([JSON.stringify(b, null, 1)], { type: 'application/json' })), download: `atrama-${new Date().toISOString().slice(0, 10)}.json` });
  a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); zinute('Kopija išsaugota failu.');
}
/** Sakinys, kai kopijoje bus artimųjų telefonai ir vaistai. */
export const kopijosIspejimas = () => (Object.keys(b.mano).length ? h('p', { class: 'maza' }, h('b', 'Faile bus tavo telefonai ir vaistai.'), ' Saugok kaip raktus.') : null);

export function kopijosPriminimas(dabar = Date.now()) {
  if (!kopijosLaikas(b, dabar)) return null;
  const el = h('section', { class: 'kort tarpas' }, h('h3', 'Viskas laikosi ant vieno telefono'), h('p', { class: 'maza' }, 'Pamestum jį – dingtų ir tai, ką čia sukaupei. Kopija – vienas failas, viena sekundė.'), kopijosIspejimas(),
    h('div', { class: 'eilute' }, h('button', { type: 'button', class: 'sal', onclick: () => { saugokKopija(); el.remove(); } }, 'Išsaugoti kopiją'), h('button', { type: 'button', class: 'sal', onclick: () => { b.kopija = { kada: b.kopija?.kada ?? 0, nebe: true }; issaugok(); el.remove(); } }, 'Nereikia, žinau')));
  return el;
}
