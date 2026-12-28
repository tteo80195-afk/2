// Pamokos žingsniai. Kiekvienas grąžina elementų sąrašą; kai galima eiti toliau, kviečia leisk(true).
import { h, tekstas, pastraipos, maisyk, pikt, pranesk } from '../ui.js';
import { zaislas } from './zaisk.js';

const ISVADA = { 2: 'Geras pasirinkimas.', 1: 'Pusiau.', 0: 'Prastas pasirinkimas.' };
const ZEN = { 2: '✓', 1: '~', 0: '×' };
const antr = (t) => h('h2', { tabindex: '-1' }, tekstas(t));

/** Pasirinkimai su pasekmėmis. Po pirmo pasirinkimo galima paspausti ir kitus – pažiūrėti, kas būtų buvę. */
export function variantai(v, sekla, { onPirmas, vienas = false, teisinga = false }) {
  let pirmas = null; const atverti = new Map();
  const dez = h('div', { class: 'var' });
  for (const p of maisyk(v, sekla)) {
    const id = `p${Math.random().toString(36).slice(2)}`;
    const tasku = h('span', { class: 'taskas', 'aria-hidden': 'true' });
    const atverk = () => {
      el.dataset.atv = 1;
      el.classList.remove('blanki');
      el.classList.add(`g${p.g}`);
      tasku.textContent = ZEN[p.g];
      mygt.append(h('span', { class: 'sr' }, { 2: ' – geras pasirinkimas', 1: ' – pusiau', 0: ' – prastas pasirinkimas' }[p.g]));
      if (p.p) el.append(h('div', { class: 'pasek', id }, tekstas(p.p)));
    };
    const mygt = h('button', { type: 'button', onclick: () => {
      if (el.dataset.atv) return;
      atverk();
      let rodyti = el; const pr = [ISVADA[p.g], p.p];
      if (!pirmas) {
        pirmas = p;
        for (const kt of dez.children) if (kt !== el) { if (vienas) { kt.firstChild.disabled = true; } kt.classList.add('blanki'); }
        rodyti = onPirmas(p) ?? el;
        // Suklydus geresnis kelias atsiveria pats, kad nereikėtų spėlioti.
        if (teisinga && p.g !== 2) { const [g, a] = [...atverti].find(([x]) => x.g === 2) ?? []; if (g) { a(); rodyti = dez; pr.push(`Geriau taip: ${g.t}.`, g.p); } }
      }
      if (teisinga) pranesk(pr.filter(Boolean).join(' '));
      parodyk(rodyti);
    } }, tasku, h('span', tekstas(p.t)));
    const el = h('div', { class: 'v' }, mygt);
    atverti.set(p, atverk); dez.append(el);
  }
  return dez;
}

