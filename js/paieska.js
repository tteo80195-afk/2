// Paieška po pamokas, situacijas ir krizių korteles. Be lietuviškų raidžių ir su kitokia galūne irgi randa.
const be = (t) => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const zodziai = (t) => be(t).split(/[^a-z0-9]+/).filter(Boolean);
/** Žodžiai, be kurių klausimo prasmė nesikeičia: „ką daryti, jei dega“ → „dega“. */
const TUSTI = new Set(['ka', 'kas', 'daryti', 'darau', 'jei', 'jeigu', 'kai', 'kaip', 'man', 'mane', 'yra', 'ar', 'su', 'is', 'del', 'labai', 'dabar', 'padekit', 'gelbekit']);
/** Galūnė lietuviškai keičiasi, tad lyginam pradžią: „nuomos“ → „nuom“, „kraujuoja“ → „krauju“. */
export const kamienas = (z) => (z.length >= 8 ? z.slice(0, -3) : z.length >= 6 ? z.slice(0, -2) : z.length >= 4 ? z.slice(0, -1) : z);

const eilutes = (x) => typeof x === 'string' ? [x] : Array.isArray(x) ? x.flatMap(eilutes)
  : x && typeof x === 'object' ? Object.entries(x).flatMap(([k, v]) => (['pies', 'i', 'id', 'sritis', 'pamoka', 'url', 'saltiniai', 's', 'gr', 'tipas', 'data'].includes(k) ? [] : eilutes(v))) : [];

export function indeksas({ pamokos, situacijos, korteles, raktazodziai = {} }) {
  const d = (rusis, x) => ({ rusis, id: x.id, sritis: x.sritis, v: x.v, apie: x.kabliukas ?? x.z?.[0]?.d ?? '',
    laukai: [[12, zodziai(x.v)], [6, zodziai([x.kabliukas ?? '', ...(x.issinesk ?? []), raktazodziai[x.id] ?? ''].join(' '))], [1, zodziai(eilutes(x).join(' '))]] });
  return [...korteles.map((x) => d('dabar', x)), ...pamokos.map((x) => d('pamoka', x)), ...situacijos.map((x) => d('situacija', x))];
}

/** Randa tuos, kuriuose yra visi užklausos žodžiai; geriausi – pirmi. Neradus – bando trumpesnę žodžio pradžią. */
export function ieskok(ind, uzklausa, kiek = 12) {
  const r = rask(ind, uzklausa, kiek, kamienas);
  return r.length ? r : rask(ind, uzklausa, kiek, (z) => (z.length > 6 ? z.slice(0, 5) : kamienas(z)));
}

function rask(ind, uzklausa, kiek, trumpink) {
  const visi = zodziai(uzklausa).filter((z) => z.length > 1), svarbus = visi.filter((z) => !TUSTI.has(z)), q = svarbus.length ? svarbus : visi;
  if (!q.length) return [];
  const r = [];
  for (const x of ind) {
    let viso = 0;
    for (const z of q) {
      const k = trumpink(z); let b = 0;
      for (const [svoris, zz] of x.laukai) {
        const tiksliai = zz.filter((w) => w.startsWith(z)).length, apytiksliai = zz.filter((w) => w.startsWith(k)).length;
        b += svoris * (Math.min(tiksliai, 4) + 0.6 * Math.min(apytiksliai, 4));
      }
      if (!b) { viso = 0; break; }
      viso += b;
    }
    if (viso) r.push([viso, x]);
  }
  r.sort((a, b) => b[0] - a[0]);
  // Kas dabar kraujuoja, tam pamokos nereikia: krizės kortelė, tinkanti pagal pavadinimą ar raktažodžius, visada pirma.
  const kortele = ([, x]) => x.rusis === 'dabar' && q.every((z) => x.laukai.some(([svoris, zz]) => svoris >= 6 && zz.some((w) => w.startsWith(trumpink(z)))));
  // Kai žmogus rašo „nenoriu gyventi“, jokių pamokų šalia: tik ši kortelė.
  const sunku = r.find((x) => x[1].id === 'sunku' && kortele(x));
  if (sunku) return [sunku[1]];
  const [pirmos, kitos] = [r.filter(kortele), r.filter((x) => !kortele(x))];
  // Atsitiktinis paminėjimas tekste neverta vietos šalia tikro radinio.
  return [...pirmos, ...kitos.filter(([v]) => v >= kitos[0][0] * 0.2)].slice(0, kiek).map(([, x]) => x);
}
