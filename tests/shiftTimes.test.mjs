import test from 'node:test';
import assert from 'node:assert/strict';
import { routineTimed, shiftPatches, shiftTimes } from '../src/lib/shiftTimes.ts';

test('bütün saatler birlikte kayar, aralar bozulmaz, geri alınca aynı saatlere döner', () => {
  const t = ['07:00', '07:05', '07:45'];
  assert.deepEqual(shiftTimes(t, 30), ['07:30', '07:35', '08:15']);
  assert.deepEqual(shiftTimes(shiftTimes(t, 30), -30), t);
});
test('biri günün dışına taşacaksa hiçbiri kaymaz', () => {
  assert.equal(shiftTimes(['00:15', '09:00'], -30), null);
  assert.equal(shiftTimes(['21:00', '23:45'], 30), null);
  assert.deepEqual(shiftTimes(['23:29'], 30), ['23:59']);
  assert.deepEqual(shiftTimes(['00:30'], -30), ['00:00']);
  assert.equal(shiftTimes([], 30), null);
});

const step = (id, reminder, extra = {}) => ({ id, reminder, dayPart: 'morning', routine: { id: 'r' }, ...extra });
test('ekli rutin: yalnız aynı rutinin saati olan, süresi bitmemiş öteki adımları', () => {
  const list = [step('a', '07:00'), step('b', '07:15'), step('c', undefined), step('d', '07:30', { endDate: '2026-12-01' }),
    step('e', '07:30', { endDate: '2026-12-26' }), step('f', '08:00', { routine: { id: 'baska' } }), step('g', '08:00', { routine: undefined })];
  assert.deepEqual(routineTimed(list, 'a', '2026-12-26').map((t) => t.id), ['b', 'e']);
  assert.deepEqual(routineTimed(list, 'g', '2026-12-26'), []);
});
test('kayıtta yalnız saat ve gün bölümü değişir; başka alan yazılmaz', () => {
  assert.deepEqual(shiftPatches([step('a', '10:45'), step('b', '10:45', { dayPart: undefined }), step('c', '10:45', { dayPart: 'evening' })], 30), [
    { id: 'a', patch: { reminder: '11:15', dayPart: 'noon' } },
    { id: 'b', patch: { reminder: '11:15', dayPart: undefined } },
    { id: 'c', patch: { reminder: '11:15', dayPart: 'evening' } },
  ]);
  assert.equal(shiftPatches([step('a', '20:00'), step('b', '23:45')], 30), null);
  assert.deepEqual(shiftPatches([step('a', '20:00')], 0), []);
});
