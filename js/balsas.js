// Žingsnio skaitymas balsu. Tik lietuvišku balsu: svetimas balsas lietuvišką tekstą sudarko, o krizėje tai pavojingiau už tylą.
const S = () => globalThis.speechSynthesis;
export const lietuviskas = () => { try { return S()?.getVoices().find((v) => /^lt\b/i.test(v.lang)) ?? null; } catch { return null; } };
/** Balsų sąrašas dažnai atkeliauja vėliau nei ekranas. Grąžina funkciją klausymui nutraukti. */
export function kaiBalsai(f) { const s = S(); if (!s?.addEventListener) return () => {}; s.addEventListener('voiceschanged', f); return () => s.removeEventListener('voiceschanged', f); }
export function tylek() { try { S()?.cancel(); } catch { /* nėra ko tildyti */ } }
export function sakyk(tekstas) {
  const v = lietuviskas(); tylek();
  if (!v) return false;
  const u = new SpeechSynthesisUtterance(tekstas.replaceAll('**', '').replace(/\s*–\s*/g, ', '));
  u.voice = v; u.lang = v.lang; u.rate = 0.95; S().speak(u);
  return true;
}
