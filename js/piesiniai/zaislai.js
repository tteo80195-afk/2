// Žaislai – piešiniai, kuriuos galima pajudinti. Vienas kiekvienai „Nuo ląstelės iki žmogaus“ pamokai.
// Čia tik būsena ir piešimas, be DOM: { pradzia, pies(b), sako(b), mygt(b), daryk(b, k, atsitiktinis), gana(b), tik?(b) }.
import { T, B, R, G, g, lin, plot, ap, el, st, tx, rod, varnele, iksas, zaib, sirdis } from './pagrindas.js';

/** Dalis, kurią galima paliesti pačiame piešinyje. Tas pats veiksmas visada yra ir mygtuku. */
const pal = (k, t) => `<g data-k="${k}">${t}</g>`;
const eile = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
const etik = (x, y, t, { f = B, sp = T, d = 13 } = {}) => { const w = t.length * d * 0.6 + 16; return st(x - w / 2, y - 12, w, 23, f, { r: 11, st: 2.5 }) + tx(x, y + 4.5, t, { d, sp }); };

/* 1. Ląstelė: paliesk dalis */
const DALYS = {
  membrana: ['Membrana', '**Siena su durimis.** Įleidžia, ko reikia, išleidžia, kas atlikta. Be jos ląstelė tiesiog išsilietų.'],
  branduolys: ['Branduolys', '**Čia laikomi nurodymai**, vadinami DNR. Ląstelė iš jų pasitikrina, ką ir kada gaminti.'],
  mitochondrija: ['Mitochondrija', '**Elektrinė.** Čia iš maisto ir deguonies gaunama energija. Apie ją – antra pamoka.'],
  ribosomos: ['Ribosomos', '**Maži surinkėjai.** Pagal nurodymus sudeda baltymus. Su jais susitiksim ketvirtoje pamokoje.'],
};
const mito = (x, y, f, r = 0) => g(el(0, 0, 32, 17, f) + lin('M-22 0q5 -13 10 0t10 0t10 0t10 0', { st: 2.5 }), { x, y, r });
const lastele = {
  pradzia: () => ({ r: null, matyta: [] }),
  pies(b) {
    const f = (k) => (b.r === k ? F2 : B), F2 = '#ffd02e';
    return pal('membrana', plot('M52 108C48 44 112 20 168 22C240 22 282 60 276 116C272 176 214 202 152 198C92 196 56 164 52 108Z', b.r === 'membrana' ? F2 : B, { st: b.r === 'membrana' ? 9 : 5 }) + (b.r === 'membrana' ? plot('M62 108C58 52 116 30 168 32C232 32 272 66 266 116C262 168 210 192 152 188C98 186 66 158 62 108Z', B, { st: 2 }) : ''))
      + pal('branduolys', ap(158, 104, 37, f('branduolys')) + lin('M140 92q10 12 0 24M152 86q12 18 0 36M166 88q10 16 0 32M178 96q6 8 0 16', { st: 2.8 }))
      + pal('mitochondrija', mito(110, 150, f('mitochondrija'), -18) + mito(226, 82, f('mitochondrija'), 24))
      + pal('ribosomos', eile(8, (i) => ap([98, 112, 90, 214, 230, 206, 190, 178][i], [74, 62, 92, 140, 152, 160, 170, 178][i], 13, 'transparent', { st: 0 }) + ap([98, 112, 90, 214, 230, 206, 190, 178][i], [74, 62, 92, 140, 152, 160, 170, 178][i], 6, b.r === 'ribosomos' ? F2 : T, { st: b.r === 'ribosomos' ? 3 : 1 })))
      + (b.r ? etik(160, 206, DALYS[b.r][0]) : '');
  },
  sako: (b) => (b.r ? DALYS[b.r][1] : 'Paliesk bet kurią dalį. Jų čia keturios.'),
  mygt: (b) => Object.entries(DALYS).map(([k, [v]]) => ({ k, t: v, ak: b.r === k, yra: b.matyta.includes(k) })),
  daryk(b, k) { b.r = k; if (!b.matyta.includes(k)) b.matyta.push(k); },
  gana: (b) => b.matyta.length === 4,
};

