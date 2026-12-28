import { h, svg, pikt, kiek, kab, savDiena, data, tekstas } from '../ui.js';
import { SRITYS, srZenklas } from '../sritys.js';
import { pamokos, visosPamokos, keliai, keliasPagal, situacijos, pamokaPagal, situacijaPagal, klausimasPagal } from '../../turinys/index.js';
import { b, pradetaPamoka } from '../busena.js';
import { diegimoKortele } from '../diegimas.js';
import { dienosPlanas, dienosPriminimas, kitaSituacija, kitaPamoka, pertrauka } from '../planas.js';
import { sveikinimas, kartojimoTekstas, kartojimoMin } from '../sveikinimai.js';
import { piesinys, slaptas, ISDUODA } from '../piesiniai/index.js';
import { prognoze } from '../kartojimas.js';
import { pratybuPriminimas } from './pratybos.js';
import { issukioKortele } from './issukis.js';
import { paaiskinkKortele } from './paaiskink.js';
import { savaitesKortele } from './rankoms.js';
import { irodymoKortele } from './irodymas.js';
import { kopijosPriminimas } from './kopija.js';
import { darbuKorteles } from './darbas.js';

export function siandien() {
  const dp = dienosPlanas(b, { pamokos, situacijos, keliai }, Date.now());
  const p = pamokaPagal(dp.pamoka.id), s = situacijaPagal(dp.situacija.id);
  const zingsniai = [
    { a: 'Prisimink', t: dp.kartojimas.kiek ? kiek(dp.kartojimas.kiek, 'klausimas', 'klausimai', 'klausimų') + ' iš ankstesnių pamokų' : Object.keys(b.korteles).length ? rytojKartosi() : 'Rytoj paklausiu, ką atsimeni', href: dp.kartojimas.kiek && '#/kartojimas', yra: dp.kartojimas.atlikta, nera: !dp.kartojimas.kiek },
    (p || !dp.forma) && { a: dp.forma ? 'Sena pamoka' : 'Pamoka', t: p ? p.v : dp.pamoka.atidek ? 'Šiandien be naujos: pirma sutvirtinam tai, ką jau žinai' : 'Visos pamokos baigtos', href: p && `#/pamoka/${p.id}`, yra: dp.pamoka.atlikta, nera: !p },
    { a: 'Situacija', t: s ? (dp.situacija.poPamokos && !dp.situacija.atlikta ? `${s.v} – po pamokos` : s.v) : 'Atsiras po pirmos pamokos', href: s && (!dp.situacija.poPamokos || dp.situacija.atlikta) && `#/situacija/${s.id}`, yra: dp.situacija.atlikta, nera: !s },
  ].filter(Boolean);
  const dabar = zingsniai.findIndex((z) => !z.yra && !z.nera), kas = zingsniai[dabar]?.a;

  // Didysis plakatas rodo tik vieną dalyką – tą, kurį verta daryti dabar.
  let pl; const klausia = (x) => x.zingsniai.some((z) => z.tipas !== 'eile' && (z.pies ?? x.pies) === x.pies && slaptas(z, x.pies));
  if (kas === 'Prisimink') {
    const n = dp.kartojimas.kiek, { k, pamoka } = klausimasPagal(dp.kartojimas.pirma);
    pl = { slepk: true, sr: pamoka.sritis, pies: pamoka.pies, zyma: `Prisimeni? · apie ${kartojimoMin(n)} min.`, v: k.k.replaceAll('**', ''), t: kartojimoTekstas(b, dp, pamoka.id, Date.now()), m: 'Prisiminti', href: '#/kartojimas' };
  }
  else if (kas && kas !== 'Situacija') { const tes = pradetaPamoka(p.id); pl = { slepk: klausia(p), sr: p.sritis, pies: p.pies, zyma: `${p.kelias ? `${keliasPagal(p.kelias).v} · ${p.nr} iš ${keliasPagal(p.kelias).pamokos.length}` : SRITYS[p.sritis].v} · ${p.min} min.`, v: p.v, t: dp.forma ? 'Iš visų pamokų šitą dabar atsimeni silpniausiai. Kelios minutės, ir vėl tvarka.' : p.kabliukas, m: tes ? `Tęsti (${tes + 1} iš ${p.zingsniai.length + 1})` : dp.forma ? 'Atgaivinti' : 'Pradėti', href: `#/pamoka/${p.id}` }; }
  else if (kas) pl = { slepk: ISDUODA.has(s.pies), sr: s.sritis, pies: s.pies, zyma: `Situacija · ${SRITYS[s.sritis].v}`, v: s.v, t: b.situacijos[s.id] ? `${s.kabliukas} Čia jau buvai, tad šįkart eik kitu keliu.` : b.baigtos[s.pamoka] ? s.kabliukas : `${s.kabliukas} Pamokos apie tai dar nebuvo, tad eik nuojauta.`, m: 'Į situaciją', href: `#/situacija/${s.id}` };
  else {
    const kp = pamokaPagal(kitaPamoka(b, pamokos, keliai));
    pl = { sr: p?.sritis ?? 'pinigai', pies: 'diena', zyma: `${savDiena(Date.now())}, ${data(Date.now())}`, v: 'Diena padaryta', t: `Šiandienai viskas.${kp ? ` Kita pamoka – ${kab(kp.v)}.` : ''}`, m: kp ? 'Noriu dar vienos pamokos' : 'Noriu dar vienos situacijos', href: kp ? `#/pamoka/${kp.id}` : `#/situacija/${kitaSituacija(b, situacijos, pamokos)}` };
  }

  const el = h('main', { class: 'lapas' },
    h('div', { class: 'virsus' }, h('h1', sveikinimas(b, dp, Date.now())), h('a', { class: 'ikona', href: '#/nustatymai', 'aria-label': 'Nustatymai' }, b.nustatymai.sriftas === 'didziausias' ? h('b', 'Aa') : pikt('nustatymai'))),
    h('div', { class: 'siandien' },
      h('section', { class: `plakatas didysis${pl.slepk ? ' slepk' : ''}`, style: { '--sritis': `var(--${pl.sr})` } }, svg(piesinys(pl.pies)),
        h('div', { class: 'apie' }, h('p', { class: 'zyma' }, pl.zyma), h('h2', pl.v), h('p', pl.t), h('div', { class: 'eilute' }, h('a', { class: 'pag', href: pl.href }, pl.m, pikt('pirmyn', 20)), kas === 'Prisimink' && p && !dp.pamoka.atlikta && h('a', { class: 'sal', href: `#/pamoka/${p.id}` }, 'Pradėti nuo pamokos')))),
      h('div', { class: 'salia tarpas' },
        pratybuPriminimas(),
        irodymoKortele() ?? savaitesKortele(),
        ...darbuKorteles(),
        h('section', { class: 'kort', style: 'padding:12px' }, h('h2', { class: 'sr' }, 'Šiandienos planas'),
          h('div', { class: 'eiga3' }, zingsniai.map((z, i) => {
            const vid = [h('span', { class: `zenkl ${z.yra ? 'yra' : i === dabar ? 'dabar' : ''}` }, z.yra ? pikt('varnele', 20) : String(i + 1)), h('span', h('b', z.a, z.yra && h('span', { class: 'sr' }, ' – padaryta')), h('span', { class: 'maza blankus' }, z.t))];
            return z.href ? h('a', { href: z.href }, vid) : h('div', { class: 'neturi' }, vid);
          }))),
        savaite(), ...keliai.map((k) => paaiskinkKortele(k, true)), kelioKvietimas(),
        dp.forma && h('section', { class: 'kort' }, h('h3', 'Palaikom formą'), h('p', { class: 'maza blankus' }, `Visos ${visosPamokos.length} pamokos baigtos. Dabar kasdien trumpai: keli klausimai ir viena situacija kitu keliu. Kartą per savaitę – sena pamoka, kurią labiausiai pamiršai. Ir vienas iššūkis be telefono.`)),
        issukioKortele(),
        primink(), kopijosPriminimas(),
        Object.keys(b.baigtos).length > 0 && diegimoKortele(true))));
  return { el, pavadinimas: 'Šiandien' };
}

