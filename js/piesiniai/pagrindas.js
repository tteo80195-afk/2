// Piešinių abėcėlė: visi piešiniai – tušo linija ant spalvoto srities fono, 320×220.
// Spalvos per CSS kintamuosius, kad tiktų ir tamsiai temai.
export const T = 'var(--tusas)', B = 'var(--popierius)', F = 'var(--sritis)', S = 'var(--seselis)', R = 'var(--raudona)', G = 'var(--zalia)';

export const pies = (turinys, aprasas = '') =>
  `<svg class="pies" viewBox="0 0 320 220" ${aprasas ? `role="img" aria-label="${aprasas}"` : 'aria-hidden="true"'} fill="none" stroke="${T}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">${turinys}</svg>`;

const kl = (k) => (k ? ` class="${k}"` : '');
export const g = (turinys, { k, x = 0, y = 0, s, r, stilius } = {}) =>
  `<g transform="translate(${x} ${y})${r ? ` rotate(${r})` : ''}${s ? ` scale(${s})` : ''}"><g${kl(k)}${stilius ? ` style="${stilius}"` : ''}>${turinys}</g></g>`;
export const lin = (d, { k, sp = T, st = 3.5, f = 'none', p = false, v = '' } = {}) =>
  `<path d="${d}"${kl([k, p ? 'pais' : ''].filter(Boolean).join(' '))} stroke="${sp}" stroke-width="${st}" fill="${f}"${p ? ' pathLength="1"' : ''}${v ? ` style="${v}"` : ''}/>`;
export const plot = (d, f = B, { k, st = 3.5, sp = T, v = '' } = {}) => `<path d="${d}"${kl(k)} fill="${f}" stroke="${sp}" stroke-width="${st}"${v ? ` style="${v}"` : ''}/>`;
export const ap = (x, y, r, f = B, { k, st = 3.5, sp = T, v = '' } = {}) => `<circle cx="${x}" cy="${y}" r="${r}"${kl(k)} fill="${f}" stroke="${sp}" stroke-width="${st}"${v ? ` style="${v}"` : ''}/>`;
export const el = (x, y, rx, ry, f = B, { k, st = 3.5, sp = T } = {}) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}"${kl(k)} fill="${f}" stroke="${sp}" stroke-width="${st}"/>`;
export const st = (x, y, w, h, f = B, { k, r = 6, st: s = 3.5, sp = T, pas = 0, v = '' } = {}) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"${kl(k)} fill="${f}" stroke="${sp}" stroke-width="${s}"${pas ? ` transform="rotate(${pas} ${x + w / 2} ${y + h / 2})"` : ''}${v ? ` style="${v}"` : ''}/>`;
export const tx = (x, y, t, { d = 15, k, a = 'middle', sp = T, sv = 600, pas = 0 } = {}) =>
  `<text x="${x}" y="${y}"${kl(k)} font-size="${d}" font-weight="${sv}" text-anchor="${a}" fill="${sp}" stroke="none"${pas ? ` transform="rotate(${pas} ${x} ${y})"` : ''}>${t}</text>`;

/** Rodyklė nuo–iki su lengvu lanku. */
export function rod(x1, y1, x2, y2, { lank = 0, k, sp = T, p = true, st: s = 3.5 } = {}) {
  const mx = (x1 + x2) / 2 - (y2 - y1) * lank, my = (y1 + y2) / 2 + (x2 - x1) * lank;
  const a = Math.atan2(y2 - my, x2 - mx), L = 10;
  const t = (da) => `${(x2 - L * Math.cos(a + da)).toFixed(1)} ${(y2 - L * Math.sin(a + da)).toFixed(1)}`;
  return lin(`M${x1} ${y1}Q${mx.toFixed(1)} ${my.toFixed(1)} ${x2} ${y2}`, { k, sp, p, st: s }) + lin(`M${t(0.5)}L${x2} ${y2}L${t(-0.5)}`, { k, sp, st: s });
}

