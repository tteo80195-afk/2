import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { fileURLToPath } from 'node:url';
const saknis = fileURLToPath(new URL('..', import.meta.url));
test('visi programėlės failai be sintaksės klaidų', async () => {
  const f = ['js', 'turinys'].flatMap((d) => readdirSync(saknis + d, { recursive: true }).filter((x) => x.endsWith('.js')).map((x) => `${d}/${x}`));
  assert.ok(f.length > 25);
  const r = await Promise.allSettled(f.map((x) => promisify(execFile)(process.execPath, ['--check', saknis + x])));
  assert.deepEqual(r.map((x, i) => x.status === 'rejected' && f[i]).filter(Boolean), []);
});
