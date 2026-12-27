import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';

// Saat dilimi süreç başında okunur: her dilim ayrı süreçte denenir
const dene = (tz) => JSON.parse(execFileSync(process.execPath, ['--experimental-strip-types', '--no-warnings', '--input-type=module', '-e',
  `import { toIstanbul, fromIstanbul } from '${new URL('../src/lib/istanbul.ts', import.meta.url).href}';
   const a = { date: '2027-01-15', time: '15:00' }, g = toIstanbul(a);
   console.log(JSON.stringify([g, fromIstanbul(g), toIstanbul({ date: '2027-01-15', time: '23:30' }), toIstanbul({ date: '2027-07-15', time: '15:00' }), toIstanbul({ date: '2027-01-15' })]));`],
  { env: { ...process.env, TZ: tz }, encoding: 'utf8' }));
const d = (date, time) => (time ? { date, time } : { date });

test('Türkiye: seçilen saat aynen gider', () => {
  assert.deepEqual(dene('Europe/Istanbul'), [d('2027-01-15', '15:00'), d('2027-01-15', '15:00'), d('2027-01-15', '23:30'), d('2027-07-15', '15:00'), d('2027-01-15')]);
});
test('Londra: 15.00 İstanbul 18.00 olarak gider, geri gelince yine 15.00; gece yarısı ve yaz saati', () => {
  assert.deepEqual(dene('Europe/London'), [d('2027-01-15', '18:00'), d('2027-01-15', '15:00'), d('2027-01-16', '02:30'), d('2027-07-15', '17:00'), d('2027-01-15')]);
});
test('Tokyo', () => {
  assert.deepEqual(dene('Asia/Tokyo').slice(0, 2), [d('2027-01-15', '09:00'), d('2027-01-15', '15:00')]);
});
