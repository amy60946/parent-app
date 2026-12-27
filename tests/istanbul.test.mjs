import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { istanbulDay } from '../src/lib/istanbul.ts';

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
test('Türkiye günü: UTC akşamı İstanbul\'da ertesi gündür; 60. gün ay sonunu geçer', () => {
  const t = Date.UTC(2027, 0, 10, 22, 0);
  assert.deepEqual([istanbulDay(0, t), istanbulDay(0, t - 2 * 3600e3), istanbulDay(60, t)], ['2027-01-11', '2027-01-10', '2027-03-12']);
});
