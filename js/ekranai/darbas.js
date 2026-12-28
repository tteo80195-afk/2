// „Vienas dalykas šiandienai“: mažas veiksmas po pamokos ir jo priminimas „Šiandien“ ekrane.
import { h, tekstas, kab } from '../ui.js';
import { visosPamokos as pamokos } from '../../turinys/index.js';
import { b, pazymekDarba, klaustaApieDarba } from '../busena.js';
import { laikasKartoti } from '../kartojimas.js';
import { darbaiRodyti, dienuSkirtumas } from '../siandien-darbas.js';

const myg = (t, onclick, kl = 'sal') => h('button', { type: 'button', class: kl, onclick }, t);

/** Pamokos pabaigoje. */
export function darboKortele(p) {
  const dez = h('section', { class: 'darbas', style: { '--sritis': `var(--${p.sritis})` } });
  const pies = (fokusas) => {
    const d = b.darbai[p.id], n = d ? dienuSkirtumas(d.kada, Date.now()) : 0;
    const yra = d && (d.b === 'padaryta' || n === 0) ? d.b : null;
    const zinia = { padaryta: 'Padaryta. Tai verta daugiau nei visa pamoka.', vakare: 'Gerai. Paliksiu „Šiandien“ ekrane.' }[yra];
    dez.replaceChildren(...[
      h('h3', 'Šiandien, tikrame gyvenime'), h('p', { class: 'ka' }, tekstas(p.siandien)),
      zinia && h('p', { class: 'maza', role: 'status', tabindex: '-1' }, zinia),
      yra !== 'padaryta' && h('div', { class: 'eilute' },
        myg('Padariau', () => { pazymekDarba(p.id, 'padaryta'); pies(true); }),
        yra !== 'vakare' && myg('Vakare primink', () => { pazymekDarba(p.id, 'vakare'); pies(true); })),
    ].filter(Boolean));
    if (fokusas) dez.querySelector('[role=status]')?.focus({ preventScroll: true });
  };
  pies();
  return dez;
}

// Klausimą „Ar pavyko?“ parodom per vieną apsilankymą: grįžus iš pamokos jis dar yra, atidarius iš naujo – nebe.
const klausiam = new Set();

/** „Šiandien“ ekrane: šiandienos priminimai ir vienas vakarykštis klausimas. */
export function darbuKorteles() {
  const visi = darbaiRodyti(b.darbai, pamokos, Date.now());
  for (const [id, d] of Object.entries(b.darbai)) {
    const p = pamokos.find((x) => x.id === id);
    if (p && klausiam.has(id) && d.b === 'vakare' && d.klausta) visi.push({ p, d, rusis: 'klausimas' });
  }
  // Jei tos pamokos klausimai dar laukia kartojime, darbo tekstą suskleidžiam: jame gali slypėti atsakymas.
  const laukia = new Set(laikasKartoti(b.korteles, Date.now()).map((id) => id.split('.')[0]));
  return visi.map(({ p, d, rusis }) => {
    const kl = rusis === 'klausimas';
    if (kl) { klausiam.add(p.id); if (!d.klausta) klaustaApieDarba(p.id); }
    const dez = h('section', { class: 'kort darbas', style: { '--sritis': `var(--${p.sritis})` } });
    const baik = (kas, zinia) => { klausiam.delete(p.id); pazymekDarba(p.id, kas); dez.replaceChildren(h('p', { role: 'status', tabindex: '-1' }, zinia)); dez.firstChild.focus(); };
    dez.append(h('h3', kl ? 'Na, ar pavyko?' : 'Prašei priminti'), laukia.has(p.id) ? h('details', { class: 'ka' }, h('summary', `Darbas iš pamokos ${kab(p.v)}`), h('p', tekstas(p.siandien))) : h('p', { class: 'ka' }, tekstas(p.siandien)),
      h('div', { class: 'eilute' },
        myg(kl ? 'Pavyko' : 'Padariau', () => baik('padaryta', 'Va taip. Viena smulkmena padaryta tikrame gyvenime, ne ekrane.')),
        myg(kl ? 'Ne, ir nieko' : 'Ne šiandien', () => baik('ne', 'Gerai. Daugiau neklausiu.'))));
    return dez;
  });
}
