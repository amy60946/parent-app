import test from 'node:test';
import assert from 'node:assert/strict';
import { resolvedIds, listenForResolution, notificationResolver } from '../src/lib/notificationResolve.ts';

const note = (id, kind, data = {}, childId = 'a') => ({ id, kind, data, childId });
const step = { task_id: 't', date: '2026-12-18' };
const review = { kind: 'review', childId: 'a', taskId: 't', date: step.date };

test('yalnız ilgili adım ve son kararda gün kapanır', () => {
  const items = [
    note(1, 'task_done', step), note(2, 'retry_done', step), note(3, 'day_complete', { date: step.date }),
    note(4, 'task_done', step, 'b'), note(5, 'task_done', { ...step, date: '2026-12-17' }),
    note(6, 'task_done', { ...step, task_id: 'u' }), note(7, 'task_declined', step),
    { ...note(8, 'task_done', step), readAt: 'önce' },
    note(9, 'routine_done', { date: step.date }), note(10, 'routine_left', { date: step.date }),
  ];
  assert.deepEqual(resolvedIds(items, { ...review, pending: true }), [1, 2]);
  assert.deepEqual(resolvedIds(items, { ...review, pending: false }), [1, 2, 3, 9, 10]);
});

test('ödül kararı yalnız aynı isteği kapatır', () => {
  const items = [note(1, 'reward_request', { request_id: 'x' }), note(2, 'reward_request', { request_id: 'y' })];
  assert.deepEqual(resolvedIds(items, { kind: 'reward', requestId: 'y' }), [2]);
});

test('sohbet açılınca o çocuğun bütün mesaj bildirimleri kapanır, diğer çocuğunki kalır', () => {
  const items = [note(1, 'message', { message_id: 'm' }), note(2, 'message', {}, 'b'),
    note(3, 'message', { message_id: 'yeni' }), note(4, 'message')];
  assert.deepEqual(resolvedIds(items, { kind: 'thread', childId: 'a' }), [1, 3, 4]);
});

test('geciken karar başka hesaba aktarılmaz', () => {
  const stop = listenForResolution(() => assert.fail());
  const resolve = notificationResolver();
  stop();
  const end = listenForResolution(() => assert.fail());
  resolve(review);
  end();
});