/** Kalbos burbulas su uodegėle į (ux, uy). */
export function burb(x, y, w, h, tekstas, { ux = x + w / 2, uy = y + h + 14, f = B, d = 14, k } = {}) {
  const eil = Array.isArray(tekstas) ? tekstas : [tekstas];
  const cx = Math.min(x + w - 18, Math.max(x + 18, ux));
  const apacioj = uy > y + h / 2, yb = apacioj ? y + h : y;
  const uod = `M${cx - 7} ${yb}L${ux} ${uy}L${cx + 7} ${yb}`;
  return `<g${kl(k)}>${st(x, y, w, h, f, { r: 13 })}${plot(uod, f)}${lin(`M${cx - 5} ${yb}H${cx + 5}`, { sp: f, st: 5 })}${eil.map((e, i) =>
    tx(x + w / 2, y + h / 2 + d * 0.35 + (i - (eil.length - 1) / 2) * d * 1.2, e, { d })).join('')}</g>`;
}

const VEIDAI = {
  ramus: 'M-5 6Q0 9 5 6', dziaugsmas: 'M-7 4Q0 13 7 4', liudnas: 'M-5 9Q0 4 5 9', tiesus: 'M-5 7H5', o: null, piktas: 'M-5 9Q0 5 5 9', miega: 'M-3 7Q0 9 3 7',
};
/** Galva su veidu; centras (x, y). */
export function galva(x, y, { veidas = 'ramus', r = 17, f = B, plauk, zv = 0, k } = {}) {
  const akys = veidas === 'miega'
    ? lin(`M${-8 + zv} -1q3 3 6 0M${2 + zv} -1q3 3 6 0`, { st: 2.5 })
    : `<circle cx="${-6 + zv}" cy="-2" r="2.3" fill="${T}" stroke="none"/><circle cx="${6 + zv}" cy="-2" r="2.3" fill="${T}" stroke="none"/>`;
  const burna = veidas === 'o' ? el(zv, 7, 3, 4, T, { st: 0 }) : lin(VEIDAI[veidas] ?? VEIDAI.ramus, { st: 2.8 });
  const antakiai = veidas === 'piktas' ? lin('M-10 -9L-3 -6M10 -9L3 -6', { st: 2.5 }) : veidas === 'liudnas' ? lin('M-10 -7L-4 -9M10 -7L4 -9', { st: 2.5 }) : '';
  const pl = {
    trumpi: plot('M-17 -3C-19 -21 19 -21 17 -3C10 -11 -6 -12 -17 -3Z', T, { st: 2 }),
    ilgi: plot('M-17 16C-24 -26 24 -26 17 16L15 -3C8 -11 -8 -11 -15 -3Z', T, { st: 2 }),
    kuodas: ap(0, -21, 7, T, { st: 1 }) + plot('M-17 -3C-19 -21 19 -21 17 -3C10 -11 -6 -12 -17 -3Z', T, { st: 2 }),
    zili: plot('M-17 0C-21 -20 21 -20 17 0C10 -10 -8 -10 -17 0Z', B, { st: 3 }),
    kepure: plot('M-18 -6C-18 -24 18 -24 18 -6Z', T, { st: 2 }) + lin('M-22 -6H22', { st: 5 }),
    garbanos: ap(-12, -10, 7, T, { st: 1 }) + ap(-2, -15, 8, T, { st: 1 }) + ap(9, -12, 8, T, { st: 1 }),
  }[plauk] ?? '';
  return g(ap(0, 0, r, f) + pl + akys + burna + antakiai, { x, y, k });
}

/**
 * Žmogus. (x, y) – klubai. Rankos ir kojos duodamos galais, atskaita nuo klubų.
 * kr/dr – kairė ir dešinė ranka [x, y], kk/dk – kojos.
 */
export function zm(x, y, { s = 1, f = B, veidas, plauk, kr = [-24, 2], dr = [24, 2], kk = [-9, 44], dk = [9, 44], pasv = 0, k, zv, galvosK, sijonas = false, rankosK, ties = false } = {}) {
  const lank = ([hx, hy], sx) => ties ? `M${sx} -34L${hx} ${hy}` : `M${sx} -34Q${sx + (hx - sx) * 0.55 + (sx < 0 ? -5 : 5)} ${(-34 + hy) / 2 + 5} ${hx} ${hy}`;
  const rankos = lin(lank(kr, -12) + lank(dr, 12), { st: 5.5 });
  return g(
    lin(`M-6 -2L${kk[0]} ${kk[1]}h-6M6 -2L${dk[0]} ${dk[1]}h6`, { st: 5.5 }) +
    plot(sijonas ? 'M-12 -38Q0 -43 12 -38L20 8Q0 13 -20 8Z' : 'M-14 -34Q-14 -41 0 -41Q14 -41 14 -34L13 3Q0 7 -13 3Z', f) +
    (rankosK ? `<g class="${rankosK}">${rankos}</g>` : rankos) + galva(0, -57, { veidas, plauk, zv, k: galvosK }),
    { x, y, s, r: pasv, k });
}