/* 2. Energija: cukrus ir deguonis */
const kubelis = (x, y) => st(x - 11, y - 11, 22, 22, B, { r: 4, pas: 8 });
const energija = {
  pradzia: () => ({ c: false, o: false, buta: [] }),
  pies(b) {
    const n = b.c ? (b.o ? 12 : 1) : 0;
    return g(el(0, 0, 58, 42, n > 1 ? '#ffd02e' : B) + lin('M-42 0q9 -30 18 0t18 0t18 0t18 0t12 -6', { st: 3 }), { x: 146, y: 108, k: n > 1 ? 'sv-pulsas' : '' })
      + pal('c', (b.c ? kubelis(34, 62) + kubelis(56, 78) + (b.o ? rod(70, 82, 92, 92) : rod(72, 54, 210, 54, { p: false })) : st(20, 48, 48, 42, 'transparent', { st: 2, r: 8 })) + tx(44, 40, 'cukrus', { d: 13 }))
      + pal('o', (b.o ? ap(32, 150, 9) + ap(50, 160, 9) + rod(66, 148, 92, 130) : st(20, 132, 48, 42, 'transparent', { st: 2, r: 8 })) + tx(44, 194, 'deguonis', { d: 13 }))
      + eile(n, (i) => zaib(228 + (i % 4) * 20, 66 + Math.floor(i / 4) * 40, 0.72, '#ffd02e'))
      + (n ? (n > 1 ? rod(206, 106, 214, 106, { p: false }) : '') : tx(256, 112, 'tuščia', { d: 15 }))
      + (n ? tx(258, 34, n > 1 ? 'daug ATP' : 'truputis ATP', { d: 14, sv: 750 }) : '')
      + (n > 1 ? tx(258, 194, '+ vanduo ir CO₂', { d: 13 }) : n ? tx(254, 194, '+ pieno rūgštis', { d: 13 }) : '');
  },
  sako: (b) => (b.c && b.o ? `**Pilna galia.** Cukrus suskaldomas iki galo. Lieka vanduo ir anglies dioksidas – jį iškvepi.${b.buta.includes('c') ? '' : ' Dabar išimk deguonį ir palygink.'}` : b.c ? '**Be deguonies energijos tik lašelis.** Elektrinė stovi, cukrus skaldomas šalia jos. Lieka pieno rūgštis. Sprintui pakanka, bėgimui į kalną – ne.' : b.o ? 'Deguonies pilna, o degti nėra kam. **Reikia kuro.**' : 'Įdėk cukraus, deguonies arba abiejų. Žiūrėk, kiek žaibų išeina.'),
  mygt: (b) => [{ k: 'c', t: 'Cukrus', ak: b.c }, { k: 'o', t: 'Deguonis', ak: b.o }],
  daryk(b, k) { b[k] = !b[k]; const x = `${b.c ? 'c' : ''}${b.o ? 'o' : ''}`; if (!b.buta.includes(x)) b.buta.push(x); },
  gana: (b) => b.buta.includes('co') && b.buta.includes('c'),
};

/* 3. DNR: sudėk poras */
const PORA = { A: 'T', T: 'A', G: 'C', C: 'G' }, RSP = { A: '#ffd02e', T: '#8fb8ff', G: '#7fdca4', C: '#ffa48f' }, DNR = 'ATGCAG';
const raide = (x, y, r, zem) => plot(zem ? `M${x - 17} ${y + 18}V${y - 10}L${x} ${y - 18}L${x + 17} ${y - 10}V${y + 18}Z` : `M${x - 17} ${y - 18}V${y + 10}L${x} ${y + 18}L${x + 17} ${y + 10}V${y - 18}Z`, RSP[r] ?? B, { st: 3 }) + tx(x, y + 6, r, { d: 18, sv: 750 });
const dnr = {
  pradzia: () => ({ i: 0, klaida: null }),
  pies: (b) => lin('M22 52H298', { st: 8 }) + lin('M22 168H298', { st: 8 }) + eile(6, (i) => { const x = 46 + i * 46; return raide(x, 80, DNR[i], false) + (i < b.i ? raide(x, 138, PORA[DNR[i]], true) + lin(`M${x - 6} 104v10M${x + 6} 104v10${'GC'.includes(DNR[i]) ? `M${x} 104v10` : ''}`, { st: 2.5 }) : i === b.i ? g(st(x - 17, 122, 34, 34, 'none', { st: 3, r: 6 }) + tx(x, 145, '?', { d: 18 }), { k: 'sv-mirk' }) : ''); })
    + (b.klaida ? iksas(46 + b.i * 46, 110, 0.7) : b.i === 6 ? varnele(292, 30, 0.9) : ''),
  sako: (b) => (b.i === 6 ? '**Visa grandinė.** Turint vieną pusę, kita pasidaro pati. Taip ląstelė prieš dalydamasi nukopijuoja DNR.' : b.klaida ? `**${b.klaida} su ${DNR[b.i]} nesikabina.** A visada su T, o G visada su C.` : b.i ? 'Tinka! Toliau.' : `Kuri raidė tinka prie ${DNR[0]}? Spėk, netiks – pati nesikabins.`),
  mygt: (b) => ['A', 'T', 'G', 'C'].map((k) => ({ k, t: k, iks: b.i === 6 })),
  daryk(b, k) { if (b.i === 6) return; if (PORA[DNR[b.i]] === k) { b.i++; b.klaida = null; } else b.klaida = k; },
  gana: (b) => b.i === 6,
};

