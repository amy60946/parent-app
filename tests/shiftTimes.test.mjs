import test from 'node:test';
import assert from 'node:assert/strict';
import { shiftTimes } from '../src/lib/shiftTimes.ts';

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
