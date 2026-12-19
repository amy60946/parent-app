import test from 'node:test';
import assert from 'node:assert/strict';
import { fromRow, hhmm, quietProblem, inQuiet, quietSummary, CHILD_PUSH_DEFAULT } from '../src/lib/childPush.ts';

test('satır yoksa kapalı ve varsayılan saatler', () => {
  assert.deepEqual(fromRow(null), CHILD_PUSH_DEFAULT);
  assert.equal(CHILD_PUSH_DEFAULT.enabled, false);
});

test('tablo satırı okunur, saniye atılır', () => {
  assert.deepEqual(fromRow({ enabled: true, quiet_from: '21:00:00', quiet_to: '07:30:00', school_quiet: false }),
    { enabled: true, quietFrom: '21:00', quietTo: '07:30', schoolQuiet: false });
  assert.equal(hhmm(null), undefined);
});

test('aynı başlangıç ve bitiş reddedilir (sunucu kuralı)', () => {
  assert.ok(quietProblem('20:30', '20:30'));
  assert.equal(quietProblem('20:30', '08:00'), null);
});

test('sessiz saat kuralı sunucudaki child_push_quiet ile aynı', () => {
  const s = { quietFrom: '20:30', quietTo: '08:00', schoolQuiet: true };
  assert.equal(inQuiet('20:30', s, false), true);   // başlangıç dahil
  assert.equal(inQuiet('23:59', s, false), true);
  assert.equal(inQuiet('07:59', s, false), true);
  assert.equal(inQuiet('08:00', s, false), false);  // bitiş hariç
  assert.equal(inQuiet('10:00', s, true), true);    // hafta içi okul saati
  assert.equal(inQuiet('10:00', s, false), false);  // hafta sonu
  assert.equal(inQuiet('15:30', s, true), false);
  assert.equal(inQuiet('19:00', s, true), false);
  // gece yarısını aşmayan aralık
  assert.equal(inQuiet('13:00', { quietFrom: '12:00', quietTo: '14:00', schoolQuiet: false }, true), true);
  assert.equal(inQuiet('14:00', { quietFrom: '12:00', quietTo: '14:00', schoolQuiet: false }, true), false);
});

test('özet', () => {
  assert.equal(quietSummary(CHILD_PUSH_DEFAULT), '20:30–08:00 · hafta içi 08:00–15:30');
  assert.equal(quietSummary({ ...CHILD_PUSH_DEFAULT, schoolQuiet: false }), '20:30–08:00');
});