const Z = {
  scena(z, { leisk, sekla }) {
    leisk(false);
    // Jei pasakojimas baigiasi savo klausimu, antro „Ką darai?“ nebereikia.
    const [, t = z.t, kl] = (!z.k && z.t.match(/^(.+[.!…“])\s+([^.!?…\n]{4,}\?)$/s)) || [];
    const dar = h('p', { class: 'maza blankus', hidden: true }, 'Smalsu, kuo baigtųsi kitaip? Paspausk.');
    return [z.a ? antr(z.a) : h('h2', { class: 'sr', tabindex: '-1' }, 'Istorija'), ...pastraipos(t), h('p', { class: 'kl' }, z.k ?? kl ?? 'Ką darai?'),
      variantai(z.v, sekla, { teisinga: true, onPirmas: () => { dar.hidden = z.v.length < 3; leisk(true); } }), dar];
  },
  aiskink(z) { return [antr(z.a), ...pastraipos(z.t)]; },
  citata(z) {
    return [z.a ? antr(z.a) : h('h2', { class: 'sr', tabindex: '-1' }, z.is), h('blockquote', h('p', z.c), h('cite', z.is)), ...pastraipos(z.t),
      !z.patikrinta && h('p', { class: 'maza blankus' }, 'Nepatikrinta su oficialiu šaltiniu.')];
  },
  mitas(z, { leisk, sekla }) {
    leisk(false);
    const ats = h('div', { role: 'status' });
    const dez = h('div', { class: 'tn' });
    const mk = (t, reiksme) => {
      const b = h('button', { type: 'button', onclick: () => {
        const ok = reiksme === z.tiesa;
        for (const x of dez.children) x.firstChild.disabled = true;
        b.parentElement.classList.add(ok ? 'g2' : 'g0');
        ats.append(h('div', { class: `ats g${ok ? 2 : 0}` }, h('b', { class: 'v1' }, ok ? (z.tiesa ? 'Taip, tai tiesa.' : 'Teisingai, tai mitas.') : z.tiesa ? 'Ne, tai tiesa.' : 'Ne, tai mitas.'), tekstas(z.p)));
        leisk(true); parodyk(ats); toliau();
      } }, t);
      return h('div', { class: 'v' }, b);
    };
    dez.append(mk('Tiesa', true), mk('Mitas', false));
    return [h('p', { class: 'blankus' }, 'Tiesa ar mitas?'), antr(z.t), dez, ats];
  },
  eile(z, { leisk, sekla }) {
    leisk(false);
    let tv = maisyk(z.v, sekla);
    if (tv.every((x, i) => x === z.v[i])) tv = [...tv.slice(1), tv[0]];
    const ol = h('ol', { class: 'eil' }), ats = h('div', { role: 'status' });
    let baigta = false;
    const pies = (fok) => {
      ol.replaceChildren(...tv.map((t, i) => {
        const kelk = (d) => () => { [tv[i], tv[i + d]] = [tv[i + d], tv[i]]; pies([i + d, d]); };
        return h('li', { class: baigta ? (t === z.v[i] ? 'g2' : 'g0') : '' }, h('span', { class: 'nr' }, `${i + 1}.`), h('span', { class: 't' }, tekstas(t)),
          !baigta && h('button', { type: 'button', 'aria-label': `Aukštyn: ${t}`, disabled: i === 0, onclick: kelk(-1) }, pikt2('M6 14l6-6l6 6')),
          !baigta && h('button', { type: 'button', 'aria-label': `Žemyn: ${t}`, disabled: i === tv.length - 1, onclick: kelk(1) }, pikt2('M6 10l6 6l6-6')));
      }));
      if (fok) { const m = ol.children[fok[0]].querySelectorAll('button'); (m[fok[1] < 0 ? 0 : 1].disabled ? m[fok[1] < 0 ? 1 : 0] : m[fok[1] < 0 ? 0 : 1]).focus(); }
    };
    const tikr = h('button', { type: 'button', class: 'sal', onclick: () => {
      baigta = true; const vietoj = tv.filter((x, i) => x === z.v[i]).length, ok = vietoj === tv.length;
      pies(); tikr.remove();
      ats.append(h('div', { class: `ats g${ok ? 2 : 1}` }, h('b', { class: 'v1' }, ok ? 'Tiksliai tokia eilė.' : `${vietoj * 2 >= tv.length ? 'Beveik.' : 'Dar ne.'} Teisinga eilė tokia:`),
        !ok && h('ol', { style: 'padding-left:1.3em;margin-bottom:8px' }, z.v.map((x) => h('li', tekstas(x)))), tekstas(z.p)));
      leisk(true); parodyk(ats); toliau();
    } }, 'Tikrinu');
    pies();
    return [antr(z.k), ol, tikr, ats];
  },
  spek(z, { leisk }) {
    leisk(false);
    const f = (n) => Number(n).toLocaleString('lt-LT') + (z.vnt ? ` ${z.vnt}` : '');
    const prad = z.min + Math.round((z.max - z.min) / 2 / z.zing) * z.zing;
    let judino = false; // nejudintas slankiklis – ne spėjimas, už jį negiriam
    const out = h('output', f(prad)), ats = h('div', { role: 'status' });
    const r = h('input', { type: 'range', min: String(z.min), max: String(z.max), step: String(z.zing), value: String(prad), 'aria-label': z.k, oninput: () => { judino = true; out.textContent = f(r.value); } });
    const b = h('button', { type: 'button', class: 'sal', onclick: () => {
      r.disabled = true; b.remove();
      const arti = Math.abs(r.value - z.ats) <= (z.paklaida ?? (z.max - z.min) * 0.12);
      ats.append(h('div', { class: `ats g${arti ? 2 : 1}` }, h('b', { class: 'v1' }, `${arti ? (judino ? 'Beveik į dešimtuką.' : 'Per vidurį, ir beveik pataikyta.') : r.value < z.ats ? 'Daugiau.' : 'Mažiau.'} Tikras atsakymas: ${(z.atsT ?? f(z.ats)).replace(/\.$/, '')}.`), tekstas(z.p)));
      leisk(true); parodyk(ats); toliau();
    } }, 'Spėju');
    return [h('p', { class: 'blankus' }, 'Spėk iš akies'), antr(z.k), h('div', { class: 'spek' }, out, r, h('div', { class: 'skale maza blankus' }, h('span', f(z.min)), h('span', f(z.max)))), b, ats];
  },
  /** Žaislas: jo piešinys eina į viršutinę pamokos dalį vietoj įprasto. */
  zaisk(z, ap) { const { scena, turinys } = zaislas(z.kas, ap); ap.scena?.(scena); return [h('p', { class: 'blankus kviecia' }, 'Pajudink ir pažiūrėk'), antr(z.a), z.t && h('p', { class: 'izanga' }, tekstas(z.t)), ...turinys]; },
  daryk(z, ap) { return [h('p', { class: 'blankus' }, 'Pabandyk dabar'), antr(z.a), ...pastraipos(z.t), IRANKIAI[z.kas](z, ap)]; },
};
const pikt2 = (d) => { const p = pikt('atgal'); p.firstElementChild.setAttribute('d', d); return p; };

