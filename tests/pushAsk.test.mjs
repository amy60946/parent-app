import test from 'node:test';
import assert from 'node:assert/strict';
import { ASK_GAP_MS, canAskPushHere, permissionState, pushAskDue } from '../src/lib/pushAsk.ts';

const now = Date.UTC(2026, 11, 26);

test('izin hiç sorulmadıysa sorulur; "Şimdi değil"den sonra 3 gün beklenir, en çok iki kez', () => {
  assert.equal(pushAskDue(null, now), true);
  assert.equal(pushAskDue(`1:${now - 1000}`, now), false);
  assert.equal(pushAskDue(`1:${now - ASK_GAP_MS - 1}`, now), true);
  assert.equal(pushAskDue(`2:${now - 10 * ASK_GAP_MS}`, now), false);
  assert.equal(pushAskDue('bozuk', now), true);
});

test('yalnız ana sekmelerde, çocuk varken ve başka pencere yokken sorulur', () => {
  const ok = { route: 'Ben', active: true, children: 1, busy: false };
  assert.equal(canAskPushHere(ok), true);
  assert.equal(canAskPushHere({ ...ok, route: 'Aile' }), true);
  assert.equal(canAskPushHere({ ...ok, route: 'Review' }), false);
  assert.equal(canAskPushHere({ ...ok, route: undefined }), false);
  assert.equal(canAskPushHere({ ...ok, children: 0 }), false);
  assert.equal(canAskPushHere({ ...ok, busy: true }), false);
  assert.equal(canAskPushHere({ ...ok, active: false }), false);
});

test('Android 13+: hiç sorulmamış izin "denied" gelse de sorulabilir sayılır', () => {
  assert.equal(permissionState('denied', true), 'undetermined');
  assert.equal(permissionState('denied', false), 'denied');
  assert.equal(permissionState('undetermined'), 'undetermined');
  assert.equal(permissionState('granted', true), 'granted');
});