/** Gulintis žmogus, galva kairėje; (x, y) – pečių vidurys. */
export const guli = (x, y, { f = B, veidas = 'miega', plauk = 'trumpi', kojos = 'M58 0H112' } = {}) =>
  g(lin(kojos, { st: 6 }) + plot('M8 -15Q36 -18 60 -11Q66 0 60 11Q36 14 8 13Z', f) + galva(-10, -2, { veidas, plauk, r: 16 }), { x, y });

export const zeme = (y = 196, x1 = 14, x2 = 306) => lin(`M${x1} ${y}Q${(x1 + x2) / 2} ${y - 3} ${x2} ${y}`);
export const sesel = (x, y, rx) => el(x, y, rx, 5, S, { st: 0 });

export const telefonas = (x, y, { s = 1, turinys = '', pas = 0, k } = {}) =>
  g(st(-22, -40, 44, 80, T, { r: 9 }) + st(-17, -32, 34, 60, B, { r: 3, st: 0 }) + turinys, { x, y, s, r: pas, k });
export const namas = (x, y, { s = 1, f = B, langai = true } = {}) =>
  g(plot('M-34 0V-44L0 -72L34 -44V0Z', f) + lin('M-42 -38L0 -73L42 -38', { st: 5 }) + (langai ? st(-22, -34, 16, 16, F, { r: 2 }) + st(6, -30, 17, 30, T, { r: 2 }) : ''), { x, y, s });
export const sirdis = (x, y, s = 1, f = R, k = 'sv-pulsas') => g(plot('M0 26C-40 2 -30 -26 -12 -24C-4 -23 0 -16 0 -12C0 -16 4 -23 12 -24C30 -26 40 2 0 26Z', f), { x, y, s, k });
export const zvaigzdute = (x, y, r = 8, k = 'sv-mirk') => lin(`M${x - r} ${y}H${x + r}M${x} ${y - r}V${y + r}M${x - r * .6} ${y - r * .6}L${x + r * .6} ${y + r * .6}M${x + r * .6} ${y - r * .6}L${x - r * .6} ${y + r * .6}`, { k, st: 2.5 });
export const debesis = (x, y, s = 1, f = B, k = 'sv-plauk') => g(plot('M-30 12C-46 12 -44 -8 -28 -7C-26 -24 0 -26 4 -13C18 -22 34 -10 28 1C42 2 40 13 28 12Z', f), { x, y, s, k });
export const moneta = (x, y, r = 14, t = '€', k) => `<g${kl(k)}>${ap(x, y, r, B)}${tx(x, y + r * .38, t, { d: r * 1.1, sv: 700 })}</g>`;
export const laikrodis = (x, y, r = 26, { k = 'sv-suk' } = {}) =>
  ap(x, y, r) + g(lin(`M0 0V${-r * .62}`), { x, y, k }) + lin(`M${x} ${y}h${r * .4}`) + lin(`M${x} ${y - r + 3}v3M${x} ${y + r - 3}v-3M${x - r + 3} ${y}h3M${x + r - 3} ${y}h-3`, { st: 2.5 });