const IRANKIAI = {
  /** Kvėpavimas: įkvėpk z.i s, iškvėpk z.o s, z.kartu kartų. */
  kvepavimas(z, { valymas }) {
    const sk = h('span', 'Pradėk'), rut = h('div', { class: 'kvep' }, sk), busena = h('p', { class: 'maza blankus', role: 'status' }, `${z.kartu} ramūs įkvėpimai. Nereikia tempti per jėgą.`);
    let t = null;
    const b = h('button', { type: 'button', class: 'sal', onclick: () => {
      let n = 0; b.disabled = true;
      const ik = () => {
        if (n++ >= z.kartu) { sk.textContent = 'Viskas'; b.disabled = false; b.textContent = 'Dar kartą'; busena.textContent = 'Kaip pečiai? Turėtų būti nusileidę.'; return; }
        busena.textContent = `${n} iš ${z.kartu}`;
        sk.textContent = 'Įkvėpk'; rut.style.transitionDuration = `${z.i}s`; rut.classList.add('didelis');
        t = setTimeout(() => { sk.textContent = 'Iškvėpk'; rut.style.transitionDuration = `${z.o}s`; rut.classList.remove('didelis'); t = setTimeout(ik, z.o * 1000); }, z.i * 1000);
      };
      ik();
    } }, 'Pradėti');
    valymas(() => clearTimeout(t));
    return h('div', { class: 'irankis' }, rut, busena, b);
  },
  /** Pulsas: baksnok į taktą, skaičiuojam dūžius per minutę. */
  pulsas(z) {
    const laikai = [], sk = h('div', { class: 'laikas' }, '–'), bus = h('p', { class: 'maza blankus', role: 'status' }, 'Pirštais rask pulsą kakle ar rieše ir baksnok kartu su juo.');
    const b = h('button', { type: 'button', class: 'pag', onclick: () => {
      const d = performance.now(); if (laikai.length && d - laikai.at(-1) > 3000) laikai.length = 0;
      laikai.push(d); if (laikai.length > 12) laikai.shift();
      if (laikai.length >= 5) { sk.textContent = Math.round(60000 * (laikai.length - 1) / (laikai.at(-1) - laikai[0])); bus.textContent = 'dūžių per minutę'; } else { sk.textContent = '…'; bus.textContent = `Dar ${5 - laikai.length}`; }
    } }, 'Bakst');
    return h('div', { class: 'irankis' }, sk, bus, b);
  },
  laikmatis(z, { valymas }) {
    let liko = z.sek, t = null, iki = 0; const f = () => `${Math.floor(liko / 60)}:${String(liko % 60).padStart(2, '0')}`;
    const sk = h('div', { class: 'laikas' }, f());
    const b = h('button', { type: 'button', class: 'sal', onclick: () => {
      if (t) { clearInterval(t); t = null; b.textContent = 'Tęsti'; return; }
      if (liko === 0) liko = z.sek;
      iki = Date.now() + liko * 1000; b.textContent = 'Stabdyti';
      t = setInterval(() => { liko = Math.max(0, Math.round((iki - Date.now()) / 1000)); sk.textContent = f(); if (!liko) { clearInterval(t); t = null; b.textContent = 'Dar kartą'; } }, 250);
    } }, 'Paleisti');
    valymas(() => clearInterval(t));
    return h('div', { class: 'irankis' }, sk, b);
  },
  sarasas(z) { return h('ul', { class: 'zymeti' }, z.v.map((x) => h('li', h('label', h('input', { type: 'checkbox' }), h('span', tekstas(x)))))); },
};
/** Paspaustas mygtukas dingo ar išsijungė – klaviatūros vieta neturi dingti kartu. */
const toliau = () => document.querySelector('.grot-a .pag')?.focus({ preventScroll: true });
export const IRANKIU_VARDAI = Object.keys(IRANKIAI);
export const ZINGSNIU_TIPAI = Object.keys(Z);

/** Atsakymas po mygtuku nesimato – pastumiam jį į akis. */
export const parodyk = (el) => requestAnimationFrame(() => { if (!el?.isConnected) return; el.style.scrollMarginBottom = `${(document.querySelector('.grot-a')?.offsetHeight ?? 0) + 14}px`; el.scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'instant' : 'smooth' }); });

export function zingsnis(z, aplinka) { return Z[z.tipas](z, aplinka).flat().filter(Boolean); }