/* 4. Baltymai: trijulė = vienas karoliukas */
const KOD = [['AUG', 'Met', '#ffd02e'], ['CAU', 'His', '#8fb8ff'], ['CCU', 'Pro', '#7fdca4'], ['GAG', 'Glu', '#ffa48f'], ['AAG', 'Lys', '#d9b8ff']];
// Pakeitus raidę grandinė ties ta vieta užsilenkia kitaip.
const karol = (b, i) => { const kt = b.keista && i > 3; return [46 + i * 57 - (kt ? 44 : 0), 152 + (i % 2) * 14 + (kt ? 46 : 0)]; };
const grandine = (b) => (b.i > 1 ? lin(`M${KOD.slice(0, b.i).map((_, i) => karol(b, i).join(' ')).join('L')}`, { st: 5 }) : '');
const baltymai = {
  pradzia: () => ({ i: 0, keista: false }),
  pies: (b) => lin('M16 66H304', { st: 6 }) + KOD.map(([k], i) => { const t = i === 3 && b.keista ? 'GUG' : k, x = 46 + i * 57; return st(x - 25, 40, 50, 32, i === b.i ? '#ffd02e' : B, { r: 7, st: i === b.i ? 5 : 3 }) + tx(x, 62, t, { d: 16, sv: 750, sp: i === 3 && b.keista ? R : T }); }).join('')
    + (b.i < 5 ? pal('skaityk', g(plot('M-30 0C-34 -22 34 -22 30 0C36 26 -36 26 -30 0Z', T), { x: 46 + b.i * 57, y: 92 })) : '')
    + grandine(b) + KOD.slice(0, b.i).map(([, a, f], i) => { const [x, y] = karol(b, i); return ap(x, y, 19, i === 3 && b.keista ? R : f) + tx(x, y + 5, i === 3 && b.keista ? 'Val' : a, { d: 13, sp: i === 3 && b.keista ? '#fff' : T }); }).join('')
    + (b.i === 0 ? tx(160, 150, 'čia atsiras baltymas', { d: 14 }) : ''),
  sako: (b) => (b.keista ? '**Viena raidė – kitas karoliukas.** Panaši klaida hemoglobine keičia eritrocito formą: tai pjautuvinė anemija.' : b.i === 5 ? 'Grandinė surinkta. Dabar pakeisk vieną raidę ir pažiūrėk, kas nutiks.' : b.i ? `Trys raidės – vienas karoliukas. Jau ${b.i} iš 5.` : 'Juodas gumulas – ribosoma. Ji skaito po tris raides. Paspausk.'),
  mygt: (b) => (b.i < 5 ? [{ k: 'skaityk', t: 'Skaityk tris raides' }] : [{ k: 'keisk', t: b.keista ? 'Grąžink raidę' : 'Pakeisk vieną raidę' }]),
  daryk(b, k) { if (k === 'skaityk' && b.i < 5) b.i++; if (k === 'keisk') { b.keista = !b.keista; b.buvo = true; } },
  gana: (b) => Boolean(b.buvo),
};

