import test from 'node:test';
import assert from 'node:assert/strict';
import { followDay, msToNextDay } from '../src/lib/dayClock.ts';

test('gece yarısına kalan süre: yeni günün ilk saniyesine düşer', () => {
  for (const at of ['2026-12-25T23:59:59', '2026-12-25T00:00:00', '2026-12-31T12:30:00', '2028-02-28T18:00:00']) {
    const now = new Date(at);
    const next = new Date(now.getTime() + msToNextDay(now));
    assert.notEqual(next.getDate(), now.getDate(), at);
    assert.equal(next.getHours(), 0); assert.equal(next.getMinutes(), 0);
  }
});

test('gün dönümünde bugünü izleyen yeni güne geçer, başka güne bakan yerinde kalır', () => {
  assert.equal(followDay('2026-12-25', '2026-12-25', '2026-12-26'), '2026-12-26');
  assert.equal(followDay('2026-12-20', '2026-12-25', '2026-12-26'), '2026-12-20');
  assert.equal(followDay('2026-12-28', '2026-12-25', '2026-12-26'), '2026-12-28');
});
