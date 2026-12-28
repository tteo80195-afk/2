import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { pamokos as pagrindines, visosPamokos as pamokos, keliai, situacijos, kortelesKrizei, issukiai, TESTAS, SALTINIAI, ATVEJAI, klausimasPagal } from '../turinys/index.js';
import { RANKOMS } from '../turinys/rankoms.js';
import { SRICIU_ID } from '../js/sritys.js';
import { ZINGSNIU_TIPAI, IRANKIU_VARDAI } from '../js/ekranai/zingsniai.js';
import { PIESINIAI, piesinys } from '../js/piesiniai/index.js';
import { ZAISLAI } from '../js/piesiniai/zaislai.js';
import { kurk } from '../irankiai/sw-sarasas.mjs';

const visur = (o, f, k = '') => { if (o && typeof o === 'object') for (const [r, x] of Object.entries(o)) visur(x, f, r); else f(o, k); };

test('po 8 pamokas ir 8 situacijas kiekvienai sričiai, po vieną pamokai, ID unikalūs', () => {
  for (const s of SRICIU_ID) {
    assert.equal(pagrindines.filter((p) => p.sritis === s).length, 8, s); assert.equal(situacijos.filter((p) => p.sritis === s).length, 8, s); assert.equal(new Set(situacijos.filter((p) => p.sritis === s).map((x) => x.pamoka)).size, 8, s);
    assert.equal(issukiai.filter((p) => p.sritis === s).length, 3, s); assert.equal(TESTAS.filter((p) => p.sritis === s).length, 1, s);
  }
  for (const sar of [pamokos, situacijos, kortelesKrizei, issukiai]) assert.equal(new Set(sar.map((x) => x.id)).size, sar.length);
});
test('vientisi keliai: 12 + 8 pamokų, kiekvienoje biologijos – savas žaislas, kiekvienoje valstybės – „Ką gali?“ su straipsniu', () => {
  const [l, v] = keliai; assert.deepEqual([l.pamokos.length, v.pamokos.length], [12, 8]);
  const z = l.pamokos.map((p) => p.zingsniai.filter((x) => x.tipas === 'zaisk').map((x) => x.kas)); assert.ok(z.every((x) => x.length === 1)); assert.equal(new Set(z.flat()).size, 12); for (const k of z.flat()) assert.ok(ZAISLAI[k], k);
  for (const p of v.pamokos) { const s = p.zingsniai.filter((x) => x.tipas === 'scena' && x.t.startsWith('**Ką gali?**')); assert.equal(s.length, 1, p.id); assert.match(s[0].v.find((x) => x.g === 2).p, /\d+ straipsn/, p.id); }
});
test('kiekviena pamoka, situacija ir kortelė turi šaltinį su nuoroda, data ir tikrinimo būsena', () => {
  for (const x of [...pamokos, ...situacijos, ...kortelesKrizei]) {
    assert.ok(x.saltiniai.length || (x.mazgai && Array.isArray(x.s)), x.id); // istorija gali būti be šaltinio, bet tada tai pasakoma atvirai
    for (const s of x.saltiniai) { assert.ok(s, `${x.id}: nežinomas šaltinis`); assert.match(s.url, /^https?:\/\//); assert.match(s.data, /^\d{4}-\d\d-\d\d$/); assert.equal(typeof s.patikrinta, 'boolean'); assert.ok(s.v); }
  }
});
test('oficialūs Lietuvos teisės ir krizės puslapiai, kurių neatidarėme, pažymėti „nepatikrinta“', () => {
  // Šiuos perskaitė projekto vadovas (šaka „uzduotys“, DUOMENYS/faktu-patikra.md).
  const vadovas = new Set(['KONSTITUCIJA', 'LT72_ORO', 'LT72_DRONAI', 'LT72_ATSARGOS', 'KET']);
  for (const [k, s] of Object.entries(SALTINIAI)) if (/(^|\.)(lt72|lrs|e-tar|lrv|kam)\.lt/.test(new URL(s.url).hostname) && !vadovas.has(k)) assert.equal(s.patikrinta, false, k);
});
test('pamokos: žingsniai, klausimai ir išvados tvarkingi', () => {
  for (const p of pamokos) {
    assert.ok(p.v && p.kabliukas && p.min >= 3 && p.min <= 10, p.id);
    assert.ok(p.zingsniai.length >= 4, p.id); assert.equal(p.issinesk.length, 3, p.id); assert.ok(p.klausimai.length >= 3, p.id);
    for (const [i, z] of p.zingsniai.entries()) {
      const kur = `${p.id} žingsnis ${i}`;
      assert.ok(ZINGSNIU_TIPAI.includes(z.tipas), kur);
      if (z.tipas === 'scena') { assert.ok(z.t && z.v.length === 3, `${kur}: turi būti 3 pasirinkimai`); assert.equal(z.v.some((x) => x.g === 2), true, kur); for (const v of z.v) assert.ok(v.t && v.p && [0, 1, 2].includes(v.g), kur); }
      if (z.tipas === 'mitas') assert.ok(z.t && typeof z.tiesa === 'boolean' && z.p, kur);
      if (z.tipas === 'spek') { assert.ok(z.min < z.ats && z.ats < z.max && z.k && z.p, kur); assert.ok(Number.isInteger(+((z.ats - z.min) / z.zing).toFixed(6)), `${kur}: atsakymo negalima pasirinkti`); }
      if (z.tipas === 'eile') assert.ok(z.v.length >= 3 && new Set(z.v).size === z.v.length && z.p, kur);
      if (z.tipas === 'daryk') assert.ok(IRANKIU_VARDAI.includes(z.kas), kur);
      if (z.tipas === 'citata') assert.ok(z.c && z.is, kur);
    }
    p.klausimai.forEach((k, i) => { assert.equal(k.v.length, 4, `${p.id}.${i}`); assert.equal(new Set(k.v).size, 4); assert.ok(k.kodel); assert.equal(klausimasPagal(`${p.id}.${i}`).k, k); });
  }
  assert.equal(klausimasPagal('nera-1.0'), undefined);
});
test('situacijos: visi keliai veda į pabaigą, yra gera ir bloga', () => {
  for (const s of [...situacijos, ...ATVEJAI]) {
    const matyta = new Set(), eik = (m, kel) => {
      const z = s.mazgai[m]; assert.ok(z, `${s.id}: nėra ${m}`); matyta.add(m);
      if (z.pabaiga) { assert.ok(['gera', 'vidutine', 'bloga'].includes(z.pabaiga) && z.t && z.kodel, `${s.id} ${m}`); return; }
      assert.ok(z.t && z.v.length, `${s.id} ${m}`);
      for (const v of z.v) if (!kel.includes(v.i)) eik(v.i, [...kel, m]);
    };
    eik('pradzia', []);
    assert.deepEqual(Object.keys(s.mazgai).filter((m) => !matyta.has(m)), [], `${s.id}: nepasiekiami mazgai`);
    const pab = Object.values(s.mazgai).map((m) => m.pabaiga);
    assert.ok(pab.includes('gera') && pab.includes('bloga'), s.id);
    assert.ok(pamokos.some((p) => s.is || (p.id === s.pamoka && p.sritis === s.sritis)), s.id);
  }
});
test('situacijų pabaigos pasakoja vieną istoriją, be „arba“', () => { for (const s of [...situacijos, ...ATVEJAI]) for (const [k, m] of Object.entries(s.mazgai)) if (m.pabaiga) assert.doesNotMatch(m.t, /\sarba\s/, `${s.id} ${k}`); });
test('krizių kortelės: trumpi dideli sakiniai', () => {
  for (const k of kortelesKrizei) { assert.ok(k.z.length >= 3 && k.ne.length, k.id); assert.ok(['zmogus', 'aplink', 'spaudzia'].includes(k.gr)); for (const z of k.z) { assert.ok(z.palauk === undefined || typeof z.palauk === 'string', `${k.id}: „palauk“ turi būti tekstas`); assert.ok(z.d.length <= 62, `${k.id}: per ilgas „${z.d}“`); } }
});

test('kur skambinti dar negalima, 112 mygtuko nėra; nuorodos ir numeriai tikri', () => {
  const k = (id) => kortelesKrizei.find((x) => x.id === id);
  for (const id of ['dujos', 'radinys']) { assert.ok(k(id).z[0].palauk && k(id).z[1].palauk, id); assert.ok(!k(id).z[2].palauk, id); }
  assert.ok(k('smalkes').z[0].palauk && !k('smalkes').z[1].palauk);
  visur(kortelesKrizei, (x, r) => { if (r === 'nr') assert.match(x, /^(\+?\d{4,12}|1815|1856)$/); });
  for (const x of kortelesKrizei) for (const z of x.z) if (z.i) { const [kk, n] = z.i[0].split('.'); assert.ok(k(kk) && (!n || k(kk).z[n] || k(kk).sakos?.v.some((y) => y.id === n)), x.id); }
  for (const x of kortelesKrizei.filter((y) => y.sakos)) visur(x.sakos, (t, r) => { if (r === 'd') assert.ok(t.length <= 62, t); });
});
test('po „Atsargiai“ – tik draudimai, ne patarimai', () => {
  for (const k of kortelesKrizei) for (const n of k.ne) assert.match(n.replace(/\*\*/g, '').split(/[.!?:]/)[0], /(^|\s)(ne|jok|niek)/i, `${k.id}: „${n}“`);
});
test('ilgis neišduoda teisingo atsakymo', () => {
  const vienas = (g, b) => Math.max(...g) > Math.max(...b), ilgis = (t) => t.replaceAll('**', '').length;
  const kl = pamokos.flatMap((p) => p.klausimai).map((k) => vienas([ilgis(k.v[0])], k.v.slice(1).map(ilgis)));
  const sc = pamokos.flatMap((p) => p.zingsniai).filter((z) => z.tipas === 'scena')
    .map((z) => vienas(z.v.filter((x) => x.g === 2).map((x) => ilgis(x.t)), z.v.filter((x) => x.g !== 2).map((x) => ilgis(x.t))));
  const dalis = (a) => a.filter(Boolean).length / a.length;
  assert.ok(dalis(kl) <= 0.35, `klausimuose teisingas ilgiausias ${Math.round(dalis(kl) * 100)} %`);
  assert.ok(dalis(sc) <= 0.45, `scenose teisingas ilgiausias ${Math.round(dalis(sc) * 100)} %`);
  assert.ok(dalis(kl) >= 0.1 && dalis(sc) >= 0.1, 'niekada nebūti ilgiausiam – irgi užuomina');
});
test('situacijų pirmas mazgas turi tris kelius', () => { for (const s of [...situacijos, ...ATVEJAI]) assert.equal(s.mazgai.pradzia.v.length, 3, s.id); });
test('kiekviena pamoka baigiasi vienu dalyku šiandienai', () => {
  for (const p of pamokos) { assert.ok(p.siandien, p.id); assert.ok(p.siandien.length <= 110, `${p.id}: ${p.siandien.length} ženklų`); assert.doesNotMatch(p.siandien, /nusipirk|nupirk/i, p.id); }
});
test('visi piešiniai nupiešti ir taisyklingi', () => {
  const truksta = new Set();
  visur([pamokos, situacijos, ATVEJAI, RANKOMS, kortelesKrizei, TESTAS], (x, k) => { if (k === 'pies' && typeof x === 'string' && !PIESINIAI[x]) truksta.add(x); });
  assert.deepEqual([...truksta], []);
  for (const v of Object.keys(PIESINIAI)) { const s = piesinys(v); assert.doesNotMatch(s, /undefined|NaN|null/, v); assert.equal((s.match(/<g/g) ?? []).length, (s.match(/<\/g>/g) ?? []).length, v); }
});
test('kalba: lietuviškos kabutės ir jokių uždraustų ženklų', () => {
  visur([pamokos, situacijos, ATVEJAI, RANKOMS, kortelesKrizei, issukiai, TESTAS], (x, k) => {
    if (typeof x !== 'string' || ['id', 'url', 's', 'pies', 'i'].includes(k)) return;
    assert.doesNotMatch(x, /["”]|\s-\s|  |<|\bTODO\b/, x);
    assert.equal((x.match(/„/g) ?? []).length, (x.match(/“/g) ?? []).length, `kabutės: ${x}`);
    assert.equal((x.match(/\*\*/g) ?? []).length % 2, 0, `paryškinimas: ${x}`);
  });
});
test('sw.js sąrašas naujas (npm run sw)', () => assert.equal(readFileSync(new URL('../sw.js', import.meta.url), 'utf8'), kurk()));
test('index.html iš anksto kviečia tik tikrus failus', () => {
  const x = readFileSync(new URL('../index.html', import.meta.url), 'utf8'), sar = [...x.matchAll(/modulepreload" href="([^"]+)"/g)].map((m) => m[1]).concat([...x.matchAll(/'((?:js|turinys)\/[^']+)'/g)].flatMap((m) => m[1].split(' ').map((f) => `${f}.js`)));
  assert.ok(sar.length > 25); for (const f of sar) assert.ok(readFileSync(new URL(`../${f}`, import.meta.url)).length, f);
});

test('vaiko kortelė: šakos nesidalija nei žingsniais, nei piešiniais, ir nė viena nemini kito amžiaus', () => {
  const [k, v] = kortelesKrizei.find((x) => x.id === 'vaikas').sakos.v;
  assert.deepEqual([k.id, v.id], ['ikimetu', 'vyresnis']);
  const pies = (x) => x.z.map((z) => z.pies).filter((p) => p !== 'telefonas112'), txt = (x) => JSON.stringify([x.z.map((z) => [z.d, z.t]), x.ne]);
  assert.equal(pies(k).filter((p) => pies(v).includes(p)).length, 0, 'bendri piešiniai');
  assert.ok(pies(k).every((p) => p.startsWith('kudikis')) && pies(v).every((p) => p.startsWith('vaikas')));
  assert.doesNotMatch(txt(k), /vyresn|didesn|delno pagrind|atlošk galvą|paaugl/i); assert.doesNotMatch(txt(v), /kūdik|nykšč|iki metų/i);
  assert.ok(k.ne.length === 2 && v.ne.length === 2);
});
test('„Tiesa ar mitas?“ – tikras klausimas: tiesų ir mitų maždaug po lygiai', () => {
  const m = pamokos.flatMap((p) => p.zingsniai).filter((z) => z.tipas === 'mitas'), t = m.filter((z) => z.tiesa).length / m.length;
  assert.ok(t > 0.4 && t < 0.6, `tiesų ${Math.round(t * 100)} %`);
});
test('sudurtiniai atvejai: šeši, bent trys sritys, bent trys skirtingos pabaigos, šaltiniai tikri', () => {
  assert.equal(ATVEJAI.length, 6);
  for (const a of ATVEJAI) { assert.ok(new Set(a.is.map((id) => pamokos.find((p) => p.id === id).sritis)).size >= 2 && a.is.length === 3, a.id); const pab = Object.values(a.mazgai).map((m) => m.pabaiga).filter(Boolean); assert.equal(new Set(pab).size, 3, a.id); assert.ok(pab.length >= 5, a.id); assert.ok(a.saltiniai.length && a.saltiniai.every(Boolean), a.id); }
});
test('išbandymai rankoms: penki, keturi žingsniai, trys klausimai, pamoka tikra', () => {
  assert.equal(RANKOMS.length, 5);
  for (const r of RANKOMS) { assert.equal(r.z.length, 4, r.id); assert.equal(r.tikrink.length, 3, r.id); assert.ok(pamokos.some((p) => p.id === r.pamoka), r.id); for (const [k, g, t] of r.tikrink) assert.ok(k.endsWith('?') && typeof g === 'boolean' && t, r.id); }
});
test('atvejuose geriausias kelias dažniausiai ne ilgiausias', () => {
  let ilg = 0, viso = 0;
  for (const a of ATVEJAI) { const ger = (m, k = []) => { const z = a.mazgai[m]; return k.includes(m) ? 9 : z.pabaiga ? { gera: 0, vidutine: 1, bloga: 2 }[z.pabaiga] : Math.min(...z.v.map((v) => ger(v.i, [...k, m]))); };
    for (const z of Object.values(a.mazgai)) if (z.v) { const x = z.v.map((v) => [ger(v.i), v.t.length]), m = Math.min(...x.map((y) => y[0])), kiti = x.filter((y) => y[0] !== m); if (!kiti.length) continue; viso++; if (Math.max(...x.filter((y) => y[0] === m).map((y) => y[1])) > Math.max(...kiti.map((y) => y[1]))) ilg++; } }
  assert.ok(ilg / viso <= 0.45, `${ilg} iš ${viso}`);
});
