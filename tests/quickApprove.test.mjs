import test from 'node:test';
import assert from 'node:assert/strict';
import { reviewRows, headerLabel, bulkTitle, undoReady, UNDO_LOCK_MS } from '../src/lib/quickApprove.ts';

test('onaylanan satır yerinde kalır, sıra kaymaz', () => {
  const status = { a: 'pending', b: 'approved', c: 'pending', d: 'approved', e: 'rejected' };
  // b bu ziyarette onaylandı (yerinde kalır), d daha önce onaylanmıştı (görünmez)
  assert.deepEqual(reviewRows(status, new Set(['b'])), ['a', 'b', 'c']);
  // geri alınınca (pending) normal satır, yine aynı yerde
  assert.deepEqual(reviewRows({ ...status, b: 'pending' }, new Set()), ['a', 'b', 'c']);
  // ekrana yeniden giriş: onaylılar gider
  assert.deepEqual(reviewRows(status, new Set()), ['a', 'c']);
  // bu ziyarette onaylanıp sonra başka cihazda reddedilen görünmez
  assert.deepEqual(reviewRows({ ...status, b: 'rejected' }, new Set(['b'])), ['a', 'c']);
});

test('başlık yazısı', () => {
  assert.equal(headerLabel(6, 0), '6 adım bekliyor');
  assert.equal(headerLabel(5, 1), '5 bekliyor · 1 onaylandı');
  assert.equal(headerLabel(0, 3), '3 onaylandı');
  assert.equal(headerLabel(0, 0), null);
  assert.equal(bulkTitle(6), '6 adım onaylansın mı?');
});

test('geri al onaydan sonra kısa süre kapalı (18 Aralık: dokunuş araları 0,15–0,5 sn)', () => {
  assert.equal(undoReady(1000, undefined), true);
  for (const gap of [150, 300, 500, 900]) assert.equal(undoReady(1000 + gap, 1000), false);
  assert.equal(undoReady(1000 + UNDO_LOCK_MS, 1000), true);
});
