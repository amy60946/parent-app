import test from 'node:test';
import assert from 'node:assert/strict';
import { tapAllowed, addHeld, toSend, heldLabel, TAP_GUARD_MS, UNDO_MS } from '../src/lib/quickApprove.ts';

test('satır çıktıktan sonra kısa süre dokunuş yok sayılır', () => {
  assert.equal(tapAllowed(1000, null), true);
  // 18 Aralık: aralar 0,15–0,5 sn
  for (const gap of [150, 300, 500]) assert.equal(tapAllowed(1000 + gap, 1000), false);
  assert.equal(tapAllowed(1000 + TAP_GUARD_MS, 1000), true);
  assert.ok(TAP_GUARD_MS >= 500 && TAP_GUARD_MS < UNDO_MS);
});

test('bekletilen adımlar birikir, aynı adım iki kez girmez', () => {
  let h = addHeld([], { key: 'a' });
  h = addHeld(h, { key: 'b' });
  h = addHeld(h, { key: 'a' });
  assert.deepEqual(h.map((x) => x.key), ['a', 'b']);
});

test('yalnız hâlâ bekleyen adım gönderilir', () => {
  const h = [{ key: 'a' }, { key: 'b' }, { key: 'c' }];
  assert.deepEqual(toSend(h, { a: 'pending', b: 'rejected' }).map((x) => x.key), ['a']);
});

test('çubuk yazısı', () => {
  assert.equal(heldLabel(1), 'Onaylandı');
  assert.equal(heldLabel(3), '3 adım onaylandı');
});
