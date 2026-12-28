// Garsas be failų. Įsijungia tik žmogui paspaudus: kitaip „Safari“ jo ir neleistų.
function atidaryk() {
  const AC = globalThis.AudioContext ?? globalThis.webkitAudioContext;
  try { const ac = AC && new AC(); ac?.resume?.().catch?.(() => {}); return ac ?? null; } catch { return null; }
}
const tonas = (ac, kada, { hz, ilgis, garsumas, svelniai }) => {
  const o = ac.createOscillator(), g = ac.createGain();
  o.frequency.value = hz;
  if (svelniai) { g.gain.setValueAtTime(0.0001, kada); g.gain.linearRampToValueAtTime(garsumas, kada + 0.05); } else g.gain.setValueAtTime(garsumas, kada);
  g.gain.exponentialRampToValueAtTime(0.0001, kada + ilgis);
  o.connect(g).connect(ac.destination); o.start(kada); o.stop(kada + ilgis + 0.02);
};
/** Kartoja tonų seką kas `tarp` sekundžių, kol sustabdai. Grąžina stabdymo funkciją. */
function kartok(tarp, tonai) {
  const ac = atidaryk();
  if (!ac) return () => {};
  let kitas = ac.currentTime + 0.06;
  const pil = () => { while (kitas < ac.currentTime + 0.25) { for (const [po, t] of tonai) tonas(ac, kitas + po, t); kitas += tarp; } };
  pil(); const t = setInterval(pil, 80);
  return () => { clearInterval(t); ac.close().catch(() => {}); };
}
/**
 * Gaivinimo taktas: 110 kartų per minutę, su garsu ir (kur telefonas moka) vibracija. „iPhone“ naršyklėje vibracijos nėra.
 * kasTakta(n) kviečiama ties kiekvienu dūžiu. Jei duota serija (30), po jos – tylos tarpas įpūtimams, ir vėl nuo 1; per tarpą kviečiama kasTakta(0).
 */
export function taktas(kasTakta = () => {}, serija = 0, tarpas = 5) {
  const ac = atidaryk(), dabar = () => performance.now() / 1000, laikmaciai = new Set();
  const veliau = (kada, f) => { const t = setTimeout(() => { laikmaciai.delete(t); f(); }, Math.max(0, (kada - dabar()) * 1000)); laikmaciai.add(t); };
  let kitas = dabar() + 0.08, n = 0;
  const pil = () => {
    if (kitas < dabar() - 1) kitas = dabar() + 0.05; // ekranas buvo užmigęs – nesivejam praleistų dūžių
    while (kitas < dabar() + 0.25) {
      const k = ++n, kada = kitas;
      if (ac) tonas(ac, Math.max(ac.currentTime, ac.currentTime + kada - dabar()), { hz: serija && k === serija ? 1175 : 880, ilgis: 0.07, garsumas: 0.5 });
      veliau(kada, () => { try { navigator.vibrate?.(45); } catch { /* nebūtina */ } kasTakta(k); });
      kitas += 60 / 110;
      if (serija && k === serija) { veliau(kitas, () => kasTakta(0)); kitas += tarpas; n = 0; }
    }
  };
  pil(); const t = setInterval(pil, 80);
  return () => { clearInterval(t); laikmaciai.forEach(clearTimeout); try { navigator.vibrate?.(0); } catch { /* nebūtina */ } ac?.close().catch(() => {}); };
}
/** Pratybų signalas: du tylūs varpeliai kas tris sekundes. Jokio kaukimo, kad nesupainiotų nei vaikų, nei kaimynų. */
export const varpeliai = () => kartok(3, [[0, { hz: 660, ilgis: 0.7, garsumas: 0.12, svelniai: true }], [0.35, { hz: 523, ilgis: 0.9, garsumas: 0.12, svelniai: true }]]);
