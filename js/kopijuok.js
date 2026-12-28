// Į iškarpinę: šiuolaikiškai, o jei naršyklė neleidžia – senuoju būdu. Grąžina, ar pavyko.
export async function kopijuok(tekstas) {
  try { await navigator.clipboard.writeText(tekstas); return true; } catch {
    const a = document.createElement('textarea');
    a.readOnly = true; a.style.cssText = 'position:fixed;top:0;opacity:0'; a.value = tekstas;
    document.body.append(a); a.select();
    const gerai = document.execCommand('copy'); a.remove();
    return gerai;
  }
}
