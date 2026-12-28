// Kas šiandien: pradinio testo rezultatas, 7 dienų planas ir dienos sudėtis.
import { laikasKartoti, dienosPradzia, atmintis, dienuTarp } from './kartojimas.js';

/** Bazinė eilė, kai testas nieko nepasako: pirma tai, kas gelbsti, paskui visa kita. */
export const BAZINE = ['pagalba', 'krize', 'teises', 'pinigai', 'mastymas', 'kunas', 'igudziai'];

/**
 * @param {Record<string, 'gerai'|'klaida'|'nezinau'>} atsakymai  pagal sritį
 * @param {string[]} aktualu  sritys, kurias žmogus pasirinko pats
 * @returns {string[]} visos 7 sritys pagal svarbą
 */
export function sriciuEile(atsakymai = {}, aktualu = []) {
  const balas = (s) => (aktualu.includes(s) ? 3 : 0) + ({ klaida: 2, nezinau: 1.5, gerai: 0 }[atsakymai[s]] ?? 0);
  return [...BAZINE].sort((a, b) => balas(b) - balas(a) || BAZINE.indexOf(a) - BAZINE.indexOf(b));
}

/** 7 dienos: po vieną pamoką iš kiekvienos srities. `kurios` – pamoka apie tai, ko žmogus nežinojo teste: paklausei apie algą, tai nuo algos ir pradedi. */
export function septynios(eile, pamokos, baigtos = {}, kurios = {}) {
  return eile.map((s) => (pamokos.find((p) => p.id === kurios[s] && !baigtos[p.id]) ?? pamokos.find((p) => p.sritis === s && !baigtos[p.id]) ?? pamokos.find((p) => p.sritis === s))?.id).filter(Boolean);
}

export const tosPaciosDienos = (a, b) => dienosPradzia(a) === dienosPradzia(b);

/** Kita pasirinkto vientiso kelio pamoka – iš eilės, nes kiekviena remiasi ankstesne. */
export const kelioPamoka = (busena, keliai) => keliai.find((k) => k.id === busena.kelias)?.pamokos.find((p) => !busena.baigtos[p.id])?.id ?? null;

/** Kita nebaigta pamoka: pasirinktas kelias, planas, paskui sritis, kurioje baigta mažiausiai. Visas baigus – likę keliai. */
export function kitaPamoka(busena, pamokos, keliai = []) {
  const kelyje = kelioPamoka(busena, keliai);
  if (kelyje) return kelyje;
  const baigta = (id) => Boolean(busena.baigtos[id]);
  const isPlano = busena.planas.find((id) => !baigta(id) && pamokos.some((p) => p.id === id));
  if (isPlano) return isPlano;
  const eile = busena.eile?.length ? busena.eile : BAZINE;
  const kiek = (s) => pamokos.filter((p) => p.sritis === s && baigta(p.id)).length;
  const laisvos = eile.filter((s) => pamokos.some((p) => p.sritis === s && !baigta(p.id)));
  if (!laisvos.length) return keliai.flatMap((k) => k.pamokos).find((p) => !baigta(p.id))?.id ?? null;
  const s = laisvos.reduce((m, x) => (kiek(x) < kiek(m) ? x : m));
  return pamokos.find((p) => p.sritis === s && !baigta(p.id)).id;
}

/**
 * Situacija šiai dienai. Pirma dar nežaista, kurios pamoka jau baigta (naujausia pamoka – pirma),
 * tada nežaista iš matytos srities, paskui seniausiai žaista: tą pačią galima nueiti kitu keliu.
 * Ta pati sritis – daugiausia dvi dienas iš eilės, jei tik yra iš ko rinktis.
 */
export function kitaSituacija(busena, situacijos, pamokos, dabar = Date.now()) {
  const matytos = new Set(pamokos.filter((p) => busena.baigtos[p.id]).map((p) => p.sritis));
  const tinka = situacijos.filter((s) => matytos.has(s.sritis));
  if (!tinka.length) return null;
  const kada = (s) => busena.situacijos[s.id]?.kada ?? 0, baigta = (s) => busena.baigtos[s.pamoka]?.kada ?? 0;
  const zaistos = situacijos.filter((s) => kada(s) && !tosPaciosDienos(kada(s), dabar)).sort((a, b) => kada(b) - kada(a));
  const dienos = []; // paskutinių dviejų žaistų dienų sritys
  for (const s of zaistos) { const d = dienosPradzia(kada(s)); if (dienos.at(-1)?.d !== d) dienos.push({ d, s: s.sritis }); if (dienos.length === 2) break; }
  const pabodo = dienos.length === 2 && dienos[0].s === dienos[1].s ? dienos[0].s : null;
  const paeiliui = (sar) => sar.find((s) => s.sritis !== pabodo);
  const naujos = tinka.filter((s) => !kada(s));
  const mokytos = naujos.filter(baigta).sort((a, b) => baigta(b) - baigta(a));
  const srNaujausia = (s) => Math.max(...pamokos.filter((p) => p.sritis === s.sritis).map((p) => busena.baigtos[p.id]?.kada ?? 0));
  const srities = naujos.filter((s) => !baigta(s)).sort((a, b) => srNaujausia(b) - srNaujausia(a));
  const senos = tinka.filter((s) => kada(s)).sort((a, b) => kada(a) - kada(b));
  return (paeiliui(mokytos) ?? paeiliui(srities) ?? paeiliui(senos) ?? mokytos[0] ?? srities[0] ?? senos[0]).id;
}

