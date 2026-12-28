// Savaitės įrodymo skaičiavimas: kada siūlyti ir ką sąžiningai pasakyti palyginus su pirma diena.
import { dienuTarp } from './kartojimas.js';

export const PO_DIENU = 7, BENT_PAMOKU = 3;

/** Ar jau galima siūlyti: praėjo savaitė nuo pradinio testo ir bent kelios pamokos baigtos. */
export function irodymoLaikas(b, dabar) {
  if (!b.testas?.atsakymai || b.irodymas) return false;
  return dienuTarp(b.testas.kada, dabar) >= PO_DIENU && Object.keys(b.baigtos).length >= BENT_PAMOKU;
}

/** Sritis po srities: kaip buvo, kaip yra. `pokytis`: 1 – išmokta, 0 – tas pats, -1 – buvo gerai, dabar ne. */
export function palygink(pries, dabar, sritys) {
  const eil = sritys.map((s) => { const a = pries?.[s] ?? 'nezinau', c = dabar?.[s] ?? 'nezinau'; return { s, pries: a, dabar: c, pokytis: (c === 'gerai') - (a === 'gerai') }; });
  const kiek = (l) => eil.filter((e) => e[l] === 'gerai').length;
  return { eil, pries: kiek('pries'), dabar: kiek('dabar'), viso: eil.length };
}

/** Viena sąžininga išvada. Vieno klausimo skirtumo laimėjimu nevadinam. */
export function isvada({ pries, dabar, viso }) {
  const d = dabar - pries;
  if (dabar === viso && pries === viso) return 'Ir tada, ir dabar viską. Pradžiai per lengva, tad rinkis pamokas, kurių pavadinimas tau nieko nesako.';
  if (d >= 2) return 'Bent dviem daugiau nei pirmą dieną. Čia jau panašu ne į sėkmę, o į tave.';
  if (d === 1) return 'Vienu daugiau. Gražu, bet vienas klausimas gali būti ir sėkmė. Tikrą skirtumą parodys mėnuo.';
  if (d === 0) return 'Tiek pat. Septynios dienos – nedaug, o klausimai buvo nauji. Pažiūrėk, kurios sritys nepajudėjo.';
  return 'Mažiau nei pirmą dieną. Taip būna: šįkart situacijos kitokios, o tada kažkas galėjo ir pasisekti. Žemiau – ką verta pakartoti.';
}

/** Kopijos priminimas: vieną kartą, kai 14 dienų nebuvo kopijos. „Nereikia“ jį nutildo iki kitos kopijos. */
export function kopijosLaikas(b, dabar) {
  if (b.kopija?.nebe || Object.keys(b.baigtos).length < 3) return false;
  const nuo = b.kopija?.kada || b.pradzia || Math.min(...Object.values(b.baigtos).map((x) => x.kada));
  return dienuTarp(nuo, dabar) >= 14;
}
