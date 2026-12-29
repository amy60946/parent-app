import test from 'node:test';
import assert from 'node:assert/strict';
import { stoneWeek } from '../src/lib/stoneWeek.ts';

const week = new Date(2026, 11, 21);
const at = (d, h, m = 0) => new Date(2026, 11, d, h, m).toISOString();

test('geri alınan adım hediye sayılmaz, kazançtan düşer', () => {
  assert.deepEqual(stoneWeek([{ amount: 2, reason: 'task', createdAt: at(22, 10) }, { amount: -2, reason: 'task_undo', createdAt: at(22, 11) }], week), { earned: 0, spent: 0 });
  assert.deepEqual(stoneWeek([{ amount: 5, reason: 'task', createdAt: at(22, 10) }, { amount: -3, reason: 'gift', createdAt: at(22, 11) }], week), { earned: 5, spent: 3 });
});
test('hafta cihazın saatiyle başlar', () => {
  assert.equal(stoneWeek([{ amount: 3, reason: 'task', createdAt: at(21, 1, 15) }], week).earned, 3);
  assert.equal(stoneWeek([{ amount: 3, reason: 'task', createdAt: at(20, 23, 59) }], week).earned, 0);
});
test('önceki haftanın adımı bu hafta geri alınırsa eksi görünmez', () => {
  assert.deepEqual(stoneWeek([{ amount: -2, reason: 'task_undo', createdAt: at(22, 9) }], week), { earned: 0, spent: 0 });
});