export const KARTOJIMO_RIBA = 10, GRIZUS_RIBA = 5, PERTRAUKA = 3, KRUVA = 20, KRUVOS_RIBA = 16;

/** Kiek dienų nieko nedaryta (0 – šiandien jau kažkas daryta arba dar niekada). */
export function pertrauka(busena, dabar) {
  const k = Math.max(0, busena.kartota ?? 0, ...Object.values(busena.baigtos).map((x) => x.kada), ...Object.values(busena.situacijos).map((x) => x.kada));
  return k ? Math.max(0, dienuTarp(k, dabar)) : 0;
}
/** Ar šiandien ta diena, kai žmogus grįžo po ilgesnės pertraukos. */
export const griztama = (busena, dabar) => pertrauka(busena, dabar) >= PERTRAUKA || Boolean(busena.grizo && tosPaciosDienos(busena.grizo, dabar));

/**
 * Susikaupė per daug? Kas antrą dieną nauja pamoka palaukia, o klausimų daugiau. Kitaip krūva augtų be galo:
 * kasdien nauja pamoka atneša tris ar keturis klausimus, o klystant senieji grįžta greičiau, nei spėji atsakyti.
 */
function kaupiasi(busena, dabar, laukia) {
  const pam = Math.max(0, ...Object.values(busena.baigtos).map((x) => x.kada));
  return laukia >= KRUVA && pam > 0 && dienuTarp(pam, dabar) === 1;
}

/** Šios dienos kartojimo eilė. Grįžus po pertraukos – tik penki, ir pradedam nuo lengviausių. */
export function kartojimoEile(busena, dabar, tinka = () => true, forma = false) {
  const due = laikasKartoti(busena.korteles, dabar).filter(tinka), grizta = griztama(busena, dabar);
  const siandien = Object.values(busena.korteles).filter((k) => k.kartai > 0 && tosPaciosDienos(k.paskut, dabar)).length;
  const daug = !grizta && !forma && kaupiasi(busena, dabar, due.length + siandien);
  const riba = grizta ? GRIZUS_RIBA : daug ? KRUVOS_RIBA : KARTOJIMO_RIBA; let eile = grizta ? [...due].reverse() : due;
  // Visos pamokos baigtos, o laukiančių nėra: trys, kurios arčiausiai pamiršimo, kad diena neliktų tuščia.
  if (forma && !due.length && !siandien) {
    const arti = Object.keys(busena.korteles).filter(tinka).sort((a, b) => atmintis([busena.korteles[a]], dabar) - atmintis([busena.korteles[b]], dabar)).slice(0, 3);
    return { eile: arti, riba, kiek: arti.length, viso: arti.length };
  }
  const kiek = Math.min(due.length, Math.max(0, riba - siandien));
  // Pamokos gale pažadėjom: „Rytoj paklausiu“. Todėl iki pusės vietų – dar neklaustiems, naujausi pirmi. Kitaip nuolat pamirštami
  // klausimai užimtų visą dešimtuką, ir tas pats kasdien stovėtų plakate, lyg programėlė būtų užstrigusi.
  if (!grizta && kiek > 1) {
    const kort = busena.korteles, nauji = eile.filter((id) => !kort[id].kartai).sort((a, b) => kort[b].paskut - kort[a].paskut).slice(0, Math.ceil(riba / 2));
    eile = [...nauji, ...eile.filter((id) => !nauji.includes(id))];
  }
  return { eile, riba, atidek: daug, kiek, viso: due.length };
}

