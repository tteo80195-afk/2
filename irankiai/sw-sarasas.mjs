// Surenka visus programėlės failus į sw.js, kad viskas veiktų be ryšio. Paleisk po kiekvieno pakeitimo: npm run sw
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
const saknis = fileURLToPath(new URL('..', import.meta.url));
const eik = (d) => readdirSync(saknis + d, { withFileTypes: true }).flatMap((f) => (f.isDirectory() ? eik(`${d}${f.name}/`) : [`${d}${f.name}`]));
export const failai = () => ['index.html', 'manifest.webmanifest', ...['css/', 'js/', 'turinys/', 'sriftai/', 'ikonos/'].flatMap(eik)].filter((f) => /\.(html|webmanifest|css|js|woff2|png|svg)$/.test(f)).sort();
export function kurk() {
  const sar = failai(), mds = createHash('sha256');
  for (const f of sar) mds.update(f).update(readFileSync(saknis + f));
  return readFileSync(saknis + 'irankiai/sw-sablonas.js', 'utf8').replace('__VERSIJA__', mds.digest('hex').slice(0, 12)).replace('__FAILAI__', JSON.stringify(['./', ...sar], null, 1));
}
if (process.argv[1] === fileURLToPath(import.meta.url)) { writeFileSync(saknis + 'sw.js', kurk()); console.log(`sw.js: ${failai().length} failų`); }
