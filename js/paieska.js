// Paieška po pamokas, situacijas ir krizių korteles. Be lietuviškų raidžių ir su kitokia galūne irgi randa.
const be = (t) => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const zodziai = (t) => be(t).split(/[^a-z0-9]+/).filter(Boolean);
/** Žodžiai, be kurių klausimo prasmė nesikeičia: „ką daryti, jei dega“ → „dega“. */
const TUSTI = new Set(['ant', 'ir', 'ka', 'kas', 'daryti', 'darau', 'jei', 'jeigu', 'kai', 'kaip', 'man', 'mane', 'yra', 'ar', 'su', 'is', 'del', 'labai', 'dabar', 'padekit', 'gelbekit', 'jauciu', 'jauciuosi', 'jauciasi', 'matau', 'girdziu']);
/** Kas ar kur – svarbu tik rikiuojant: „dega butas“ ir „dūsta žmogus“ turi rasti tą patį, ką „dega“ ir „dūsta“. */
const KAS_KUR = 'zmog vaik butas bute buto nam kambar gatv kiem namuo namie namai namas rank koja kojos kojai mama mamai tet tev teve vyr zmon dukr sun sunus brol ses draug kolega senel mociut kaimyn katin mano musu cia jis ji jam jai kazk kudik masin telefon'.split(' ');
const papildomas = (z) => KAS_KUR.some((k) => (k.length > 3 ? z.startsWith(k) : z === k));
/** Žodžiai, kurie vieni nieko nepasako apie krizę. */
const SILPNI = ['noriu', 'nenor', 'nebenor', 'viskas', 'nera', 'nebegal', 'negal', 'gyven', 'bijau', 'skauda', 'daug', 'stipr', 'pavog']; // „pavogė“ kamienas sutampa su „pavojus“
const stiprus = (z) => !papildomas(z) && !SILPNI.some((s) => z.startsWith(s));
/** Galūnė lietuviškai keičiasi, tad lyginam pradžią: „nuomos“ → „nuom“, „kraujuoja“ → „krauju“. */
export const kamienas = (z) => (z.length >= 8 ? z.slice(0, -3) : z.length >= 6 ? z.slice(0, -2) : z.length >= 4 ? z.slice(0, -1) : z);

const eilutes = (x) => typeof x === 'string' ? [x] : Array.isArray(x) ? x.flatMap(eilutes)
  : x && typeof x === 'object' ? Object.entries(x).flatMap(([k, v]) => (['pies', 'i', 'id', 'sritis', 'pamoka', 'url', 'saltiniai', 's', 'gr', 'tipas', 'data'].includes(k) ? [] : eilutes(v))) : [];

export function indeksas({ pamokos, situacijos, korteles, rastai = [], irankiai = [], raktazodziai = {} }) {
  const d = (rusis, x) => ({ rusis, id: x.id, sritis: x.sritis, v: x.v, apie: x.kabliukas ?? x.apie ?? x.z?.[0]?.d ?? '',
    laukai: [[12, zodziai(x.v)], [6, zodziai([x.kabliukas ?? '', ...(x.issinesk ?? []), x.zodziai ?? '', raktazodziai[x.id] ?? ''].join(' '))], [1, zodziai(eilutes(x).join(' '))]] });
  return [...korteles.map((x) => d('dabar', x)), ...pamokos.map((x) => d('pamoka', x)), ...situacijos.map((x) => d('situacija', x)), ...rastai.map((x) => d('rastai', x)), ...irankiai.map((x) => d('irankis', x))];
}

/** Kai žmogui blogiausia, jis parašo vieną kartą. Todėl ne raktažodžiai, o įprastos frazės: su „ne“ ir be, be lietuviškų raidžių.
 *  Geriau kartą parodyti be reikalo prie liūdnos frazės, nei nutylėti. */