export const PAMOKA_KAS = 7;
/** Visos pamokos baigtos: kas savaitę viena sena – ta, iš kurios dabar atsimeni mažiausiai. */
export function senaPamoka(busena, pamokos, dabar) {
  const kada = pamokos.map((p) => busena.baigtos[p.id]?.kada ?? 0);
  if (!pamokos.length || dienuTarp(Math.max(...kada), dabar) < PAMOKA_KAS) return null;
  const seniai = pamokos.filter((p) => dienuTarp(busena.baigtos[p.id]?.kada ?? 0, dabar) >= 28); // kad ta pati negrįžtų kas savaitę
  const R = (p) => atmintis(p.klausimai.map((_, i) => busena.korteles[`${p.id}.${i}`]).filter(Boolean), dabar) ?? 0;
  return (seniai.length ? seniai : pamokos).reduce((m, p) => (R(p) < R(m) ? p : m)).id;
}

/** Dienos sudėtis: kartojimas → pamoka → situacija. Apie 10–15 min. Baigus visas pamokas – „Palaikom formą“. */
export function dienosPlanas(busena, { pamokos: pagrindines, situacijos, keliai = [] }, dabar) {
  const pamokos = [...pagrindines, ...keliai.flatMap((k) => k.pamokos)];
  const siandien = (k) => k && tosPaciosDienos(k, dabar);
  // Kopijoje iš kitos versijos gali būti pamokų ar kortelių, kurių čia nebėra – jų nerodom.
  const yra = (sar) => { const ids = new Set(sar.map((x) => x.id)); return ([id]) => ids.has(id); };
  const kort = new Set(pamokos.flatMap((p) => (p.klausimai ?? []).map((_, i) => `${p.id}.${i}`)));
  const pamokaSiandien = Object.entries(busena.baigtos).filter(yra(pamokos))
    .filter(([, b]) => siandien(b.kada)).sort((a, b) => b[1].kada - a[1].kada)[0]?.[0];
  const situacijaSiandien = Object.entries(busena.situacijos).filter(yra(situacijos))
    .filter(([, b]) => siandien(b.kada)).sort((a, b) => b[1].kada - a[1].kada)[0]?.[0];
  const kita = kitaPamoka(busena, pagrindines, keliai), forma = !kita && pamokos.length > 0;
  const k = kartojimoEile(busena, dabar, (id) => kort.has(id), forma), atidek = Boolean(k.atidek && !pamokaSiandien), nauja = atidek ? null : kita;
  return {
    forma, grizta: griztama(busena, dabar),
    kartojimas: { pirma: k.eile[0] ?? null, kiek: k.kiek, viso: k.viso, atlikta: Boolean(siandien(busena.kartota)) && !k.kiek },
    pamoka: { id: pamokaSiandien ?? nauja ?? (atidek ? null : senaPamoka(busena, pamokos, dabar)), atlikta: Boolean(pamokaSiandien), sena: forma, atidek },
    // Kol pamoka laukia, rodom istoriją, kuri ateis po jos.
    situacija: { id: situacijaSiandien ?? kitaSituacija(pamokaSiandien || !nauja ? busena : { ...busena, baigtos: { ...busena.baigtos, [nauja]: { kada: dabar } } }, situacijos, pamokos, dabar), atlikta: Boolean(situacijaSiandien), poPamokos: !pamokaSiandien && Boolean(nauja) },
  };
}

/** Vienas sakinys iš anksčiau baigtos pamokos – kasdien vis kitas. Null, kol nėra iš ko rinktis. */
export function dienosPriminimas(busena, pamokos, dabar) {
  // Pamokos, kurių klausimai šiandien dar laukia, tyli: kitaip pats ekranas pasakytų atsakymą.
  const laukia = new Set(laikasKartoti(busena.korteles ?? {}, dabar).map((id) => id.split('.')[0]));
  const sar = pamokos.filter((p) => busena.baigtos[p.id] && !laukia.has(p.id) && !tosPaciosDienos(busena.baigtos[p.id].kada, dabar))
    .flatMap((p) => (p.issinesk ?? []).map((t) => ({ t, p })));
  if (!sar.length) return null;
  const d = Math.round(dienosPradzia(dabar) / 86400000);
  return sar[(d * 7919) % sar.length]; // pirminis žingsnis: iš eilės einančios dienos šokinėja per sritis
}

/** Pažanga pagal sritį: kiek pamokų ir kiek iš to dabar prisimeni. */
export function sritiesPazanga(busena, sritis, pamokos, dabar) {
  const visos = pamokos.filter((p) => p.sritis === sritis);
  const ids = visos.flatMap((p) => p.klausimai.map((_, i) => `${p.id}.${i}`));
  // Dar neklaustos kortelės nieko nepasako apie atmintį, o šiandien pamiršta – pamiršta.
  const turimos = ids.map((id) => busena.korteles[id]).filter((k) => k?.kartai > 0);
  return {
    baigta: visos.filter((p) => busena.baigtos[p.id]).length, viso: visos.length,
    korteliu: turimos.length, atmintis: atmintis(turimos, dabar),
  };
}
