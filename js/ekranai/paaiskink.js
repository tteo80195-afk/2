// „Paaiškink draugui“: savo žodžiais, tada šalia – pavyzdys. Pažymio nerašom, žmogus pats pasižymi, ką paminėjo.
import { h, tekstas, pikt, kiek, dataM } from '../ui.js';
import { keliasPagal } from '../../turinys/index.js';
import { PAAISKINK } from '../../turinys/paaiskink.js';
import { b, issaugok } from '../busena.js';
import { grotuvas } from './grotuvas.js';

export function paaiskink(id) {
  const k = keliasPagal(id), kl = PAAISKINK[id];
  if (!k || !kl) return null;
  const gr = grotuvas({ sritis: k.sritis, isKur: `#/kelias/${id}`, pavadinimas: `Paaiškink draugui: ${k.v}`, zingsniu: kl.length + 1 });
  const tusti = () => kl.map(() => ({ t: '', m: [] })), jd = b.juodr[`pd-${id}`];
  let ats = jd?.length === kl.length ? structuredClone(jd) : tusti();
  const sauk = () => { b.juodr[`pd-${id}`] = structuredClone(ats); issaugok(); };

  const klausk = (i) => {
    const q = kl[i], ta = h('textarea', { rows: '5', maxlength: '1200', class: 'pd-ta', 'aria-label': 'Tavo paaiškinimas', placeholder: 'Rašyk kaip draugui, ne kaip mokytojai. Klaidų niekas netikrins.', oninput: () => { ats[i].t = ta.value; lyg.disabled = ta.value.trim().length < 3; } }, ats[i].t);
    ta.value = ats[i].t;
    const lyg = h('button', { type: 'button', class: 'pag pilnas', disabled: ta.value.trim().length < 3, onclick: () => { ats[i].t = ta.value.trim(); ats[i].b = true; sauk(); lygink(i); } }, 'Palyginti su pavyzdžiu');
    gr.el.classList.remove('pd-greta');
    gr.rodyk({ i, piesinys: 'pdDraugas', turinys: [h('p', { class: 'zyma' }, `Draugas klausia · ${i + 1} iš ${kl.length}`), h('h2', { tabindex: '-1' }, `„${q.k}“`), ta],
      veiksmai: [lyg, h('button', { type: 'button', class: 'sal pilnas', onclick: () => { ats[i].t = ta.value.trim(); ats[i].b = true; sauk(); lygink(i); } }, 'Paaiškinau balsu')] });
  };
  const lygink = (i) => {
    const q = kl[i], a = ats[i];
    gr.el.classList.add('pd-greta'); // telefone vietos reikia tekstams, kompiuteryje piešinys lieka
    gr.rodyk({ i, piesinys: 'pdDraugas', turinys: [
      h('p', { class: 'zyma' }, `Draugas klausia · ${i + 1} iš ${kl.length}`), h('h2', { tabindex: '-1' }, 'Sudėk greta'),
      h('div', { class: 'pd-dvi' }, h('section', { class: 'ats' }, h('b', 'Tavo'), h('p', a.t || 'Pasakyta balsu. Prisimink, kaip skambėjo.')), h('section', { class: 'ats g2' }, h('b', 'Pavyzdys'), h('p', tekstas(q.t)))),
      h('fieldset', { class: 'pd-m' }, h('legend', 'Ką paminėjai? Pažymėk sąžiningai.'), q.m.map(([t], j) => h('label', h('input', { type: 'checkbox', checked: a.m.includes(j), onchange: (e) => { a.m = e.target.checked ? [...a.m, j] : a.m.filter((x) => x !== j); sauk(); } }), h('span', tekstas(t))))),
    ], veiksmai: [h('button', { type: 'button', class: 'pag pilnas', onclick: () => (i + 1 < kl.length ? klausk(i + 1) : baik()) }, i + 1 < kl.length ? 'Kitas klausimas' : 'Kaip sekėsi?'), h('button', { type: 'button', class: 'sal pilnas', onclick: () => klausk(i) }, 'Pataisyti savo atsakymą')] });
  };
  const baik = () => { b.paaiskinta[id] = { kada: Date.now(), ats: ats.map(({ t, m }) => ({ t, m: [...m] })) }; delete b.juodr[`pd-${id}`]; issaugok(); rezultatas(); };
  const rezultatas = () => {
    const x = b.paaiskinta[id].ats, viso = kl.reduce((s, q) => s + q.m.length, 0), yra = x.reduce((s, a) => s + a.m.length, 0);
    const liko = kl.flatMap((q, i) => q.m.filter((_, j) => !x[i]?.m.includes(j)));
    gr.el.classList.remove('pd-greta');
    gr.rodyk({ i: kl.length, piesinys: 'pdSuprato', turinys: [
      h('h2', { tabindex: '-1' }, `Paminėjai ${yra} iš ${viso}`),
      h('p', !liko.length ? 'Viskas vietoje. Dabar tikras bandymas: paaiškink tai gyvam žmogui per kavą.' : yra * 2 >= viso ? 'Draugas suprato esmę. Ko pritrūko – žemiau, su pamoka, kurioje apie tai kalbėjom.' : 'Paaiškinti sunkiau, nei atpažinti atsakymą, ir čia nieko keisto. Štai nuo ko verta pradėti.'),
      liko.length > 0 && h('ul', { class: 'pd-liko' }, liko.map(([t, nr]) => { const p = k.pamokos.find((y) => y.nr === nr); return h('li', h('a', { href: `#/pamoka/${p.id}` }, h('span', h('b', t), h('br'), h('span', { class: 'maza blankus' }, `${nr} pamoka: ${p.v}`)), pikt('pirmyn', 18))); })),
      h('p', { class: 'maza blankus' }, `${dataM(b.paaiskinta[id].kada)} Tavo žodžiai lieka tik šiame įrenginyje.`),
    ].filter(Boolean), veiksmai: [h('a', { class: 'pag pilnas', href: `#/kelias/${id}` }, 'Atgal į kelią'), h('button', { type: 'button', class: 'sal pilnas', onclick: () => { ats = tusti(); klausk(0); } }, 'Paaiškinti iš naujo')] });
  };
  if (b.paaiskinta[id]) rezultatas(); else klausk(Math.max(0, ats.findIndex((a) => !a.b)));
  return { el: gr.el, pavadinimas: 'Paaiškink draugui', pilnas: true, baik: () => { if (!b.paaiskinta[id] && ats.some((a) => a.t)) sauk(); gr.baik(); } };
}