const SUNKU = [
  /\bpasidar\w* (sau )?gal[oa]\b/,
  /\b(nor\w*|galvoj\w*|mastau|svajoj\w*|mint\w*|laik\w* pats) (\w+ ){0,3}(nu)?mir(ti|t|ciau|siu)\b/, /^(nu)?mirti$/, /\bne(be)?(nor|nesinor)\w* (\w+ ){0,2}(gyvent?\w*|egzistuot\w*|nubust\w*|nubusti|prabust\w*|pabust\w*|atsibust\w*)\b/, /\bne(be)?nor\w* (cia )?buti$/, /\b(nenor|nebenor|nesinor|nebesinor)\w* (daugiau )?nieko( daugiau)?$|\bnieko (daugiau )?(nebenor|nenor|nebesinor|nesinor)\w*$/,
  /\bmanes (cia )?(nebut\w*|nebebut\w*|nebus|nebera|niekam)\b/, /\bbe manes\b.*\b(geriau|lengviau)|\b(geriau|lengviau)\b.*\bbe manes\b/, /\b(geriau|gaila)\b.*\b(negim|mirt|mirc|neegzist)\w*|\bnegim(es|usi)\b/,
  /\b(nu|pa)?si?zud\w*|\bnusizud\w*|\bzud(ytis|aus|osi|ysi\w*)\b|\bsavizud\w*|\bsuicid\w*/, /\b(pasi|nusi)kar(ti|t|siu|iau|e|s|es|usi)\b|\bkar(iuosi|siuosi)\b/,
  /\b(zalojuos\w*|zalojas\w*|zalotis|susizalot\w*|susizalosiu|pjaustaus\w*|pjaustos\w*|pjaustyt\w*|raizaus\w*|raizos\w*|pjausiuos\w*)\b/, /\b(zaloj|zalot|suzalot|pjaust|raiz|deginu|musu|skriaud|nuskriaust|pakenk|nekenc|nekent)\w*\b.*\b(save|sau|saves)\b|\b(save|sau|saves)\b.*\b(zaloj|zalot|suzalot|pjaust|raiz|deginu|musu|skriaud|pakenk|nekenc|nekent)\w*/, /\b(pjau|pjov|pjaust|perpj|persipj|susipj)\w*\b.*\bven(as|a|os)\b|\bven(as|a|os)\b.*(pjau|pjov|pjaust|perpj|persipj|susipj)/,
  /\bsau gyvyb|\bgyvyb\w* sau\b|\b(baigti|uzbaigti|nutraukti|baigsiu|pasitraukti)\b.*\b(gyvenim\w*|gyvybe|viska|save|su savimi|is gyvenimo)\b|\b(gyvenim\w*|viska|save) (baigti|uzbaigti|nutraukti)\b|\bviskas (tiesiog )?(baigtusi|pasibaigtu)\b/, /\bnor\w* (tiesiog |visam laikui )?(isnykt|pranykt|dingt)i?( visam laikui| is cia| is gyvenimo)?$/,
  /\buzmig\w*\b.*\b(nepabus|nebepabus|neatsibus|nebeatsibus|neprabus|nebeprabus|nenubus|nebenubus)\w*/, /\bniekam\b.*\bne(be)?(reikaling|reik|rup)\w*|\bne(be)?reikaling\w* niekam\b/, /\b(ne(be)?turi\w*|ne(be)?mat\w*|nera|nebera)\b.*\bprasm\w*|\bprasmes (nera|nebera|nebematau|nematau)\b|\bbeprasm\w*/,
  /\bpavarg\w* (gyvent|nuo (gyvenim|visko|saves))|\bpavarg\w* .*\bgyventi\b/, /\bne(be)?istver\w*|^nebegaliu$|\bnebegaliu( (daugiau|taip|gyvent\w*|viso sito|nieko))+$|\bnegaliu taip( daugiau)? gyvent/, /\bne(be)?(ra|be?ra|turiu|beturiu|verta|mat\w*)\b.*\b(del ko|kam|kodel)\b.*\bgyvent|\b(neverta|nebeverta|nesinori|nebesinori|kam|nusibodo|atsibodo) gyvent/, /\b(nu|is)?sok(ti|siu|ciau)\b.*\b(nuo|pro)\b.*\b(tilt|stog|lang|balkon|traukin)\w*/, /\bpo traukiniu\b/,
];
export const arSunku = (uzklausa) => { const t = zodziai(uzklausa).join(' '); return SUNKU.some((r) => r.test(t)); };
/** Žodis sutampa, o bėda ne ta: kai čiaupas tuščias, niekas neskęsta. */
const NE_TA = { policija: /\bkrato\b/, traukuliai: /\bperkreip|\bkrat(a|os)\b/, astma: /\bblog\w* oras\b/, uzspringo: /\bblog\w* oras\b|\bpamet/, namai: /\bpaimti|\bsaugikl/, sirena: /\b(truksta|nesikisa|iveda) oro?|\boras\b/, radinys: /\bnarkot|\bbalionas/, galva: /\bkav|\barbat|\bsriub/, saudo: /\bpaimti|\bpasidary/, miskas: /\bpaveiksl|\bpasikab/, alergija: /\bveid\w* (nukrit|perkr)|\bperkreip|\bnusideg|\btemsta|\bmelyn|\b(dulk|siuksl|skiedr|krisl|drozl|pjuven)/, sunku: /\b(vaik|kudik)\w* verk|\bnebera (\w+ )?(vand|elektr|duon|rys|internet|svies|silum|duj|pinig|laik|maist|cukr|kur|kav|piet|bilet|viet)/, krutine: /\bsekasi|\bsekes|nuotaik|\bblog\w* oras\b|\bsapn/, panika: /\b(vaik|kudik)\w* verk|\bsekasi|\bsekes|nuotaik|\bblog\w* oras\b|\bsapn/, luzis: /\bistrig/, gyvate: /\bvor|\bsuo\b|\bsun[iy]|\bkat[eiy]/, perkaito: /\bkav|\barbat|\bsriub|aliej|rieb|\bvand/, susalo: /prakait/, nudege: /\bnubeg|\b(nera|nebera|neturi\w*|dingo|neteka|nebeteka)\b/, srove: /\bkrat(a|os)\b|^(?!.*(srov|elektr|laid|rozet)).*\bkrato\b|\b(nera|nebera|neturi\w*|dingo)\b/, gaisras: /\bkarsci/, insultas: /\bmelyn|\bvaik|\bsu manim|tin(o|sta|usi)\b/, nekvepuoja: /\bveid\w* (nukrit|perkr)|\bperkreip|\b(nukritau|griuvau|parkritau|pargriuvau)\b|sird\w* (dauz|plak|permu)/, vaikas: /sird\w* (dauz|plak|permu)/, samone: /\bveid\w* (nukrit|perkr)|\bperkreip|\b(nukritau|griuvau|parkritau|pargriuvau)\b/, skesta: /\bnubeg|verdan|\bkarst\w* vand|\b(nera|nebera|neturi\w*|dingo|neteka|nebeteka|isjung\w*|atjung\w*|baigesi)\b.*\bvand|\bvand\w* (nera|nebera|neturi\w*|dingo|neteka|nebeteka|baigesi)/, dingo: /^(?!.*(vaik|sun[us]|dukr|mama|tet|mociut|senel)).*\bpameci|\bvand|\bpaveiksl|\bpasikab/, vanduo: /\bnos(is|ies|y)\b|\b(nera|nebera|neturi\w*|dingo|neteka|isjung\w*|atjung\w*)\b.*\bvand|\bzem(e|es|em|emis)\b/, elektra: /\bgeria\b|\bmus(a|e)\b(?! saugikl)|\bpameciau\b|\bvand/ };

