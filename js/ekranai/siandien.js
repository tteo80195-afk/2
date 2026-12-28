import { h, svg, pikt, kiek, savDiena, data, tekstas } from '../ui.js';
import { SRITYS, srZenklas } from '../sritys.js';
import { pamokos, situacijos, pamokaPagal, situacijaPagal, klausimasPagal } from '../../turinys/index.js';
import { b } from '../busena.js';
import { diegimoKortele } from '../diegimas.js';
import { dienosPlanas, dienosPriminimas } from '../planas.js';
import { piesinys } from '../piesiniai/index.js';
import { issukioKortele } from './issukis.js';
import { darbuKorteles } from './darbas.js';

const VALANDA = () => new Date().getHours();
function sveikas(dp) {
  const v = VALANDA(), n = Object.keys(b.baigtos).length;
  if (dp.pamoka.atlikta && (dp.situacija.atlikta || !dp.situacija.id) && !dp.kartojimas.kiek) return v >= 21 ? 'Viskas. Eik miegoti.' : 'Šiandienai užtenka.';
  if (n === 0) return 'Na, pradedam.';
  if (v < 5) return 'Dar nemiegi?';
  if (v < 11) return 'Labas rytas.';
  if (v < 18) return 'Labas. Turi 10 minučių?';
  return 'Prieš vakarą – trumpai.';
}

export function siandien() {
  const dp = dienosPlanas(b, { pamokos, situacijos }, Date.now());
  const p = pamokaPagal(dp.pamoka.id), s = situacijaPagal(dp.situacija.id);
  const zingsniai = [
    { a: 'Prisimink', t: dp.kartojimas.kiek ? kiek(dp.kartojimas.kiek, 'klausimas, kurį', 'klausimai, kuriuos', 'klausimų, kuriuos') + ' pradedi pamiršti' : Object.keys(b.korteles).length ? (dp.kartojimas.atlikta ? 'Padaryta' : 'Šiandien nėra ko kartoti') : 'Rytoj paklausiu, ką atsimeni', href: dp.kartojimas.kiek && '#/kartojimas', yra: dp.kartojimas.atlikta, nera: !dp.kartojimas.kiek },
    { a: 'Pamoka', t: p ? p.v : 'Visos pamokos baigtos', href: p && `#/pamoka/${p.id}`, yra: dp.pamoka.atlikta, nera: !p },
    { a: 'Situacija', t: s ? s.v : 'Atsiras po pirmos pamokos', href: s && `#/situacija/${s.id}`, yra: dp.situacija.atlikta, nera: !s },
  ];
  const dabar = zingsniai.findIndex((z) => !z.yra && !z.nera);

  // Didysis plakatas rodo tik vieną dalyką – tą, kurį verta daryti dabar.
  let pl; const klausia = (x) => x.zingsniai.some((z) => z.tipas === 'spek' && (z.pies ?? x.pies) === x.pies);
  if (dabar === 0) {
    const n = dp.kartojimas.kiek, { k, pamoka } = klausimasPagal(dp.kartojimas.pirma);
    pl = { slepk: true, sr: pamoka.sritis, pies: pamoka.pies, zyma: `Prisimeni? · apie ${Math.max(1, Math.round(n / 3))} min.`, v: k.k.replaceAll('**', ''), t: n > 1 ? `Galva šitą kaip tik ruošiasi išmesti. Ir dar ${kiek(n - 1, 'klausimą', 'klausimus', 'klausimų')}.` : 'Galva šitą kaip tik ruošiasi išmesti. Vienas klausimas, ir viskas.', m: 'Prisiminti', href: '#/kartojimas' };
  }
  else if (dabar === 1) pl = { slepk: klausia(p), sr: p.sritis, pies: p.pies, zyma: `${SRITYS[p.sritis].v} · ${p.min} min.`, v: p.v, t: p.kabliukas, m: 'Pradėti', href: `#/pamoka/${p.id}` };
  else if (dabar === 2) pl = { sr: s.sritis, pies: s.pies, zyma: `Situacija · ${SRITYS[s.sritis].v}`, v: s.v, t: s.kabliukas, m: 'Į situaciją', href: `#/situacija/${s.id}` };
  else {
    const kp = pamokos.find((x) => !b.baigtos[x.id] && x.id !== p?.id);
    pl = { sr: p?.sritis ?? 'pinigai', pies: 'diena', zyma: `${savDiena(Date.now())}, ${data(Date.now())}`, v: 'Diena padaryta', t: 'Grįžk rytoj. Tarp dienų galva pati sudėlioja, ką šiandien matei, tad skubėti nėra kur.', m: kp ? 'Noriu dar vienos pamokos' : 'Peržiūrėti sritis', href: kp ? `#/pamoka/${kp.id}` : '#/sritys' };
  }

  const el = h('main', { class: 'lapas' },
    h('div', { class: 'virsus' }, h('h1', sveikas(dp)), h('a', { class: 'ikona', href: '#/nustatymai', 'aria-label': 'Nustatymai' }, pikt('nustatymai'))),
    h('div', { class: 'siandien' },
      h('section', { class: `plakatas didysis${pl.slepk ? ' slepk' : ''}`, style: { '--sritis': `var(--${pl.sr})` } }, svg(piesinys(pl.pies)),
        h('div', { class: 'apie' }, h('p', { class: 'zyma' }, pl.zyma), h('h2', pl.v), h('p', pl.t), h('a', { class: 'pag', href: pl.href }, pl.m, pikt('pirmyn', 20)))),
      h('div', { class: 'salia tarpas' },
        ...darbuKorteles(),
        h('section', { class: 'kort', style: 'padding:12px' }, h('h2', { class: 'sr' }, 'Šiandienos planas'),
          h('div', { class: 'eiga3' }, zingsniai.map((z, i) => {
            const vid = [h('span', { class: `zenkl ${z.yra ? 'yra' : i === dabar ? 'dabar' : ''}` }, z.yra ? pikt('varnele', 20) : String(i + 1)), h('span', h('b', z.a, z.yra && h('span', { class: 'sr' }, ' – padaryta')), h('span', { class: 'maza blankus' }, z.t))];
            return z.href ? h('a', { href: z.href }, vid) : h('div', { class: 'neturi' }, vid);
          }))),
        savaite(),
        issukioKortele(),
        primink(),
        Object.keys(b.baigtos).length > 0 && diegimoKortele(true))));
  return { el, pavadinimas: 'Šiandien' };
}