/* 5. Nervas: slenkstis */
const STIPR = { silpnai: ['Vos vos', 22, 0], vidut: ['Vidutiniškai', 62, 1], stipriai: ['Stipriai', 96, 3] };
const nervas = {
  pradzia: () => ({ s: null, buta: [], n: 0 }),
  pies(b) {
    const [, a, imp] = STIPR[b.s] ?? ['', 0, 0];
    return st(18, 40, 30, 130, B, { r: 8 }) + (a ? st(21, 167 - a * 1.24, 24, a * 1.24, imp ? '#ffd02e' : '#c9cbdc', { r: 5, st: 0 }) : '') + lin('M10 104H58', { sp: R, st: 4 }) + tx(33, 30, 'dirgiklis', { d: 13 }) + tx(8, 190, 'raudona – slenkstis', { d: 13, a: 'start', sp: T })
      + lin('M86 70L108 92M82 106H104M86 146L108 122', { st: 5 }) + ap(122, 107, 22, imp ? '#ffd02e' : B) + ap(122, 107, 7, T, { st: 0 })
      + lin('M144 107H272', { st: 12 }) + lin('M146 107H270', { sp: imp ? '#ffd02e' : B, st: 5 }) + eile(4, (i) => st(152 + i * 29, 96, 23, 22, B, { r: 9, st: 3 }))
      + lin('M272 107L294 84M272 107H298M272 107L294 130', { st: 5 })
      + eile(imp, (i) => `<g class="sv-beg" style="animation-delay:${i * 0.28}s">${zaib(150, 72, 0.7, '#ffd02e')}</g>`)
      + tx(214, 176, imp > 1 ? 'signalai: daug iš eilės' : imp ? 'signalas: vienas' : b.s ? 'signalo nėra' : 'signalas', { d: 14 });
  },
  sako: (b) => ({ silpnai: '**Nieko.** Slenksčio nepasiekė, tad nervas tyli. Pusės signalo nebūna.', vidut: '**Šovė!** Slenkstis peržengtas, ir signalas nubėga visu ilgiu, nesusilpnėdamas.', stipriai: '**Tas pats signalas, tik dažniau.** Didesnio nebūna. Kad skauda smarkiau, smegenys supranta iš dažnio.' }[b.s] ?? 'Dirgink nervą vis stipriau, mygtukai apačioje. Raudona linija – slenkstis.'),
  mygt: (b) => Object.entries(STIPR).map(([k, [t]]) => ({ k, t, ak: b.s === k })),
  daryk(b, k) { b.s = k; b.n++; if (!b.buta.includes(k)) b.buta.push(k); },
  gana: (b) => b.buta.length === 3,
};

/* 6. Kraujas: vieno eritrocito kelionė */
const VIETOS = [[160, 38, 'plaučiai'], [196, 108, 'širdis, kairė'], [160, 182, 'raumuo'], [124, 108, 'širdis, dešinė']];
const eritro = (x, y, o2, k) => g(el(0, 0, 19, 13, o2 ? R : '#7a3b52') + el(0, 0, 8, 5, o2 ? '#f27a7e' : '#9a6076', { st: 0 }) + (o2 ? ap(-9, -14, 5, B, { st: 2.5 }) + ap(9, -14, 5, B, { st: 2.5 }) : ''), { x, y, k });
const kraujas = {
  pradzia: () => ({ i: 0, n: 0 }),
  pies(b) {
    const [x, y] = VIETOS[b.i], o2 = b.i === 1 || (b.i === 0 && b.n > 0) || (b.i === 0 && b.n === 0);
    return lin('M176 40C262 40 262 108 196 108M196 116C284 118 262 184 184 184', { sp: R, st: 7 }) + lin('M136 184C58 184 36 118 124 116M124 108C58 108 58 40 144 40', { sp: '#7a3b52', st: 7 })
      + plot('M150 20C126 16 118 52 128 60C142 62 152 54 154 42ZM170 20C194 16 202 52 192 60C178 62 168 54 166 42Z', B) + sirdis(160, 112, 1.35, B, '') + lin('M160 92V142', { st: 3 })
      + plot('M118 184C130 164 190 164 202 184C190 204 130 204 118 184Z', B) + lin('M136 184H184M140 176H180M140 192H180', { st: 2 })
      + eritro(x, y, o2, 'sv-dziungt') + tx(262, 24, 'su deguonimi', { d: 13, sp: T }) + tx(4, 24, 'mažai deguonies', { d: 13, a: 'start' }) + etik(160, [73, 157, 205, 157][b.i], VIETOS[b.i][2]);
  },
  sako: (b) => ['**Plaučiai.** Eritrocitas pasiima deguonies ir iškrauna anglies dioksidą. Jį iškvepi.', '**Kairė širdies pusė** stumteli jį į visą kūną. Ji stipriausia: kelias ilgas.', '**Raumuo.** Čia deguonis išlipa – jo laukia mitochondrijos. Atgal keliauja anglies dioksidas.', '**Dešinė širdies pusė** pasiunčia jį pailsėti. Tiksliau, ne pailsėti, o vėl į plaučius.'][b.i],
  mygt: () => [{ k: 'teka', t: 'Dunkst – toliau' }],
  daryk(b) { b.i = (b.i + 1) % 4; b.n++; },
  gana: (b) => b.n >= 4,
};

