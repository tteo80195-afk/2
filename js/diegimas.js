// Programėlės įsidėjimas į telefoną ir kasdienis priminimas kalendoriuje (be serverio ir be pranešimų leidimų).
import { h } from './ui.js';
import { b, issaugok } from './busena.js';

let siulymas = null; const klausosi = new Set();
globalThis.addEventListener?.('beforeinstallprompt', (e) => { e.preventDefault(); siulymas = e; klausosi.forEach((f) => f()); });
globalThis.addEventListener?.('appinstalled', () => { siulymas = null; klausosi.forEach((f) => f()); });

export const idiegta = () => matchMedia('(display-mode:standalone)').matches || navigator.standalone === true;
const iOS = () => /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

/** Kortelė „Įsidėk į telefoną“. Rodoma tik ten, kur tai tikrai įmanoma. `slepiama` – su mygtuku „Nereikia“. */
export function diegimoKortele(slepiama = false) {
  const el = h('section', { class: 'kort tarpas' });
  const pies = () => {
    const galima = !globalThis.VIENAS && !idiegta() && (siulymas || iOS()) && !(slepiama && b.nustatymai.beDiegimo);
    el.hidden = !galima; if (!galima) return;
    el.replaceChildren(h('h2', { class: 'maz' }, 'Įsidėk į pradžios ekraną'),
      h('p', { class: 'maza' }, siulymas ? 'Atsidarys vienu bakstelėjimu, veiks ir be interneto. Ypač praverčia krizių kortelės.' : 'Naršyklėje „Safari“ spausk „Bendrinti“ (kvadratėlis su rodykle), tada „Įtraukti į pradžios ekraną“. Veiks ir be interneto. Be to, „Safari“ ištrina duomenis svetainių, kurių savaitę neatidarei, o įsidėtų neliečia. Pažanga nepersikėlė? Padės kopija iš „Nustatymų“.'),
      h('div', { class: 'eilute' }, siulymas && h('button', { type: 'button', class: 'pag', style: 'min-height:48px;padding:10px 18px', onclick: async () => { const s = siulymas; siulymas = null; await s.prompt(); pies(); } }, 'Įsidėti'),
        slepiama && h('button', { type: 'button', class: 'sal', onclick: () => { b.nustatymai.beDiegimo = true; issaugok(); pies(); } }, 'Nereikia')));
  };
  klausosi.add(pies); pies();
  return el;
}

const du = (n) => String(n).padStart(2, '0');
/** Kasdienis 10 minučių įrašas kalendoriui (iCalendar). Laikas – vietinis, tad keliaujant nepasislenka. */
export function kalendoriausIrasas(laikas, dabar = new Date()) {
  const m = /^(\d{1,2}):(\d{2})$/.exec(laikas);
  if (!m || +m[1] > 23 || +m[2] > 59) throw new RangeError('Laikas turi būti HH:MM');
  const d = new Date(dabar); d.setHours(+m[1], +m[2], 0, 0); if (d <= dabar) d.setDate(d.getDate() + 1);
  const v = (x) => `${x.getFullYear()}${du(x.getMonth() + 1)}${du(x.getDate())}T${du(x.getHours())}${du(x.getMinutes())}00`;
  const u = new Date(dabar), utc = `${u.getUTCFullYear()}${du(u.getUTCMonth() + 1)}${du(u.getUTCDate())}T${du(u.getUTCHours())}${du(u.getUTCMinutes())}${du(u.getUTCSeconds())}Z`;
  return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Atrama//LT', 'BEGIN:VEVENT', 'UID:atrama-kasdien@atrama', `DTSTAMP:${utc}`, `DTSTART:${v(d)}`, 'DURATION:PT10M', 'RRULE:FREQ=DAILY', 'SUMMARY:Atrama: 10 minučių', 'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:Atrama: 10 minučių', 'TRIGGER:PT0M', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR', ''].join('\r\n');
}

export function priminimas() {
  const laikas = h('input', { type: 'time', class: 'laikrodis', value: b.nustatymai.laikas ?? '20:30', 'aria-label': 'Priminimo laikas', onchange: () => { b.nustatymai.laikas = laikas.value; issaugok(); } });
  return h('section', { class: 'kort tarpas' }, h('h2', { class: 'maz' }, 'Priminimas'), h('p', { class: 'maza' }, 'Geriausia prikabinti prie to, ką ir taip darai: po kavos, važiuojant namo, prieš dantis. Kalendorius primins kasdien.'),
    h('div', { class: 'eilute' }, laikas, h('button', { type: 'button', class: 'sal', onclick: () => {
      const a = h('a', { href: URL.createObjectURL(new Blob([kalendoriausIrasas(laikas.value || '20:30')], { type: 'text/calendar' })), download: 'atrama-kasdien.ics' }); a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000);
    } }, 'Įdėti į kalendorių')));
}