function primink() {
  const x = dienosPriminimas(b, pamokos, Date.now());
  return x && h('section', { class: 'kort primink tarpas', style: { '--sritis': `var(--${x.p.sritis})`, gap: '8px' } }, h('h3', { class: 'zyma' }, `Jau žinai · ${x.p.v}`), h('p', tekstas(x.t)));
}

function savaite() {
  const sarasas = b.planas.map(pamokaPagal).filter(Boolean);
  const baigta = sarasas.filter((p) => b.baigtos[p.id]).length;
  if (!sarasas.length || baigta === sarasas.length) return null;
  const dabar = sarasas.findIndex((p) => !b.baigtos[p.id]);
  return h('section', { class: 'kort' }, h('h3', 'Pirmos septynios'), h('p', { class: 'maza blankus' }, baigta ? `${baigta} iš ${sarasas.length}. Praleidai dieną? Nieko, planas palauks.` : 'Po vieną iš kiekvienos srities. Praleidi dieną – planas palaukia.'),
    h('div', { class: 'savaite' }, sarasas.map((p, i) => h('a', { href: `#/pamoka/${p.id}`, class: b.baigtos[p.id] ? 'yra' : i === dabar ? 'dabar' : '', style: { '--sritis': `var(--${p.sritis})` }, 'aria-label': `${i + 1} diena: ${p.v}${b.baigtos[p.id] ? ' (baigta)' : ''}`, title: p.v }, svg(srZenklas(p.sritis)), b.baigtos[p.id] && pikt('varnele', 28)))));
}