/* 7. Imunitetas: raktas ir spyna */
const FORMOS = { tri: 'M0 -15L15 11H-15Z', kvad: 'M-13 -13H13V13H-13Z', apv: 'M-14 0A14 14 0 1 1 14 0A14 14 0 1 1 -14 0Z' }, FV = { tri: 'Trikampis', kvad: 'Kvadratas', apv: 'Apskritimas' };
const imunitetas = {
  pradzia: () => ({ e: 0, klaida: null }),
  pies(b) {
    const f = b.e < 3 ? 'tri' : 'kvad', pagauta = [1, 2, 4].includes(b.e);
    const priesas = (x, y) => g(ap(0, 0, 25, R) + eile(8, (i) => { const a = i * Math.PI / 4; return lin(`M${(25 * Math.cos(a)).toFixed(1)} ${(25 * Math.sin(a)).toFixed(1)}L${(33 * Math.cos(a)).toFixed(1)} ${(33 * Math.sin(a)).toFixed(1)}`, { st: 4 }); }) + plot(FORMOS[f], B), { x, y, k: pagauta ? '' : 'sv-supa' });
    const antik = (x, y, form, ok, k) => pal(k, g(lin('M0 44V22L-15 4M0 22L15 4', { st: 7 }) + plot(FORMOS[form], ok ? '#7fdca4' : B, { st: 3 }), { x, y }));
    return priesas(160, 62) + (pagauta ? eile(5, (i) => { const a = Math.PI * (0.05 + i * 0.225); return g(lin('M-8 0L0 10V22M8 0L0 10', { st: 4, sp: T }), { x: Math.round(160 + 42 * Math.cos(a)), y: Math.round(62 + 42 * Math.sin(a)), r: Math.round(a * 57.3 - 90) }); }) + varnele(222, 40, 0.9) : '')
      + ['tri', 'kvad', 'apv'].map((k, i) => antik(68 + i * 92, 146, k, pagauta && k === f, k)).join('')
      + (b.klaida ? iksas(68 + ['tri', 'kvad', 'apv'].indexOf(b.klaida) * 92, 146, 0.9) : '')
      + (b.e === 1 ? etik(62, 40, 'ne viena diena') : b.e === 2 ? etik(76, 20, 'gerokai greičiau') : b.e === 3 ? etik(62, 40, 'naujas!') : '');
  },
  sako: (b) => (b.klaida ? '**Neprilipo.** Forma netinka, kaip ne tas raktas spynai.' : ['Įsibrovėlis turi ženklą. Kuris antikūnas prie jo tinka?', '**Prilipo!** Pirmą kartą tinkamos ląstelės dar reikia surasti ir padauginti, tad kol kas sergi. Bet dalis jų lieka budėti.', '**Tas pats? Jau pažįstam.** Atminties ląstelės puola iškart, ir gali nė nepajusti. Taip veikia ir skiepai.', '**Šito dar nematėm.** Ženklas kitas, senas antikūnas netinka. Kuris tiks dabar?', '**Prilipo!** Naujam ženklui – naujas antikūnas. Todėl nauja sloga vis pasiseka iš pradžių, o sena – ne.'][b.e]),
  mygt: (b) => (b.e === 1 ? [{ k: 'vel', t: 'Grįžta tas pats' }] : b.e === 2 ? [{ k: 'kitas', t: 'Atėjo kitoks' }] : b.e === 4 ? [] : Object.entries(FV).map(([k, t]) => ({ k, t }))),
  daryk(b, k) {
    if (b.e === 1 && k === 'vel') b.e = 2; else if (b.e === 2 && k === 'kitas') { b.e = 3; b.gal = true; }
    else if (FV[k] && (b.e === 0 || b.e === 3)) { const f = b.e ? 'kvad' : 'tri'; b.klaida = k === f ? null : k; if (k === f) { b.e = b.e ? 4 : 1; if (b.gal) b.baigta = true; } }
  },
  gana: (b) => Boolean(b.gal),
};

