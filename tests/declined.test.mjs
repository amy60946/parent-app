import test from 'node:test';
import assert from 'node:assert/strict';
import { declinedCount, declinedTarget } from '../src/lib/declined.ts';

const today = '2026-12-21';
const date = '2026-12-20';

test('yalnız seçilen günün yapılamayan adımlarını her çocuk için sayar', () => {
  const rows = {
    [`a|1|${today}`]: 'declined', [`a|2|${today}`]: 'declined',
    [`b|1|${today}`]: 'pending', [`c|1|${today}`]: 'rejected',
    [`b|2|${date}`]: 'declined',
  };
  assert.equal(declinedCount(rows, today), 2);
  assert.equal(declinedCount(rows, date), 1);
  assert.equal(declinedCount(rows, '2026-12-19'), 0);
});

test('Yapamam ve yapılamayan içeren özet aynı günün süzülmüş rutinlerini açar', () => {
  const target = ['Tabs', { screen: 'Maceralar', params: { date, filter: 'declined' } }];
  assert.deepEqual(declinedTarget('task_declined', { date }, today), target);
  assert.deepEqual(declinedTarget('day_complete', { date, declined: 2 }, today), target);
  assert.deepEqual(declinedTarget('day_complete', { declined: '1' }, today),
    ['Tabs', { screen: 'Maceralar', params: { date: today, filter: 'declined' } }]);
});

test('biten rutin: onay bekleyen yoksa yapılamayan adımlar, varsa İnceleme', () => {
  assert.deepEqual(declinedTarget('routine_done', { date, declined: 1, pending: 0 }, today),
    ['Tabs', { screen: 'Maceralar', params: { date, filter: 'declined' } }]);
  assert.equal(declinedTarget('routine_done', { date, declined: 1, pending: 4 }, today), null);
  assert.equal(declinedTarget('routine_done', { date, pending: 0 }, today), null);
  assert.equal(declinedTarget('day_complete', { date, declined: 1, pending: 2, unanswered: 3 }, today), null); // akşam özeti: İnceleme ya da günün adımları
});

test('diğer bildirimlerin yönlendirmesine karışmaz', () => {
  assert.equal(declinedTarget('day_complete', {}, today), null);
  assert.equal(declinedTarget('day_complete', { declined: 0 }, today), null);
  assert.equal(declinedTarget('task_undone', { declined: 1 }, today), null);
});
