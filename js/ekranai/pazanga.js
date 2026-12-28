import { h, svg, kiek, savDiena } from '../ui.js';
import { SRITYS, SRICIU_ID, srZenklas } from '../sritys.js';
import { pamokos, klausimasPagal, situacijos } from '../../turinys/index.js';
import { b } from '../busena.js';
import { sritiesPazanga } from '../planas.js';
import { prognoze, laikasKartoti, pridekDienu, atmintis } from '../kartojimas.js';
import { geriausias } from './ritmas.js';
import { irodymoSantrauka } from './irodymas.js';
import { issukiuIstorija } from './issukis.js';

export function pazanga() {
  const dabar = Date.now(), n = Object.keys(b.baigtos).length, sk = Object.keys(b.korteles).filter(klausimasPagal);
  const tvirtos = sk.filter((id) => b.korteles[id].S >= 21).length;
  if (!n) return { pavadinimas: 'Pažanga', el: h('main', { class: 'lapas' }, h('div', { class: 'virsus' }, h('h1', 'Kol kas tuščia')), h('section', { class: 'kort tarpas', style: 'max-width:560px' }, h('p', 'Čia matysi ne taškus ir ne ugneles, o ką iš tikrųjų dar prisimeni. Pradėk nuo vienos pamokos.'), h('a', { class: 'pag', href: '#/' }, 'Į šiandieną'))) };
  const pr = prognoze(Object.fromEntries(sk.map((id) => [id, b.korteles[id]])), dabar), max = Math.max(1, ...pr);
  const val = Object.values(b.dienos).reduce((s, x) => s + x, 0), min = Math.round(val / 60);
  const due = laikasKartoti(b.korteles, dabar).filter(klausimasPagal).length;
  return { pavadinimas: 'Pažanga', el: h('main', { class: 'lapas' },
    h('div', { class: 'virsus' }, h('h1', 'Kas liko galvoje')),
    h('div', { class: 'dvi' },
      h('div', { class: 'tarpas' },
        h('section', { class: 'kort atm' }, h('p', { class: 'blankus maza' }, 'Šviesi juosta – kiek pamokų matei. Sodri – kiek iš to, spėju, prisimintum dabar. Ji pati lėtai mažėja, o pakartojus vėl užauga.'),
          SRICIU_ID.map((id) => { const p = sritiesPazanga(b, id, pamokos, dabar), m = 100 * p.baigta / Math.max(1, p.viso);
            return h('a', { class: 'atm-e', href: `#/sritis/${id}`, style: { '--sritis': `var(--${id})`, 'text-decoration': 'none' } }, svg(srZenklas(id)), h('b', SRITYS[id].v), h('span', { class: 'maza blankus' }, p.baigta ? `${p.baigta} iš ${p.viso}${p.atmintis !== null ? ` · ${Math.round(p.atmintis * 100)} %` : ' · dar netikrinta'}` : 'dar ne'), h('div', { class: 'atm-j' }, h('i', { style: `width:${m}%` }), h('i', { style: `width:${m * (p.atmintis ?? 0)}%` }))); }))),
      h('div', { class: 'tarpas' },
        h('section', { class: 'kort tarpas' }, h('h2', 'Ką kartosi artimiausiu metu'), h('div', { class: 'stulp' }, pr.map((x, i) => h('div', { class: x ? '' : 'nul' }, h('b', x || ''), h('i', { style: `height:${x ? Math.max(8, 80 * x / max) : 4}px` }), i === 0 ? 'šiand.' : savDiena(pridekDienu(dabar, i) + 36e5 * 8).slice(0, 3)))),
          due > 0 && h('a', { class: 'pag', href: '#/kartojimas' }, `Prisiminti dabar (${due})`)),
        h('section', { class: 'kort tarpas' }, h('h2', 'Trumpai apie tave'), h('p', `${kiek(n, 'pamoka', 'pamokos', 'pamokų')}, ${kiek(Object.keys(b.situacijos).filter((id) => situacijos.some((s) => s.id === id)).length, 'situacija', 'situacijos', 'situacijų')}, ${kiek(b.issukiai.length + Object.values(b.darbai).filter((d) => d.b === 'padaryta').length, 'darbas', 'darbai', 'darbų')} tikrame gyvenime.`), h('p', tvirtos ? `${kiek(tvirtos, 'atsakymas įsitvirtino', 'atsakymai įsitvirtino', 'atsakymų įsitvirtino')} taip, kad kartoti reikės tik po trijų savaičių ar vėliau.` : 'Tvirtai įsiminti dalykai čia atsiras po kelių pakartojimų.'), min > 0 && h('p', { class: 'blankus maza' }, `Iš viso ${kiek(min, 'minutė', 'minutės', 'minučių')}. ${min < 35 ? 'Trumpiau nei viena serialo serija.' : `Tiek pat, kiek ${kiek(Math.round(min / 45), 'serialo serija', 'serialo serijos', 'serialo serijų')}.`}`)),
        slysta(sk, dabar),
        b.ritmas && h('section', { class: 'kort tarpas' }, h('h2', 'Gaivinimo ritmas'), h('p', `Geriausias bandymas: ${geriausias()}`), h('a', { class: 'sal', style: 'justify-self:start', href: '#/ritmas' }, 'Pabandyti dar')),
        irodymoSantrauka(), issukiuIstorija()))) };
}

/** Trys klausimai, kurių atsakymai greičiausiai jau slysta iš galvos. */
function slysta(sk, dabar) {
  const r = sk.map((id) => ({ id, k: b.korteles[id] })).filter(({ k }) => k.kartai > 0 && (k.klaidos > 0 || atmintis([k], dabar) < 0.9))
    .sort((x, y) => atmintis([x.k], dabar) - atmintis([y.k], dabar) || y.k.klaidos - x.k.klaidos).slice(0, 3);
  if (!r.length) return null;
  return h('section', { class: 'kort' }, h('h2', 'Kas nori išsprūsti'), h('ul', { class: 'slysta', style: 'margin-top:8px' }, r.map(({ id, k }) => { const { k: kl, pamoka } = klausimasPagal(id);
    return h('li', h('a', { href: `#/pamoka/${pamoka.id}` }, h('b', kl.k), h('br'), h('span', { class: 'maza blankus' }, k.klaidos ? `${kiek(k.klaidos, 'kartą', 'kartus', 'kartų')} suklydai · ` : '', pamoka.v))); })));
}