/** Kada ir kiek klausimų ateis, jei šiandien jų nebėra. */
function rytojKartosi() {
  const pr = prognoze(Object.fromEntries(Object.entries(b.korteles).filter(([id]) => klausimasPagal(id))), Date.now(), 60), d = pr.findIndex((x, i) => i > 0 && x > 0);
  return d < 0 ? 'Šiandien nėra ko kartoti' : `${d === 1 ? 'Rytoj' : `Po ${kiek(d, 'dienos', 'dienų', 'dienų')}`} – ${kiek(pr[d], 'klausimas', 'klausimai', 'klausimų')}`;
}

function primink() {
  const x = dienosPriminimas(b, visosPamokos, Date.now());
  return x && h('section', { class: 'kort primink tarpas', style: { '--sritis': `var(--${x.p.sritis})`, gap: '8px' } }, h('h3', { class: 'zyma' }, `Iš pamokos · ${x.p.v}`), h('p', tekstas(x.t)));
}

/** Pirma savaitė baigta, o kelio dar nėra: siūlom, bet neperšam. */
function kelioKvietimas() {
  if (keliai.some((k) => k.id === b.kelias && k.pamokos.some((p) => !b.baigtos[p.id])) || !b.planas.length || b.planas.some((id) => !b.baigtos[id])) return null;
  const k = keliai.find((x) => x.pamokos.some((p) => !b.baigtos[p.id]));
  return k && h('a', { class: 'kort kelias-k', href: `#/kelias/${k.id}`, style: { '--sritis': `var(--${k.sritis})` } }, svg(piesinys(k.pamokos[0].pies)), h('span', h('b', `Nori suprasti iki galo? „${k.v}“`), h('br'), h('span', { class: 'maza blankus' }, k.apie)));
}

function savaite() {
  const sarasas = b.planas.map(pamokaPagal).filter(Boolean);
  const baigta = sarasas.filter((p) => b.baigtos[p.id]).length;
  if (!sarasas.length || baigta === sarasas.length) return null;
  const dabar = sarasas.findIndex((p) => !b.baigtos[p.id]);
  return h('section', { class: 'kort' }, h('h3', 'Pirmos septynios'), h('p', { class: 'maza blankus' }, baigta ? `${baigta} iš ${sarasas.length}. ${pertrauka(b, Date.now()) >= 2 ? 'Praleidai dieną? Nieko, planas palaukė.' : `Toliau – ${kab(sarasas[dabar].v)}.`}` : 'Po vieną iš kiekvienos srities. Praleisi dieną – planas palauks.'),
    h('div', { class: 'savaite' }, sarasas.map((p, i) => h('a', { href: `#/pamoka/${p.id}`, class: b.baigtos[p.id] ? 'yra' : i === dabar ? 'dabar' : '', style: { '--sritis': `var(--${p.sritis})` }, 'aria-label': `${i + 1} diena: ${p.v}${b.baigtos[p.id] ? ' (baigta)' : ''}`, title: p.v }, svg(srZenklas(p.sritis)), b.baigtos[p.id] && pikt('varnele', 28)))));
}
