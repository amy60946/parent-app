import test from 'node:test';
import assert from 'node:assert/strict';
import { mergeReload } from '../src/lib/mergeReload.ts';
import { isoStamp } from '../src/lib/isoStamp.ts';

const a = { id: 1, v: 'a' }, b = { id: 2, v: 'b' }, c = { id: 3, v: 'c' };
test('okuma sürerken bir şey olmadıysa sunucunun listesi', () => {
  const now = [a]; assert.deepEqual(mergeReload([a, b], now, now), [a, b]);
});
test('okuma sürerken gelen satır kaybolmaz, silinen geri gelmez, değişen eskiye dönmez', () => {
  assert.deepEqual(mergeReload([{ ...a }, { ...b }], [a, b], [a, b, c]), [a, b, c]);
  assert.deepEqual(mergeReload([{ ...a }, { ...b }], [a, b], [a]), [a]);
  const read = { ...a, v: 'okundu' };
  assert.deepEqual(mergeReload([{ ...a }, { ...b }], [a, b], [read, b]), [read, b]);
});
test('sunucudan silinmiş eski satır düşer', () => assert.deepEqual(mergeReload([b], [a, b], [a, b, c]), [b, c]));
test('zaman metni tek biçime çevrilir', () => {
  assert.equal(isoStamp('2026-12-27 10:05:00+00'), '2026-12-27T10:05:00+00:00');
  assert.equal(isoStamp('2026-12-27 10:05:00.123456+03'), '2026-12-27T10:05:00.123456+03:00');
  for (const v of ['2026-12-27T10:05:00+00:00', '2026-12-27T10:05:00.000Z', '2026-12-27']) assert.equal(isoStamp(v), v);
});
