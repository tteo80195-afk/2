// Visa programėlė viename faile: dist/atrama.html. Atsidaro iš failų (file://), tinklo nereikia.
// npm run vienas. Surinkimui trumpam pasiima esbuild per npx; pačiai programėlei jo nereikia.
import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { failai } from './sw-sarasas.mjs';
const saknis = fileURLToPath(new URL('..', import.meta.url)), sk = (f) => readFileSync(saknis + f);
export const versija = () => { const m = createHash('sha256'); for (const f of failai()) m.update(f).update(sk(f)); return m.digest('hex').slice(0, 12); };

export function surink() {
  const js = execFileSync('npx', ['--yes', 'esbuild@0.28.2', 'js/app.js', '--bundle', '--minify', '--format=iife', '--charset=utf8', '--target=es2022', '--log-level=error'], { cwd: saknis, maxBuffer: 3e7 }).toString().replaceAll('</script', '<\\/script');
  const css = sk('css/app.css').toString().replace(/url\(\.\.\/(sriftai\/[^)]+)\)/g, (_, f) => `url(data:font/woff2;base64,${sk(f).toString('base64')})`);
  const ikona = `data:image/svg+xml;base64,${sk('ikonos/ikona.svg').toString('base64')}`;
  return `<!doctype html>
<html lang="lt">
<!-- Atrama, vieno failo versija ${versija()}. Šaltinis – ta pati repozicija, npm run vienas. -->
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data: blob:; font-src data:; media-src data: blob:">
<title>Atrama</title>
<meta name="theme-color" content="#eceef5">
<link rel="icon" href="${ikona}">
<style>${css}</style>
</head>
<body>
<div id="app"><main class="lapas tarpas" style="padding-top:40px"><h1>Atrama</h1><p><b>Matai tik šitą?</b> Čia failo peržiūra, ji programėlės nepaleidžia. Atidaryk failą naršyklėje: telefone „Bendrinti“ arba „Atidaryti su“ ir pasirink „Chrome“ ar kitą naršyklę.</p><p>Bėda dabar? <a class="k112" href="tel:112">Skambinti 112</a></p></main></div>
<div id="balsas" class="sr" role="status" aria-live="polite"></div>
<script>globalThis.VIENAS=1</script>
<script>${js}</script>
</body>
</html>
`;
}
if (process.argv[1] === fileURLToPath(import.meta.url)) { mkdirSync(`${saknis}dist`, { recursive: true }); const f = surink(); writeFileSync(`${saknis}dist/atrama.html`, f); console.log(`dist/atrama.html: ${(Buffer.byteLength(f) / 1e6).toFixed(2)} MB`); }
