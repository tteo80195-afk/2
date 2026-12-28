import { h, pikt, tekstas, pastraipos, maisyk } from '../ui.js';
import { SRITYS } from '../sritys.js';
import { grotuvas } from './grotuvas.js';
import { situacijaPagal, pamokaPagal } from '../../turinys/index.js';
import { b, baikSituacija, issaugok } from '../busena.js';
import { saltiniai } from './saltiniai.js';
import { irankisPo } from './irankiai.js';
import { ISDUODA } from '../piesiniai/index.js';

const PAB = { gera: ['g2', 'Gerai išsisukai.'], vidutine: ['g1', 'Praslydai, bet brangiai.'], bloga: ['g0', 'Baigėsi prastai. Gerai, kad čia tik telefonas.'] };

export function situacija(id) {
  const s = situacijaPagal(id);
  if (!s) return null;
  const gr = grotuvas({ sritis: s.sritis, isKur: '#/', pavadinimas: s.v });
  let kelias = [], ziedas = 0;
  const gylis = ilgiausias(s);
  const visos = Object.values(s.mazgai).filter((m) => m.pabaiga).length;
  const jau = () => { const n = (b.situacijos[s.id]?.rasta ?? []).filter((k) => s.mazgai[k]?.pabaiga).length;
    return n > 0 && h('p', { class: 'maza blankus' }, n < visos ? `Čia jau buvai. Radai ${n} iš ${visos} pabaigų, tad šįkart eik kitaip. Galima ir blogai, čia nieko neskauda.` : `Radai visas ${visos} pabaigas. Dabar pabandyk iš karto pataikyti į gerą.`); };
  const eik = (mazgas) => {
    const m = s.mazgai[mazgas];
    const i = kelias.length;
    if (m.pabaiga) {
      baikSituacija(s.id, m.pabaiga, Date.now(), mazgas);
      const [kl, antr] = PAB[m.pabaiga], p = pamokaPagal(s.pamoka);
      gr.rodyk({ i: gylis - 1, n: gylis, piesinys: m.pies ?? s.pies, turinys: [
        h('h2', { tabindex: '-1' }, m.a ?? antr),
        h('div', { class: `ats ${kl}` }, pastraipos(m.t)),
        h('p', { class: 'kl' }, 'Kas lėmė'), h('p', tekstas(m.kodel)),
        irankisPo(s.id, mazgas),
        kelias.length > 0 && h('details', h('summary', { style: 'cursor:pointer;font-weight:650;padding:8px 0' }, 'Tavo kelias'), h('div', { class: 'kelias' }, kelias.map((k) => h('p', tekstas(k))))),
        s.is && h('section', { class: 'is-ko' }, h('p', { class: 'kl' }, 'Iš ko tai sudėta'), h('ul', { class: 'sarasas' }, s.is.map((x) => { const q = pamokaPagal(x); return h('li', h('a', { href: `#/pamoka/${x}` }, h('span', { class: `zenkl ${b.baigtos[x] ? 'yra' : ''}` }, b.baigtos[x] ? pikt('varnele', 20) : '?'), h('span', h('b', q.v), h('br'), h('span', { class: 'maza blankus' }, SRITYS[q.sritis].v)))); }))),
        s.saltiniai && saltiniai(s),
      ].filter(Boolean), veiksmai: [
        m.pabaiga === 'gera' ? h('a', { class: 'pag pilnas', href: '#/' }, 'Į šiandieną') : h('button', { type: 'button', class: 'pag pilnas', onclick: () => { kelias = []; ziedas++; eik('pradzia'); } }, 'Dar kartą, kitaip'),
        h('div', { class: 'eilute' },
          m.pabaiga === 'gera' ? h('button', { type: 'button', class: 'sal', style: 'flex:1', onclick: () => { kelias = []; ziedas++; eik('pradzia'); } }, 'Kitas kelias') : h('a', { class: 'sal', style: 'flex:1', href: '#/' }, 'Į šiandieną'),
          p && h('a', { class: 'sal', style: 'flex:1', href: `#/pamoka/${p.id}` }, b.baigtos[p.id] ? 'Pakartoti pamoką' : 'Pamoka apie tai')),
      ] });
      return;
    }
    gr.rodyk({ i, n: gylis, piesinys: m.pies ?? s.pies, slepk: ISDUODA.has(m.pies ?? s.pies), turinys: [
      i === 0 && h('p', { class: 'zyma' }, s.is ? 'Savaitės atvejis · kelios bėdos iš karto' : 'Situacija'), i === 0 ? h('h2', { tabindex: '-1' }, s.v) : h('h2', { class: 'sr', tabindex: '-1' }, 'Kas toliau'),
      i === 0 && jau(), ...pastraipos(m.t), h('p', { class: 'kl' }, m.k ?? 'Ką darai?'),
      h('div', { class: 'var' }, maisyk(m.v, `${s.id}${mazgas}${ziedas}`).map((p) => h('div', { class: 'v' }, h('button', { type: 'button', onclick: () => { kelias.push(p.t); eik(p.i); } }, h('span', tekstas(p.t)))))),
    ].filter(Boolean) });
  };
  eik('pradzia');
  return { el: gr.el, baik: () => { gr.baik(); issaugok(); }, pavadinimas: s.v, pilnas: true };
}

/** Ilgiausias kelias iki pabaigos (mazgais) – eigos juostai. */
export function ilgiausias(s) {
  const eik = (m, matyti) => matyti.includes(m) ? 0 : s.mazgai[m].pabaiga ? 1 : 1 + Math.max(...s.mazgai[m].v.map((p) => eik(p.i, [...matyti, m])));
  return eik('pradzia', []);
}