/** Randa tuos, kuriuose yra visi užklausos žodžiai; geriausi – pirmi. Neradus – bando trumpesnę žodžio pradžią. */
export function ieskok(ind, uzklausa, kiek = 12) {
  const s = arSunku(uzklausa) && ind.find((x) => x.id === 'sunku'); if (s) return pazymek([s], 1);
  const r = rask(ind, uzklausa, kiek, kamienas);
  return r.length ? r : rask(ind, uzklausa, kiek, (z) => (z.length > 6 ? z.slice(0, 5) : kamienas(z)));
}

const pazymek = (sar, n) => Object.defineProperty(sar, 'tikros', { value: n });

function rask(ind, uzklausa, kiek, trumpink) {
  // „Kvepia“ be varnelės virstų „kvėpuoja“, o „nebekvėpuoja“ – tas pats, kas „nekvėpuoja“.
  const visi = zodziai(be(uzklausa).replace(/\b(melyn\w* (veid|lup)\w*|(veid|lup)\w* melyn\w*)/, 'melynuoja')).map((z) => (/^kvepi(a|antis|ancia)?$/.test(z) ? 'smirda' : /^nebe(?!r[ao])\w{4}/.test(z) ? `ne${z.slice(4)}` : z)).filter((z) => z.length > 1), svarbus = visi.filter((z) => !TUSTI.has(z)), q = svarbus.length ? svarbus : visi;
  if (!q.length) return [];
  const r = [], fraze = visi.join(' ');
  for (const x of ind) {
    if (NE_TA[x.id]?.test(fraze)) continue;
    let viso = 0, dalis = false;
    for (const z of q) {
      const k = trumpink(z); let b = 0;
      for (const [svoris, zz] of x.laukai) {
        const tiksliai = zz.filter((w) => w.startsWith(z)).length, apytiksliai = zz.filter((w) => w.startsWith(k)).length;
        b += svoris * (Math.min(tiksliai, 4) + 0.6 * Math.min(apytiksliai, 4));
      }
      if (!b && x.rusis === 'dabar') { dalis ||= !papildomas(z); continue; }
      if (!b) { viso = 0; break; }
      viso += b;
    }
    // „vaikas“ – pirma kortelė, kuri taip ir prasideda.
    if (viso && x.rusis === 'dabar' && x.laukai[0][1][0]?.startsWith(trumpink(q[0]))) viso += 30;
    if (viso) r.push([dalis ? viso * 0.3 : viso, x, dalis]);
  }
  r.sort((a, b) => b[0] - a[0]);
  // Kas dabar kraujuoja, tam pamokos nereikia: krizės kortelė, tinkanti pagal pavadinimą ar raktažodžius, visada pirma.
  // Užtenka vieno stipraus žodžio: panikoje rašoma fraze.
  const tinka = (x, z) => x.laukai.some(([svoris, zz]) => svoris >= 6 && zz.some((w) => { const k = trumpink(z); return w.startsWith(k) && (k.length > 3 || w.length <= z.length + 2); })); // „pasą“ – ne „pasikarti“
  const kortele = ([, x]) => x.rusis === 'dabar' && (q.every((z) => tinka(x, z)) || q.some((z) => stiprus(z) && tinka(x, z)));
  // Kai žmogus rašo „nenoriu gyventi“, jokių pamokų šalia: tik ši kortelė.
  const sunku = !visi.includes('noru') && r.find((x) => x[1].id === 'sunku' && kortele(x));
  if (sunku) return pazymek([sunku[1]], 1);
  // Jei kuri nors kortelė atitinka visus žodžius („pasiklydo vaikas“), tos, kurios pataikė tik į vieną, nebereikalingos.
  const visai = r.filter(([, x]) => x.rusis === 'dabar' && q.every((z) => tinka(x, z)));
  const [pirmos, kitos] = [visai.length ? visai : r.filter(kortele), r.filter((x) => !kortele(x) && !x[2])];
  // Atsitiktinis paminėjimas tekste neverta vietos šalia tikro radinio.
  // Kortelė, kurioje žodis tik paminėtas („telefoną“), eina po pamokų – kitaip apsimestų atsakymu.
  const verti = kitos.filter(([v, x]) => x.id !== 'sunku' && v >= kitos[0][0] * 0.2), minimos = verti.filter(([, x]) => x.rusis === 'dabar');
  // `tikros` – kiek pirmų kortelių tinka iš tikrųjų. Kitos tik paminėjo tą žodį, tad apsimesti atsakymu negali.
  return pazymek([...pirmos, ...verti.filter((x) => !minimos.includes(x)), ...minimos].slice(0, kiek).map(([, x]) => x), Math.min(kiek, pirmos.length));
}
