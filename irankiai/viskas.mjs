// npm run viskas: perkuria sw.js ir dist/atrama.html, tada paleidžia VISUS rinkinius, po kelis vienu metu.
// Prieinamumui reikia axe-core: AXE=…/axe.min.js npm run viskas. Be jo tas rinkinys praleidžiamas ir taip ir parašoma.
import { spawn } from 'node:child_process';
import { cpus } from 'node:os';
const leisk = (v, c, a) => new Promise((r) => { const t0 = Date.now(), p = spawn(c, a), i = []; p.stdout.on('data', (x) => i.push(x)); p.stderr.on('data', (x) => i.push(x)); p.on('close', (k) => { console.log(`${k ? 'BLOGAI' : 'gerai '} ${v} ${Math.round((Date.now() - t0) / 1000)} s`); if (k) console.log(Buffer.concat(i).toString().split('\n').slice(-25).join('\n')); r(k ? v : null); }); });
const N = 'node', blogi = [];
for (const f of ['sw-sarasas', 'vienas']) blogi.push(await leisk(f, N, [`irankiai/${f}.mjs`]));
const eile = [['test', N, ['--test', ...(await import('node:fs')).readdirSync('testai').filter((f) => f.endsWith('.test.mjs')).map((f) => `testai/${f}`)]], ['tikrinti', N, ['irankiai/tikrinti.mjs']],
  ...['marsrutai', 'klaidos', 'krizes', 'telpa', 'zodziai', 'plotis', 'pradzia320', 'rankoms', 'dideles', 'atsparumas', 'narsykle', 'dienos', 'oro-pavojus', 'savaite', 'paaiskink', 'rastai', 'irankiai', 'pabaigos', 'vienas'].map((v) => [v, N, [`testai/${v}.mjs`]]),
  ...(process.env.AXE ? [['prieinamumas', N, ['testai/prieinamumas.mjs']]] : [])];
const krito = [], viena = async () => { for (let x; (x = eile.shift());) if (await leisk(...x)) krito.push(x); };
await Promise.all(Array.from({ length: Math.max(2, Math.min(4, cpus().length)) }, viena));
// Perkrautame kompiuteryje naršyklė kartais nespėja per 6 s. Kritusį rinkinį leidžiam dar kartą, vieną. Krito ir vienas – klaida tikra.
for (const x of krito) { console.log(`kartoju vieną: ${x[0]}`); blogi.push(await leisk(...x)); }
blogi.push(await leisk('greitis', N, ['testai/greitis.mjs'])); // vienas: greitį matuojam be spūsties
if (!process.env.AXE) console.log('praleista: prieinamumas (nenurodytas AXE)');
const b = blogi.filter(Boolean); console.log(b.length ? `KRENTA: ${b.join(', ')}` : `Viskas žalia.${krito.length ? ` Iš antro karto, vieni: ${krito.map((x) => x[0]).join(', ')}.` : ''}`); process.exit(b.length ? 1 : 0);
