import test from 'node:test';
import assert from 'node:assert/strict';
import { fromRow, hhmm, quietProblem, inQuiet, quietSummary, isPaused, quietConflicts, CHILD_PUSH_DEFAULT } from '../src/lib/childPush.ts';

test('satır yoksa kapalı ve varsayılan saatler (sunucuyla aynı; yeni çocuğun satırını sunucu açık yazar)', () => {
  assert.deepEqual(fromRow(null), CHILD_PUSH_DEFAULT);
  assert.equal(CHILD_PUSH_DEFAULT.enabled, false);
});

test('tablo satırı okunur, saniye atılır', () => {
  assert.deepEqual(fromRow({ enabled: true, quiet_from: '21:00:00', quiet_to: '07:30:00', school_quiet: false, reminder_cap: 3, reminders_paused_until: '2026-12-31' }),
    { enabled: true, quietFrom: '21:00', quietTo: '07:30', schoolQuiet: false, reminderCap: 3, pausedUntil: '2026-12-31', remindersReady: true });
  // sunucuda hatırlatma sütunları yoksa (öneri uygulanmadan) varsayılan sınır, ayar gizli
  const old = fromRow({ enabled: true, quiet_from: '21:00:00', quiet_to: '07:30:00', school_quiet: true }, false);
  assert.equal(old.reminderCap, 2); assert.equal(old.pausedUntil, null); assert.equal(old.remindersReady, false);
  assert.equal(fromRow({ reminder_cap: 9 }).reminderCap, 2);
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
  assert.equal(quietSummary(CHILD_PUSH_DEFAULT), '20:30–07:00 · hafta içi 08:00–15:30');
  assert.equal(quietSummary({ ...CHILD_PUSH_DEFAULT, schoolQuiet: false }), '20:30–07:00');
  assert.equal(inQuiet('07:00', CHILD_PUSH_DEFAULT, true), false); // hazır sabah rutini 07:00'de başlar
  assert.equal(inQuiet('06:59', CHILD_PUSH_DEFAULT, true), true);
});

test('duraklatma tarihi dahil', () => {
  assert.equal(isPaused(null, '2026-12-19'), false);
  assert.equal(isPaused('2026-12-19', '2026-12-19'), true);
  assert.equal(isPaused('2026-12-18', '2026-12-19'), false);
});

test('saat sessiz aralığa düşen çocuklar (yalnız bildirimi açık)', () => {
  const on = { ...CHILD_PUSH_DEFAULT, enabled: true };
  const kids = [{ name: 'Nazlı', push: on }, { name: 'Arven', push: { ...on, enabled: false } }, { name: 'Ece' }];
  assert.deepEqual(quietConflicts('21:00', kids, false), ['Nazlı']);
  assert.deepEqual(quietConflicts('19:00', kids, true), []);
  assert.deepEqual(quietConflicts('10:00', kids, true), ['Nazlı']);   // okul saati
  assert.deepEqual(quietConflicts('10:00', kids, false), []);         // yalnız hafta sonu
});
