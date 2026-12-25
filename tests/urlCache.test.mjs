// Geçici bağlantı belleği (25 Aralık 2026). Çalıştırma: npm test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createUrlCache } from '../src/lib/urlCache.ts';

test('süresi dolana kadar yeniden kullanılır, sonra yeniden istenir', () => {
  let t = 0;
  const c = createUrlCache(100, () => t);
  assert.deepEqual(c.missing(['a', 'b']), ['a', 'b']);
  c.put('a', 'https://a');
  assert.deepEqual(c.missing(['a', 'b']), ['b']);
  t = 99; assert.equal(c.get('a'), 'https://a');
  t = 100; assert.equal(c.get('a'), undefined);
  assert.deepEqual(c.missing(['a']), ['a']);
});

test('hesap değişince boşalır', () => {
  const c = createUrlCache(100, () => 0);
  c.put('a', 'https://a');
  c.clear();
  assert.equal(c.get('a'), undefined);
});