export const liepsna = (x, y, s = 1, k = 'sv-liepsna') => g(plot('M0 0C-22 0 -24 -20 -12 -32C-12 -22 -6 -22 -5 -28C-4 -40 4 -46 8 -54C10 -40 24 -34 20 -14C18 -4 10 0 0 0Z', R) + plot('M1 -2C-9 -2 -9 -12 -2 -19C2 -13 11 -14 8 -5C7 -2 4 -2 1 -2Z', B, { st: 2.5 }), { x, y, s, k });
export const kryzius = (x, y, s = 1, f = R) => g(plot('M-6 -18H6V-6H18V6H6V18H-6V6H-18V-6H-6Z', f), { x, y, s });
export const varnele = (x, y, s = 1, sp = G) => g(lin('M-12 0L-3 10L14 -12', { sp, st: 6, p: true }), { x, y, s, k: 'zym' });
export const iksas = (x, y, s = 1, sp = R) => g(lin('M-10 -10L10 10M10 -10L-10 10', { sp, st: 6, p: true }), { x, y, s, k: 'zym' });

/** Klūpantis žmogus iš šono, žiūri į dešinę (kr = -1 – į kairę). (x, y) – klubai, keliai 26 žemiau. */
export const klup = (x, y, { f = B, veidas, plauk, ranka = [44, 4], ranka2, kr = 1, s = 1, k } = {}) =>
  `<g transform="translate(${x} ${y}) scale(${kr * s} ${s})"><g${kl(k)}>${lin('M0 0L18 26H-20', { st: 6 })}${plot('M-10 2Q-4 -30 6 -40Q20 -46 28 -34Q22 -10 14 6Q2 12 -10 2Z', f)}${lin(`M18 -32L${ranka[0]} ${ranka[1]}`, { st: 5.5 })}${ranka2 ? lin(`M18 -32L${ranka2[0]} ${ranka2[1]}`, { st: 5.5 }) : ''}${galva(26, -58, { veidas, plauk, zv: 4 })}</g></g>`;
export const lipd = (x, y, s = 1) => g(st(-11, -8, 22, 16, B, { r: 4 }) + lin('M-4 0h8M0 -4v8', { sp: R, st: 3 }), { x, y, s });
export const zaib = (x, y, s = 1, f = R, k) => g(plot('M4 -18L-10 4H0L-4 18L11 -5H1Z', f, { st: 3 }), { x, y, s, k });
export const langas = (x, y, w = 56, h = 56, f = B) => st(x, y, w, h, f, { r: 3 }) + lin(`M${x + w / 2} ${y}V${y + h}M${x} ${y + h / 2}H${x + w}`);
export const lapas = (x, y, w = 60, h = 78, { pas = 0, eil = 4, k, f = B } = {}) => g(plot(`M0 0H${w - 14}L${w} 14V${h}H0Z`, f) + Array.from({ length: eil }, (_, i) => lin(`M9 ${20 + i * ((h - 28) / eil)}H${i % 3 === 2 ? w * 0.6 : w - 9}`, { st: 2.5 })).join(''), { x, y, r: pas, k });
export const auto = (x, y, { s = 1, f = B, kr = 1 } = {}) => `<g transform="translate(${x} ${y}) scale(${s * kr} ${s})">${plot('M-58 0V-18Q-56 -26 -40 -28L-26 -50H16L34 -28Q56 -26 58 -14V0Z', f)}${plot('M-32 -29L-21 -44H-6V-29ZM2 -29V-44H13L25 -29Z', T, { st: 1 })}${ap(-34, 0, 12, B)}${ap(34, 0, 12, B)}<circle cx="-34" cy="0" r="3" fill="${T}" stroke="none"/><circle cx="34" cy="0" r="3" fill="${T}" stroke="none"/></g>`;
export const suo = (x, y, { s = 1, f = B, kr = 1 } = {}) => `<g transform="translate(${x} ${y}) scale(${s * kr} ${s})">${lin('M-20 -4V18M-10 0V18M14 0V18M22 -4V18', { st: 5 })}${plot('M-26 -18Q0 -24 24 -18Q30 -6 22 2Q0 8 -22 2Q-30 -6 -26 -18Z', f)}${lin('M-26 -14Q-40 -22 -38 -34', { st: 5, k: 'sv-supa' })}${plot('M20 -14Q14 -38 32 -40Q48 -40 54 -26Q50 -16 38 -16Z', f)}${plot('M24 -36Q16 -34 18 -20Q26 -22 28 -34Z', T, { st: 2 })}<circle cx="37" cy="-30" r="2.4" fill="${T}" stroke="none"/><circle cx="53" cy="-27" r="3.4" fill="${T}" stroke="none"/></g>`;