/* 8. Hormonai: cukraus kreivė */
const hormonai = {
  pradzia: () => ({ h: Array(14).fill(0), kas: null, buta: [] }),
  pies(b) {
    const H = b.h.slice(-14), x = (i) => 30 + i * 17, y = (v) => 108 - v * 62;
    const ins = b.kas === 'valgyk', gli = b.kas === 'bek';
    return st(20, 86, 236, 44, '#7fdca4', { r: 8, st: 0 }) + lin('M20 24V192H262', { st: 4 }) + tx(140, 212, 'laikas', { d: 13 }) + tx(140, 182, 'žalia – kiek turi būti', { d: 13 })
      + `<polyline points="${H.map((v, i) => `${x(i)},${y(v).toFixed(1)}`).join(' ')}" fill="none" stroke="${T}" stroke-width="5"/>` + ap(x(H.length - 1), y(H.at(-1)), 8, R)
      + tx(28, 20, 'cukrus kraujyje', { d: 13, a: 'start' })
      + g(st(-22, -30, 44, 60, ins ? '#ffd02e' : B, { r: 12 }) + tx(0, -6, 'insu-', { d: 13 }) + tx(0, 10, 'linas', { d: 13 }), { x: 290, y: 66, k: ins ? 'sv-pulsas' : '' })
      + g(st(-22, -30, 44, 60, gli ? '#ffd02e' : B, { r: 12 }) + tx(0, -12, 'gliu-', { d: 12 }) + tx(0, 4, 'kago-', { d: 12 }) + tx(0, 20, 'nas', { d: 12 }), { x: 290, y: 152, k: gli ? 'sv-pulsas' : '' });
  },
  sako: (b) => ({ valgyk: 'Cukrus šoko aukštyn. Kasa per kraują išsiuntė **insuliną**: „Ląstelės, atidarykit duris!“ Cukrus nusileido.', bek: 'Raumenys sudegino, cukrus nukrito. Kasa išsiuntė **gliukagoną**: „Kepenys, paleiskit atsargas!“ Vėl juostoje.', lauk: '**Beveik nieko.** Kasa vis truputį pakoreguoja, kaip termostatas namuose.' }[b.kas] ?? 'Pabandyk išmušti cukrų iš žalios juostos.'),
  mygt: () => [{ k: 'valgyk', t: 'Suvalgau bandelę' }, { k: 'bek', t: 'Bėgu' }, { k: 'lauk', t: 'Laukiu' }],
  daryk(b, k) { b.kas = k; b.h = [...b.h, ...{ valgyk: [0.5, 1.05, 1.15, 0.8, 0.4, 0.1, 0], bek: [-0.35, -0.75, -0.8, -0.5, -0.2, 0, 0], lauk: [0.12, -0.1, 0.08, -0.06, 0.05, 0, 0] }[k]].slice(-28); if (!b.buta.includes(k)) b.buta.push(k); },
  gana: (b) => b.buta.includes('valgyk') && b.buta.includes('bek'),
};

/* 9. Smegenys: naudojama jungtis stiprėja */
const smegenys = {
  pradzia: () => ({ s: 1, n: 0, kas: null }),
  pies(b) {
    const w = 2 + b.s * 3.4, K = [[58, 60], [58, 160], [262, 60], [262, 160], [160, 30]];
    return lin('M58 60L160 30L262 60M58 160L262 60M58 60L58 160', { st: 2.5 }) + lin('M72 152C120 118 196 122 248 152', { st: w, sp: b.s >= 4 ? '#ffd02e' : T }) + (b.s >= 4 ? lin('M72 152C120 118 196 122 248 152', { st: 2.5 }) : '')
      + K.map(([x, y], i) => ap(x, y, i === 1 || i === 3 ? 21 : 13, i === 1 || i === 3 ? '#ffd02e' : B) + ap(x, y, 5, T, { st: 0 })).join('')
      + (b.kas === 'kartok' ? `<g class="sv-beg">${zaib(96, 116, 0.75, '#ffd02e')}</g>` : '')
      + tx(58, 202, '„sirena“', { d: 14 }) + tx(258, 202, '„slėpkis“', { d: 14 }) + tx(160, 172, ['vos matyti', 'takelis', 'kelias', 'plentas', 'autostrada'][Math.min(4, b.s - 1)], { d: 14, sv: 750 });
  },
  sako: (b) => (!b.kas ? 'Dvi ląstelės: viena „žino“ sireną, kita – ką daryti. Pakartok kelis kartus.' : b.kas === 'pertrauka' && b.pries === 1 ? 'Čia dar nėra kam blankti. **Pirma pakartok kelis kartus.**' : b.kas === 'pertrauka' ? '**Nublanko.** Nenaudojama jungtis silpnėja. Bet pėdsakas lieka, tad antrą kartą išmoksti greičiau.' : b.s >= 5 ? '**Autostrada.** Dabar „sirena“ ir „slėpkis“ ateina kartu, net kai galvoti nėra kada.' : 'Signalas prabėgo, jungtis sustorėjo. Dar kartą?'),
  mygt: () => [{ k: 'kartok', t: 'Pakartoju' }, { k: 'pertrauka', t: 'Mėnesį nekartoju' }],
  daryk(b, k) { b.kas = k; b.n++; b.pries = b.s; b.s = k === 'kartok' ? Math.min(5, b.s + 1) : Math.max(1, b.s - 2); if (k === 'pertrauka' && b.pries > 1) b.p = true; },
  gana: (b) => b.n >= 4 && Boolean(b.p),
};

