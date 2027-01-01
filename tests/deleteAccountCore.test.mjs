import { test } from 'node:test';
import assert from 'node:assert/strict';
import { appleDeleteStep } from '../src/lib/deleteAccountCore.ts';

const state = ok => ({ kind: 'state', state: { ok, offer: true } });

test('Apple izni yalnız aynı hesapta doğrulama tamamlanınca kaldırılır', () => {
  for (const current of [undefined, 'başka']) {
    assert.equal(appleDeleteStep('ilk', current, state(true), 0), 'changed');
  }
  assert.equal(appleDeleteStep('ilk', 'ilk', { kind: 'error' }, 0), 'error');
  assert.equal(appleDeleteStep('ilk', 'ilk', state(false), 0), 'verify');
  assert.equal(appleDeleteStep('ilk', 'ilk', state(false), 5000), 'verify');
  assert.equal(appleDeleteStep('ilk', 'ilk', state(true), 6000), 'revoke');
  assert.equal(appleDeleteStep('ilk', 'ilk', { kind: 'absent' }, 0), 'revoke');
});

test('Apple kodu için istek payı kalmadığında veya saat geri alındığında yeniden giriş gerekir', () => {
  const step = age => appleDeleteStep('ilk', 'ilk', state(true), age);
  assert.equal(step(269999), 'revoke');
  for (const age of [-1, 270000, 300000]) assert.equal(step(age), 'restart');
});
