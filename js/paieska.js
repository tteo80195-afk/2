// Paieška po pamokas, situacijas ir krizių korteles. Be lietuviškų raidžių ir su kitokia galūne irgi randa.
const be = (t) => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const zodziai = (t) => be(t).split(/[^a-z0-9]+/).filter(Boolean);
/** Žodžiai, be kurių klausimo prasmė nesikeičia: „ką daryti, jei dega“ → „dega“. */
const TUSTI = new Set(['ka', 'kas', 'daryti', 'darau', 'jei', 'jeigu', 'kai', 'kaip', 'man', 'mane', 'yra', 'ar', 'su', 'is', 'del', 'labai', 'dabar', 'padekit', 'gelbekit']);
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

/** Randa tuos, kuriuose yra visi užklausos žodžiai; geriausi – pirmi. Neradus – bando trumpesnę žodžio pradžią. */
export function ieskok(ind, uzklausa, kiek = 12) {
  const r = rask(ind, uzklausa, kiek, kamienas);
  return r.length ? r : rask(ind, uzklausa, kiek, (z) => (z.length > 6 ? z.slice(0, 5) : kamienas(z)));
}

const pazymek = (sar, n) => Object.defineProperty(sar, 'tikros', { value: n });

function rask(ind, uzklausa, kiek, trumpink) {
  const visi = zodziai(uzklausa).filter((z) => z.length > 1), svarbus = visi.filter((z) => !TUSTI.has(z)), q = svarbus.length ? svarbus : visi;
  if (!q.length) return [];
  const r = [];
  for (const x of ind) {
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
    if (viso) r.push([dalis ? viso * 0.3 : viso, x, dalis]);
  }
  r.sort((a, b) => b[0] - a[0]);
  // Kas dabar kraujuoja, tam pamokos nereikia: krizės kortelė, tinkanti pagal pavadinimą ar raktažodžius, visada pirma.
  // Užtenka vieno stipraus žodžio: panikoje rašoma fraze.
  const tinka = (x, z) => x.laukai.some(([svoris, zz]) => svoris >= 6 && zz.some((w) => w.startsWith(trumpink(z))));
  const kortele = ([, x]) => x.rusis === 'dabar' && (q.every((z) => tinka(x, z)) || q.some((z) => stiprus(z) && tinka(x, z)));
  // Kai žmogus rašo „nenoriu gyventi“, jokių pamokų šalia: tik ši kortelė.
  const sunku = !visi.includes('noru') && r.find((x) => x[1].id === 'sunku' && kortele(x));
  if (sunku) return pazymek([sunku[1]], 1);
  // Jei kuri nors kortelė atitinka visus žodžius („pasiklydo vaikas“), tos, kurios pataikė tik į vieną, nebereikalingos.
  const visai = r.filter(([, x]) => x.rusis === 'dabar' && q.every((z) => tinka(x, z)));
  const [pirmos, kitos] = [visai.length ? visai : r.filter(kortele), r.filter((x) => !kortele(x) && !x[2])];
  // Atsitiktinis paminėjimas tekste neverta vietos šalia tikro radinio.
  // Kortelė, kurioje žodis tik paminėtas („telefoną“), eina po pamokų – kitaip apsimestų atsakymu.
  const verti = kitos.filter(([v]) => v >= kitos[0][0] * 0.2), minimos = verti.filter(([, x]) => x.rusis === 'dabar');
  // `tikros` – kiek pirmų kortelių tinka iš tikrųjų. Kitos tik paminėjo tą žodį, tad apsimesti atsakymu negali.
  return pazymek([...pirmos, ...verti.filter((x) => !minimos.includes(x)), ...minimos].slice(0, kiek).map(([, x]) => x), Math.min(kiek, pirmos.length));
}
