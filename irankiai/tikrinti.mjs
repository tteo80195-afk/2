// Iš turinio surašo, ką dar reikia sutikrinti su oficialiais šaltiniais. npm run tikrinti → TIKRINTI.md
import { writeFileSync } from 'node:fs';
import { pamokos, pamokaPagal, situacijos, kortelesKrizei, SALTINIAI } from '../turinys/index.js';
const viskas = [...pamokos.map((x) => ['Pamoka', x]), ...situacijos.map((x) => ['Situacija', x]), ...kortelesKrizei.map((x) => ['Krizės kortelė', x])];
const eil = (t) => String(t).replaceAll('**', '').replace(/\s*\n\s*/g, ' ');
const teiginiai = (x) => [
  ...(x.zingsniai ?? []).flatMap((z) => {
    const a = z.a ? `${z.a}: ` : '';
    if (z.tipas === 'citata') return [`CITATA, ${z.is}: ${eil(z.c)}`, z.t && eil(z.t)].filter(Boolean);
    if (z.tipas === 'mitas') return [`${eil(z.t)} – ${z.tiesa ? 'TIESA' : 'MITAS'}. ${eil(z.p)}`];
    if (z.ats !== undefined) return [`${eil(z.k ?? z.a ?? z.t)} – ${z.atsT ?? z.ats + (z.vnt ? ` ${z.vnt}` : '')}. ${eil(z.p ?? '')}`];
    if (z.tipas === 'scena') return z.v.filter((v) => v.g === 2).map((v) => `${eil(z.t)} → ${eil(v.t)}. ${eil(v.p ?? '')}`);
    return [a + eil(z.t ?? '') + (Array.isArray(z.v) ? ` ${z.v.map((v) => eil(v.t ?? v)).join('; ')}` : '')];
  }),
  ...(x.mazgai ? Object.values(x.mazgai).filter((m) => m.kodel).map((m) => eil(m.kodel)) : []),
  ...(x.z ?? []).map((z) => eil(`${z.d} ${z.t ?? ''}`)), ...(x.ne ?? []).map((n) => `Nedaryk: ${eil(n)}`),
];
const ne = Object.entries(SALTINIAI).filter(([, s]) => !s.patikrinta);
const naudoja = (id) => viskas.filter(([, x]) => (x.s ?? pamokaPagal(x.pamoka)?.s ?? []).includes(id));
let t = `# TIKRINTI

Failą kuria \`npm run tikrinti\`, ranka nekeisk. Čia viskas, kas programėlėje pažymėta „nepatikrinta“: ${ne.length} šaltiniai. Mano aplinkoje šių puslapių atidaryti nepavyko (403), o apsaugos neapeidinėjau.

**Kaip naudotis.** Atidaryk šaltinį, palygink teiginius. Sutampa – \`turinys/saltiniai.js\` pakeisk \`ne(…)\` į \`taip(…)\` ir datą. Nesutampa – taisyk tekstą nurodytame faile. Tada \`npm run sw && npm test\`.

## Teiginiai, kuriuos verta patikrinti atskirai

Jie remiasi bendra praktika, bet nė vienas atidarytas šaltinis jų nepasako pažodžiui.

- [ ] Užuodus dujas neliesti jungiklių (kortelės, įgūdžiai)
- [ ] Degant drabužiams – sustok, krisk, voliokis
- [ ] Įsmigusio daikto netraukti, spausti aplink jį
- [ ] Tamsus šlapimas po didelio krūvio – pas gydytoją tą pačią dieną (situacija kunas-s3)
- [ ] Vandens kiekis: rašom 12 litrų žmogui trims dienoms, bet oficialiuose tekstuose yra ir kitokių skaičių

`;
const jau = new Set();
for (const [id, s] of ne) {
  const kur = naudoja(id); if (!kur.length) continue;
  t += `## ${s.v}\n\n${s.url}  \n${s.pastaba ?? ''}\n\n`;
  const seni = kur.filter(([, x]) => jau.has(x.id));
  if (seni.length) t += `Taip pat žr. aukščiau: ${seni.map(([, x]) => `\`${x.id}\``).join(', ')}\n\n`;
  for (const [r, x] of kur.filter(([, y]) => !jau.has(y.id) && jau.add(y.id))) t += `### ${r} \`${x.id}\`: ${eil(x.v)}\n\n${teiginiai(x).filter(Boolean).map((e) => `- [ ] ${e}`).join('\n')}\n\n`;
}
writeFileSync(new URL('../TIKRINTI.md', import.meta.url), t.replace(/ +\n/g, (m) => (m === '  \n' ? m : '\n')).trimEnd() + '\n');
console.log(`TIKRINTI.md: ${ne.length} šaltiniai, ${(t.match(/- \[ \]/g) ?? []).length} teiginiai`);
