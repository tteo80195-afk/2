// Ko krizių kortelės neturi, bet žmogus vis tiek rašo. Trumpas atsakymas paieškoje vietoj tuščios vietos ar svetimos kortelės.
// z – žodžių pradžios be lietuviškų raidžių: užtenka vieno sutapimo iš kiekvienos eilutės.
export const TRUMPAI = [
  { id: 'erke', v: 'Įsisiurbė erkė', z: [['erke', 'erki', 'erkut']], t: ['Suimk pincetu prie pat odos ir lygiai trauk aukštyn. Nesuk, netepk, nedegink.', 'Užsirašyk datą. Per tris mėnesius atsirado raudona dėmė ar ratas, pasijutai lyg sergant gripu? Pas gydytoją.'], s: ['SJA_ERKE', 'NHS_LAIMAS'] },
  { id: 'sun-ikando', v: 'Įkando šuo ar katė', z: [['ikand', 'kand', 'apkand', 'ikirt', 'apdrask'], ['suo', 'suni', 'suns', 'kat', 'gyvun', 'lap', 'ziurk', 'zmog']], t: ['Plauk žaizdą šiltu vandeniu su muilu. Paskui švarus tvarstis.', 'Rodyk gydytojui šiandien: gali reikėti vaistų ar skiepų. Ar gyvūnas skiepytas nuo pasiutligės – paklausk šeimininko.'], kr: 'kraujas', krv: 'Smarkiai kraujuoja?', s: ['NHS_IKANDIMAS'] },
  { id: 'apiplese', v: 'Apiplėšė ar pavogė', z: [['apiples', 'plesik', 'pavoge', 'vagia', 'vagis', 'vagy', 'issilauz', 'isilauz', 'uzpuol']], sos: true, t: ['Pirma – į saugią vietą, prie žmonių. Tada 112. Daikto nesivyk.', 'Dingo kortelė ar telefonas? Skambink bankui ir blokuok kortelę.'], kr: 'skambutis', krv: 'Jau dingo pinigai?', s: [] },
  { id: 'gimdo', v: 'Gimdo', z: [['gimd', 'pagimd', 'sarem', 'nubego vand']], sos: true, t: ['Skambink 112 ir įjunk garsiakalbį. Dispečeris pasakys kiekvieną žingsnį.', 'Kol laukiat: šilta, švaru, durys atrakintos. Nepalik gimdančios vienos.'], s: [] },
];
const be = (t) => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
export const trumpai = (q) => { const zz = be(q).split(/[^a-z0-9]+/).filter(Boolean); return TRUMPAI.find((x) => x.z.every((g) => g.some((p) => zz.some((w) => w.startsWith(p))))); };
