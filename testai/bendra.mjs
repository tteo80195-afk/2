// Bendra naršyklės patikroms: mažas serveris ir Chromium.
import { createRequire } from 'node:module';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
export const { chromium } = createRequire(import.meta.url)('playwright');
const saknis = fileURLToPath(new URL('..', import.meta.url));
const TIPAI = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2', '.webmanifest': 'application/manifest+json' };
export async function serveris() {
  const srv = createServer(async (q, a) => { const f = new URL(q.url, 'http://x').pathname; try { const d = await readFile(join(saknis, f === '/' ? 'index.html' : f)); a.writeHead(200, { 'content-type': TIPAI[extname(f) || '.html'] ?? 'application/octet-stream' }).end(d); } catch { a.writeHead(404).end(); } });
  await new Promise((r) => srv.listen(0, r));
  return { srv, url: `http://localhost:${srv.address().port}/?be-sw` };
}
