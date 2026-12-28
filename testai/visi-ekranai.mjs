// Kiekviena pamoka, situacijos mazgas ir krizės žingsnis tikroje naršyklėje: ar niekas neišlipa už ekrano ir ar nėra klaidų.
// node testai/visi-ekranai.mjs [nuotraukų_aplankas] [390x844|1440x900|320x568] [didelis] [tamsi]
import { mkdir } from 'node:fs/promises';
import { chromium, serveris } from './bendra.mjs';
import { visosPamokos, situacijos, ATVEJAI, kortelesKrizei } from '../turinys/index.js';
const [, , apl, dydis = '390x844', raides = 'vidutinis', tema = 'sviesi'] = process.argv;
const [width, height] = dydis.split('x').map(Number);
if (apl) await mkdir(apl, { recursive: true });
const { srv, url } = await serveris();
const nar = await chromium.launch(), bedos = new Set(); let ekranu = 0;
const darbai = [...visosPamokos.map((p) => ['pamoka', p]), ...situacijos.map((s) => ['situacija', s]), ...ATVEJAI.map((s) => ['atvejis', s]), ...kortelesKrizei.map((k) => ['dabar', k])].filter(([, x]) => !process.env.TIK || new RegExp(process.env.TIK).test(x.id));

async function darbininkas(n, is) {
  const p = await nar.newPage({ viewport: { width, height }, locale: 'lt-LT', reducedMotion: 'reduce' });
  p.on('pageerror', (e) => bedos.add(`klaida: ${e.message}`));
  p.setDefaultTimeout(6000);
  await p.addInitScript(([r, t]) => { localStorage['atrama.v1'] = JSON.stringify({ versija: 1, testas: { kada: 1, atsakymai: {}, aktualu: [] }, nustatymai: { tema: t, sriftas: r } }); }, [raides, tema]);
  await p.goto(url);
  const tikrink = async (v, foto = true) => {
    ekranu++;
    const b = await p.evaluate(() => {
      const r = []; if (document.documentElement.scrollWidth > innerWidth) r.push(`platesnis ${document.documentElement.scrollWidth - innerWidth}px`);
      for (const e of document.querySelectorAll('button,a,h1,h2,p,li')) if (!e.classList.contains('sr') && !e.classList.contains('is-kur') && e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).display !== 'inline') r.push(`išlipa: ${e.textContent.slice(0, 40)}`);
      for (const t of document.querySelectorAll('.pies text')) { const x = t.getBBox(); if (x.width && !t.getAttribute('transform') && !t.parentElement.closest('g[transform]') && (x.x < 1 || x.x + x.width > 319)) r.push(`piešinio tekstas: ${t.textContent}`); }
      return r;
    });
    b.forEach((x) => bedos.add(`${v}: ${x}`));
    if (apl && foto) await p.screenshot({ path: `${apl}/${v}.png` });
  };
  for (let i = n; i < darbai.length; i += is) {
    const [t, x] = darbai[i];
    await p.evaluate((h) => { location.hash = h; }, `#/${t}/${x.id}`); await p.waitForFunction(([h, v]) => location.hash === h && (document.querySelector('.krk h1')?.textContent ?? v).replace(/\s+/g, ' ') === v && document.querySelector('.grot,.krk'), [x.slapta ? '#/dabar' : `#/${t}/${x.id}`, x.v.replace(/\s+/g, ' ')]); await p.waitForTimeout(30);
    if (t === 'pamoka') for (let z = 0; z <= x.zingsniai.length; z++) {
      await p.evaluate(() => { const g = document.querySelector('.grot-t'); ([...g.querySelectorAll('.var button,.tn button')].at(-1) ?? [...g.querySelectorAll('button')].find((b) => /^(Tikrinu|Spėju)$/.test(b.textContent)))?.click(); });
      if (x.zingsniai[z]?.tipas === 'zaisk') { await tikrink(`${x.id}-${z}-pradzia`); await p.evaluate(() => { for (let i = 0; i < 80 && document.querySelector('.grot-a .pag').disabled; i++) { const m = [...document.querySelectorAll('.zaisl-m button:not([disabled])')]; m[i % 3 ? m.length - 1 : i / 3 % m.length]?.click(); } }); if (await p.evaluate(() => document.querySelector('.grot-a .pag').disabled)) bedos.add(`${x.id}: žaislo pabaigti nepavyko`); }
      await tikrink(`${x.id}-${z}`); if (z < x.zingsniai.length) await p.evaluate(() => document.querySelector('.grot-a .pag').click());
    } else if (t !== 'dabar') for (let z = 0; z < 9; z++) {
      await tikrink(`${x.id}-${z}`, z < 2); if (await p.locator('.salt').count()) break;
      await p.evaluate(() => document.querySelector('.var button').click());
    } else if (x.sakos) await tikrink(`dabar-${x.id}`); /* šakas pereina testai/oro-pavojus.mjs */ else for (let z = 0; z < x.z.length; z++) { await tikrink(`dabar-${x.id}-${z}`); if (z < x.z.length - 1) await p.evaluate(() => document.querySelector('.krk-a .du .pag, .krk-a > div .pag').click()); }
  }
  await p.close();
}
await Promise.all([0, 1, 2, 3].map((n) => darbininkas(n, 4)));
await nar.close(); srv.close();
console.log(`${dydis} ${raides} ${tema}: ${ekranu} ekranų, bėdų ${bedos.size}`); for (const b of bedos) console.log(' -', b);
process.exitCode = bedos.size ? 1 : 0;
