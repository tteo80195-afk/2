import { h, tekstas, tarpai, kiek, dienomis, pranesk } from '../ui.js';
import { grotuvas } from './grotuvas.js';
import { variantai, parodyk } from './zingsniai.js';
import { klausimasPagal, pamokos, keliai } from '../../turinys/index.js';
import { b, atsakyk, issaugok } from '../busena.js';
import { beVariantu, laikasKartoti, ivertink, dienuTarp, tikimybe, KLYDAU, SPEJAU, PRISIMINIAU, LENGVA } from '../kartojimas.js';
import { kartojimoEile, kitaPamoka, griztama } from '../planas.js';

export function kartojimas() {
  const ke = kartojimoEile(b, Date.now(), klausimasPagal, !kitaPamoka(b, pamokos, keliai)), eile = ke.eile.slice(0, ke.kiek || ke.riba).map((id) => ({ id }));
  const viso = eile.length;
  const gr = grotuvas({ sritis: eile[0] ? klausimasPagal(eile[0].id).pamoka.sritis : 'pinigai', isKur: '#/', pavadinimas: 'Kartojimas', zingsniu: viso });
  let i = 0, atsiminta = 0; const pamirsta = [];

  // Antras bandymas tą pačią dieną – ne daugiau kaip dviem: kita vis tiek grįš rytoj, o trisdešimt paspaudimų prieš pamoką niekam nereikia.
  const neprisiminiau = (id, zymek = true) => { if (zymek) atsakyk(id, KLYDAU); pamirsta.push(id); if (pamirsta.length <= 2) eile.push({ id, antras: 1 }); };
  const kitas = () => { i++; i < eile.length ? klausk() : pabaiga(); };
  const klausk = () => {
    const { id, antras } = eile[i], { k, pamoka } = klausimasPagal(id);
    if (!b.korteles[id]) { location.hash = '#/'; return; } // duomenys ištrinti kitame skirtuke
    gr.el.style.setProperty('--sritis', `var(--${pamoka.sritis})`);
    const R = Math.round(100 * tikimybe(dienuTarp(b.korteles[id].paskut, Date.now()), b.korteles[id].S));
    const veik = h('div', { style: 'display:grid;gap:8px' }), po = h('div', { style: 'display:grid;gap:12px' });
    const rodykV = h('button', { type: 'button', class: 'pag pilnas', onclick: () => {
      veik.replaceChildren();
      po.replaceChildren(variantai(k.v.map((t, j) => ({ t, g: j === 0 ? 2 : 0 })), `${id}${b.korteles[id].kartai}${antras ?? ''}`, { vienas: true, onPirmas: (p) => {
        gr.atverk();
        const ok = p.g === 2;
        if (!ok) for (const v of po.querySelectorAll('.v')) if (v.textContent.includes(tarpai(k.v[0].replaceAll('**', '')))) { v.classList.remove('blanki'); v.classList.add('g2'); }
        const ats = h('div', { class: 'ats' }, h('b', { class: 'v1' }, ok ? 'Taip.' : `Ne. Teisingai: ${k.v[0]}`), tekstas(k.kodel)); po.append(ats); pranesk(`${ok ? 'Taip.' : `Ne. Teisingai: ${k.v[0]}.`} ${k.kodel}`);
        if (antras) { veik.replaceChildren(h('button', { type: 'button', class: 'pag pilnas', onclick: kitas }, 'Toliau')); return ats; }
        if (!ok) {
          neprisiminiau(id);
          veik.replaceChildren(h('button', { type: 'button', class: 'pag pilnas', onclick: kitas }, 'Supratau. Toliau'));
          return ats;
        }
        const g = (v, t) => { const po2 = dienuTarp(Date.now(), ivertink(b.korteles[id], v, Date.now()).kitas); return h('button', { type: 'button', onclick: () => { atsakyk(id, v); atsiminta++; kitas(); } }, t, h('small', dienomis(po2))); };
        veik.replaceChildren(h('p', { class: 'maza blankus', style: 'text-align:center' }, 'Kaip ėjosi prisiminti?'), h('div', { class: 'vert' }, g(SPEJAU, 'Spėjau'), g(PRISIMINIAU, 'Prisiminiau'), g(LENGVA, 'Be vargo')));
        return ats;
      } }));
      po.querySelector('button')?.focus({ preventScroll: true });
    } }, 'Rodyk variantus');
    const sunkiai = !antras && beVariantu(b.korteles[id], pamoka.sritis, b.nustatymai.variantai === 'visada');
    const rodykA = h('button', { type: 'button', class: 'pag pilnas', onclick: () => {
      gr.atverk();
      const ats = h('div', { class: 'ats', tabindex: '-1' }, h('b', { class: 'v1' }, tekstas(k.v[0])), tekstas(k.kodel)); po.replaceChildren(ats); pranesk(`${k.v[0]}. ${k.kodel}`);
      const g = (v, t) => { const po2 = dienuTarp(Date.now(), ivertink(b.korteles[id], v, Date.now()).kitas); return h('button', { type: 'button', onclick: () => {
        atsakyk(id, v); if (v === KLYDAU) neprisiminiau(id, false); else atsiminta++;
        kitas(); } }, t, h('small', dienomis(po2))); };
      veik.replaceChildren(h('p', { class: 'maza blankus', style: 'text-align:center' }, 'Sąžiningai: ar tai ir galvojai?'), h('div', { class: 'vert' }, g(KLYDAU, 'Nežinojau'), g(SPEJAU, 'Maždaug'), g(PRISIMINIAU, 'Žinojau')));
      ats.focus({ preventScroll: true }); parodyk(ats);
    } }, 'Rodyk atsakymą');
    const nezinau = h('button', { type: 'button', class: 'sal pilnas', onclick: () => {
      gr.atverk(); neprisiminiau(id);
      const ats = h('div', { class: 'ats', tabindex: '-1' }, h('b', { class: 'v1' }, tekstas(k.v[0])), tekstas(k.kodel)); po.replaceChildren(ats); pranesk(`${k.v[0]}. ${k.kodel}`);
      veik.replaceChildren(h('button', { type: 'button', class: 'pag pilnas', onclick: kitas }, 'Toliau')); ats.focus({ preventScroll: true });
    } }, 'Nežinau');
    veik.append(...(sunkiai ? [rodykA] : antras ? [rodykV] : [rodykV, nezinau]));
    gr.rodyk({ i, n: eile.length, piesinys: pamoka.pies, slepk: true, turinys: [
      h('p', { class: 'zyma' }, pamoka.v), h('h2', { tabindex: '-1' }, tekstas(k.k)),
      h('p', { class: 'blankus' }, antras ? 'Tas pats klausimas dar kartą.' : sunkiai ? 'Dabar be variantų. Pasakyk mintyse ar balsu, tada pažiūrėk.' : `Pirma pabandyk atsakyti mintyse.${b.korteles[id].kartai > 1 && !b.korteles[id].klaidos ? ` Pagal tai, kaip sekėsi iki šiol, prisimeni apie ${R} % tikimybe.` : ''}`), po,
    ], veiksmai: [veik] });
  };
  const pabaiga = () => {
    const liko = laikasKartoti(b.korteles, Date.now()).filter(klausimasPagal).length;
    gr.rodyk({ i: eile.length, n: Math.max(1, eile.length), piesinys: atsiminta ? 'pakartota' : 'smegenys', turinys: [
      h('h2', { tabindex: '-1' }, !viso ? 'Šiandien nėra ko kartoti' : pamirsta.length === 0 ? 'Viskas dar galvoje' : atsiminta ? 'Pakartota' : 'Šiandien nė vieno. Būna.'),
      h('p', !viso ? 'Dar per anksti: kartoti verta tada, kai jau truputį pradedi pamiršti. Tada ir įstringa stipriausiai.'
        : pamirsta.length === 0 ? `${kiek(viso, 'klausimas', 'klausimai', 'klausimų')}, nė vieno pro šalį. Kitą kartą paklausiu vėliau.`
          : `Prisiminei ${atsiminta} iš ${viso}. Kitų paklausiu rytoj: po klaidos įsimena geriausiai.`),
      pamirsta.length > 0 && h('ul', { class: 'issinesk' }, pamirsta.map((id) => { const { k } = klausimasPagal(id); return h('li', h('span', '↺'), h('span', h('b', k.v[0]), h('br'), h('span', { class: 'blankus maza' }, k.k))); })),
    ].filter(Boolean), veiksmai: [liko ? h('a', { class: griztama(b, Date.now()) ? 'sal pilnas' : 'pag pilnas', href: '#/kartojimas', onclick: () => dispatchEvent(new HashChangeEvent('hashchange')) }, `Dar ${kiek(liko, 'klausimas', 'klausimai', 'klausimų')}`) : null, h('a', { class: liko && !griztama(b, Date.now()) ? 'sal pilnas' : 'pag pilnas', href: '#/' }, 'Į šiandieną')].filter(Boolean) });
  };
  viso ? klausk() : pabaiga();
  return { el: gr.el, baik: () => { gr.baik(); issaugok(); }, pavadinimas: 'Kartojimas', pilnas: true };
}