/* 10. Dauginimasis: iš kiekvienos poros – viena */
const chr = (x, y, f, h) => st(x - 6, y - h / 2, 12, h, f, { r: 6, st: 2.8 }) + lin(`M${x - 5} ${y}H${x + 5}`, { st: 2.5 });
const AUKST = [42, 36, 30, 24], M2 = ['#ffd02e', '#ffa48f'], TT = ['#8fb8ff', '#7fdca4'];
const dauginimasis = {
  pradzia: () => ({ m: [0, 0, 0, 0], t: [0, 0, 0, 0], n: 0 }),
  pies: (b) => etik(82, 20, 'mama') + etik(238, 20, 'tėtis')
    + AUKST.map((h, i) => { const x = 36 + i * 31, y = 62; return chr(x - 7, y, M2[0], h) + chr(x + 7, y, M2[1], h) + (b.n ? ap(x + (b.m[i] ? 7 : -7), y + h / 2 + 9, 3.5, T, { st: 0 }) : ''); }).join('')
    + AUKST.map((h, i) => { const x = 192 + i * 31, y = 62; return chr(x - 7, y, TT[0], h) + chr(x + 7, y, TT[1], h) + (b.n ? ap(x + (b.t[i] ? 7 : -7), y + h / 2 + 9, 3.5, T, { st: 0 }) : ''); }).join('')
    + rod(82, 104, 118, 126) + rod(238, 104, 202, 126) + ap(160, 160, 50, B)
    + (b.n ? AUKST.map((h, i) => { const x = 127 + i * 22; return chr(x - 5, 160, M2[b.m[i]], h * 0.9) + chr(x + 6, 160, TT[b.t[i]], h * 0.9); }).join('') : tx(160, 168, '?', { d: 30 })) + (b.n ? etik(268, 196, `${b.n}-${b.n % 10 === 3 && b.n % 100 !== 13 ? 'ias' : 'as'} vaikas`) : ''),
  sako: (b) => (!b.n ? 'Kiekviena pora duoda tik vieną iš dviejų. Kurią – nusprendžia atsitiktinumas. Trauk.' : b.n < 3 ? 'Taškeliai rodo, kas pateko. Trauk dar – ar bus toks pat?' : 'Čia tik 4 poros, o tavo ląstelėse jų **23**. Vien iš vieno žmogaus išeina per 8 milijonus skirtingų rinkinių.'),
  mygt: (b) => [{ k: 'trauk', t: b.n ? 'Dar vienas vaikas' : 'Trauk' }],
  daryk(b, k, rnd = Math.random) { const p = () => (rnd() < 0.5 ? 0 : 1), buvo = [...b.m, ...b.t].join(''); for (let i = 0; i < 9; i++) { b.m = b.m.map(p); b.t = b.t.map(p); if ([...b.m, ...b.t].join('') !== buvo) break; } b.n++; },
  gana: (b) => b.n >= 3,
};

/* 11. Evoliucija: bakterijos ir antibiotikas */
const VB = 24, bakt = (x, y, ats) => g(st(-12, -7, 24, 14, ats ? G : B, { r: 7, st: 3 }), { x, y, r: (x * 7 + y * 3) % 60 - 30 });
const evoliucija = {
  pradzia: () => ({ v: Array.from({ length: VB }, (_, i) => (i === 7 || i === 16 ? 2 : 1)), karta: 0, kas: null, vaistu: 0 }),
  pies(b) {
    const ats = b.v.filter((x) => x === 2).length, viso = b.v.filter(Boolean).length;
    return st(14, 34, 292, 144, 'none', { r: 26, st: 5 }) + b.v.map((x, i) => (x ? bakt(44 + (i % 8) * 33 + (i % 3) * 3, 62 + Math.floor(i / 8) * 42 + (i % 2) * 6, x === 2) : '')).join('')
      + tx(160, 22, b.kas === 'vaistas' ? 'po antibiotiko' : b.karta ? 'kitos kartos' : 'pradžia', { d: 14 }) + bakt(30, 202, true) + tx(48, 207, `atsparios: ${ats} iš ${viso}`, { d: 14, a: 'start' });
  },
  sako: (b) => (!b.kas ? 'Dvi žalios atsparios – taip išėjo iš atsitiktinės DNR klaidos, vaisto jos dar nematė. Duok antibiotiko.' : b.vaistu >= 2 && b.kas === 'vaistas' ? `**${b.vaistu === 2 ? 'Dabar liko vien atsparios.' : 'Nieko nebepakeitė.'}** Niekas nenusprendė tapti atsparus. Tiesiog kitos nebeturi vaikų.` : b.kas === 'vaistas' ? 'Dauguma žuvo. Liko dvi atsparios ir viena, kuriai tiesiog pasisekė. Dabar leisk daugintis.' : 'Vietos buvo daug, konkurentų – beveik jokių. **Palikuonys paveldi atsparumą.** Bandyk antibiotiką dar kartą.'),
  mygt: (b) => [{ k: 'vaistas', t: 'Antibiotikas', iks: b.kas === 'vaistas' }, { k: 'daugink', t: 'Leisk daugintis', iks: b.v.every(Boolean) }],
  daryk(b, k) {
    if (k === 'vaistas') { b.v = b.v.map((x) => (x === 2 ? 2 : 0)); if (!b.vaistu) b.v[11] = 1; b.vaistu++; }
    if (k === 'daugink') { const liko = b.v.filter(Boolean); let j = 0; b.v = b.v.map((x) => x || liko[j++ % liko.length]); b.karta++; }
    b.kas = k;
  },
  gana: (b) => b.vaistu >= 2,
};

