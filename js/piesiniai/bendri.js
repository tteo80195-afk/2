import { T, B, F, S, R, G, g, lin, plot, ap, el, st, tx, rod, burb, galva, zm, guli, zeme, sesel, telefonas, namas, sirdis, zvaigzdute, debesis, moneta, laikrodis, liepsna, kryzius, varnele, iksas } from './pagrindas.js';

export default {
  pradzia: () => debesis(64, 44, 0.9) + debesis(262, 34, 0.65) + zeme(192) + sesel(160, 197, 70)
    + zm(96, 148, { f: R, veidas: 'dziaugsmas', plauk: 'garbanos', kr: [-22, -8], dr: [34, -30], k: 'sv-sokt' })
    + zm(222, 148, { f: G, veidas: 'ramus', plauk: 'kuodas', sijonas: true, kr: [-36, -30], dr: [22, 0] })
    + g(kryzius(0, 0, 0.75) , { x: 158, y: 104, k: 'sv-supa' }) + zvaigzdute(158, 58, 9) + zvaigzdute(128, 76, 5, 'sv-mirk2') + zvaigzdute(190, 72, 6, 'sv-mirk2'),
  kryzkele: () => zeme(194) + lin('M160 194V60', { st: 7 })
    + plot('M100 50H176L192 66L176 82H100Z', B) + tx(138, 71, 'pinigai', { d: 15 })
    + g(plot('M-76 -14H0V18H-76L-92 2Z', R), { x: 222, y: 104 }) + tx(180, 111, 'sirena', { d: 15, sp: '#fff' })
    + plot('M112 130H184L198 143L184 156H112Z', B) + tx(150, 148, 'teisės', { d: 14 })
    + zm(56, 150, { f: G, veidas: 'tiesus', plauk: 'trumpi', kr: [-20, 4], dr: [10, -52] }) + tx(250, 160, '?', { d: 40, k: 'sv-mirk' }) + tx(274, 120, '?', { d: 24, k: 'sv-mirk2' }),
  planas: () => st(52, 34, 216, 152, B, { r: 14 }) + lin('M52 68H268') + lin('M92 24V46M228 24V46', { st: 6 })
    + [0, 1, 2, 3, 4, 5, 6].map((i) => { const x = 82 + (i % 4) * 52, y = 98 + Math.floor(i / 4) * 50; return ap(x, y, 17, ['#ff8d7c', '#ffd02e', '#84b7ff', '#66d69c', '#bfa6ff', '#ffa3c4', '#ffaa57'][i]) + tx(x, y + 6, i + 1, { d: 17, sv: 700 }); }).join('')
    + lin('M99 98H117M151 98H169M203 98H221', { k: 'sv-teka', st: 2.5 }) + g(varnele(0, 0, 0.8), { x: 242, y: 150 }),
  pakartota: () => zeme(194) + zm(160, 150, { f: G, veidas: 'dziaugsmas', plauk: 'trumpi', kr: [-40, -66], dr: [40, -66], k: 'sv-sokt' })
    + zvaigzdute(84, 70, 12) + zvaigzdute(238, 62, 14, 'sv-mirk2') + zvaigzdute(262, 120, 8) + zvaigzdute(56, 128, 9, 'sv-mirk2'),
  diena: () => ap(250, 62, 26, R, { k: 'sv-pulsas' }) + lin('M250 22v-10M290 62h10M279 33l7 -7M221 33l-7 -7M210 62h-10', { k: 'sv-mirk' }) + zeme(194)
    + zm(120, 150, { f: B, veidas: 'dziaugsmas', plauk: 'kuodas', kr: [-26, -4], dr: [40, -60] }) + st(196, 158, 56, 36, B) + lin('M224 158V194') + debesis(70, 50, 0.7),
  laikrodis: () => laikrodis(160, 106, 72) + lin('M126 24L108 8M194 24L212 8', { st: 7 }) + lin('M116 172L104 190M204 172L216 190', { st: 7 }) + lin('M64 74q-14 32 0 64M256 74q14 32 0 64', { k: 'sv-mirk' }),
  telefonas: () => telefonas(160, 110, { s: 1.9, turinys: varnele(0, 0, 0.8) }) + lin('M96 70q-16 40 0 80M224 70q16 40 0 80', { k: 'sv-mirk' }) + lin('M76 54q-24 56 0 112M244 54q24 56 0 112', { k: 'sv-mirk2' }),
  liepsna: () => zeme(194) + zm(120, 150, { f: B, veidas: 'o', plauk: 'trumpi', kr: [-38, -40], dr: [30, -46], k: 'sv-dreba' }) + liepsna(146, 146, 0.7) + rod(176, 150, 236, 176, { lank: 0.3 }) + g(guli(0, 0), { x: 214, y: 182, s: 0.6 }),
};
