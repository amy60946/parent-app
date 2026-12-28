import test from 'node:test';
import assert from 'node:assert/strict';
import { moveDay, moveTotals, runningBalance } from '../src/lib/stoneMoves.ts';

const at = (d, h) => new Date(2026, 11, d, h, 15).toISOString();
test('gün cihazın saatiyle', () => { assert.equal(moveDay({ at: at(28, 1) }), '2026-12-28'); assert.equal(moveDay({ at: at(28, 23) }), '2026-12-28'); });
test('geri alınan onay harcama değildir; ödül ve düşülen harcamadır', () => {
  assert.deepEqual(moveTotals([{ id: '1', at: at(1, 1), amount: 2, reason: 'task' }, { id: '2', at: at(1, 2), amount: -2, reason: 'task_undo' }]), { earned: 0, spent: 0 });
  assert.deepEqual(moveTotals([{ id: '1', at: at(1, 1), amount: 9, reason: 'task' }, { id: '2', at: at(1, 2), amount: -4, reason: 'reward' }, { id: '3', at: at(1, 3), amount: -1, reason: 'penalty' }]), { earned: 9, spent: 5 });
});
test('Kalan: liste kesikse toplamdan tamamlanır, toplam yoksa listeden', () => {
  const rows = [{ id: '9', at: at(2, 2), amount: -10, reason: 'reward' }, { id: '8', at: at(2, 1), amount: 5, reason: 'task' }];
  assert.deepEqual(runningBalance(rows, 10), { 8: 20, 9: 10 });
  assert.deepEqual(runningBalance([rows[1]], null), { 8: 5 });
});