/* 12. Ekosistema: ūdra, ežiai, dumbliai */
const udra = (x, y) => g(plot('M-30 4C-26 -14 16 -14 26 -2C40 -2 42 10 30 12C10 16 -20 16 -30 4Z', '#9a6b4b') + lin('M-28 4Q-44 -2 -48 -12', { st: 6 }) + `<circle cx="28" cy="2" r="2.4" fill="${T}" stroke="none"/>` + lin('M-8 14l-4 8M10 14l4 8', { st: 4 }), { x, y, k: 'sv-supa' });
const ezys = (x, y) => g(eile(9, (i) => { const a = Math.PI + i * Math.PI / 8; return lin(`M0 0L${(15 * Math.cos(a)).toFixed(1)} ${(15 * Math.sin(a)).toFixed(1)}`, { st: 2.5 }); }) + plot('M-9 0A9 9 0 0 1 9 0Z', '#5a3a7a', { st: 2.5 }), { x, y });
const dumblis = (x, h) => lin(`M${x} 190C${x - 14} ${190 - h * 0.35} ${x + 14} ${190 - h * 0.65} ${x} ${190 - h}`, { sp: G, st: 7 }) + eile(Math.max(0, Math.floor(h / 26)), (i) => lin(`M${x} ${178 - i * 26}q${i % 2 ? 14 : -14} -4 ${i % 2 ? 17 : -17} -14`, { sp: G, st: 5 }));
const ekosistema = {
  pradzia: () => ({ u: true, z: 0, buta: false }),
  pies(b) {
    const h = [130, 78, 18][b.z], e = [2, 6, 12][b.z];
    return lin('M10 34q16 -9 32 0t32 0t32 0t32 0t32 0t32 0t32 0t32 0t32 0', { st: 3 }) + [40, 92, 144, 196, 248, 288].map((x) => dumblis(x, h)).join('') + lin('M8 192H312', { st: 5 }) + eile(e, (i) => ezys(28 + (i * 97) % 272, 190))
      + (b.u ? udra(116, 66) + udra(226, 96) : '') + tx(160, 212, `ūdros: ${b.u ? 'yra' : 'nėra'} · ežiai: ${e} · dumbliai: ${['miškas', b.u ? 'atauga' : 'retėja', 'plyna'][b.z]}`, { d: 13 });
  },
  sako: (b) => (b.u && !b.buta && b.z === 0 ? 'Ūdra ėda ežius, ežiai ėda dumblius. O dumbliuose gyvena žuvys. Kas bus be ūdrų?' : b.u ? (b.z ? 'Ūdros grįžo prie stalo. Palauk dar.' : 'Vėl miškas. Čia užteko dviejų paspaudimų, o jūroje tai ilgas ir netikras darbas.') : b.z === 0 ? 'Ūdrų nebėra. Kol kas ramu. Praleisk laiko.' : b.z === 1 ? '**Ežių niekas nebeėda.** Jie dauginasi ir kremta dumblius. Praleisk dar.' : '**Dykvietė.** Dumblių niekas nekirto – tik dingo ūdros. Ir žuvys neteko namų.'),
  mygt: (b) => [{ k: 'udros', t: b.u ? 'Pašalink ūdras' : 'Grąžink ūdras' }, { k: 'laikas', t: 'Praleisk laiko', iks: b.u ? b.z === 0 : b.z === 2 }],
  daryk(b, k) { if (k === 'udros') { b.u = !b.u; } else b.z = Math.min(2, Math.max(0, b.z + (b.u ? -1 : 1))); if (b.z === 2) b.buta = true; },
  gana: (b) => b.buta,
};

export const ZAISLAI = { lastele, energija, dnr, baltymai, nervas, kraujas, imunitetas, hormonai, smegenys, dauginimasis, evoliucija, ekosistema };
/** Tie patys piešiniai ramybės būsenos – pamokos viršeliui ir sąrašams. */
export default { ...Object.fromEntries(Object.entries(ZAISLAI).map(([k, z]) => [`z-${k}`, () => z.pies(z.pradzia())])), 'z-grandine': () => baltymai.pies({ i: 5, keista: false }) };

