import { test } from 'node:test';
import assert from 'node:assert/strict';
import { kalendoriausIrasas } from '../js/diegimas.js';
test('kalendoriaus įrašas: vietinis laikas, kasdien, o praėjęs laikas keliamas į rytojų', () => {
  const t = kalendoriausIrasas('20:30', new Date(2026, 11, 31, 21, 0));
  assert.match(t, /DTSTART:20270101T203000\r\n/); assert.match(t, /RRULE:FREQ=DAILY/); assert.ok(t.endsWith('END:VCALENDAR\r\n'));
  assert.match(kalendoriausIrasas('07:05', new Date(2026, 5, 1, 6, 0)), /DTSTART:20260601T070500/);
  assert.ok(t.split('\r\n').every((e) => Buffer.byteLength(e) <= 75));
  for (const x of ['', '25:00', '7', 'x:yz']) assert.throws(() => kalendoriausIrasas(x), RangeError);
});