/** Kelio puslapyje – paskutinis laiptelis. Baigus kelią – ir „Šiandien“ ekrane, kol nepadaryta. */
export function paaiskinkKortele(k, siandien = false) {
  if (!PAAISKINK[k.id]) return null;
  const liko = k.pamokos.filter((p) => !b.baigtos[p.id]).length, x = b.paaiskinta[k.id];
  if (siandien && (liko || x)) return null;
  const viso = PAAISKINK[k.id].reduce((s, q) => s + q.m.length, 0);
  return h('section', { class: 'kort tarpas', style: { '--sritis': `var(--${k.sritis})` } }, h('h2', 'Paaiškink draugui'),
    h('p', { class: 'maza' }, x ? `Paminėjai ${x.ats.reduce((s, a) => s + a.m.length, 0)} iš ${viso}. Po mėnesio pabandyk dar kartą – pamatysi, kas liko.` : `${siandien ? `Kelias „${k.v}“ nueitas. ` : ''}Jei gali paaiškinti paprastai, vadinasi, supranti. Trys draugo klausimai, tavo žodžiai, tada – pavyzdys šalia.`),
    liko > 0 && !x && h('p', { class: 'maza blankus' }, `Geriausia, kai kelias nueitas. Liko ${kiek(liko, 'pamoka', 'pamokos', 'pamokų')}, bet pabandyti gali ir dabar.`),
    h('a', { class: liko || x ? 'sal' : 'pag', style: 'justify-self:start', href: `#/paaiskink/${k.id}` }, x ? 'Pažiūrėti' : 'Pabandyti'));
}
