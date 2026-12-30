import test from 'node:test';
import assert from 'node:assert/strict';
import { SOCIAL_MS, inviteIsSure, parseRecord } from '../src/lib/inviteOwner.ts';

const ben = { id: 'u1', email: 'Ben@Ornek.test' }, baska = { id: 'u2', email: 'baska@ornek.test' };
test('eski kayıt yalnız koddur, sahibi bilinmez', () => {
  assert.deepEqual(parseRecord('ANNEM2'), { key: 'ANNEM2' });
  assert.equal(inviteIsSure(parseRecord('ANNEM2'), ben, false, false, 0), false);
  assert.equal(parseRecord(null), null); assert.equal(parseRecord('{bozuk'), null); assert.equal(parseRecord('{}'), null);
});
test('süren girişte kendiliğinden, bırakılınca sorulur', () => {
  assert.equal(inviteIsSure({ key: 'ANNEM2' }, ben, true, false, 0), true);
  assert.equal(inviteIsSure({ key: 'ANNEM2' }, ben, false, false, 0), false);
});
test('e-posta onayından sonra yalnız kaydolan adres', () => {
  const r = { key: 'ANNEM2', email: 'ben@ornek.test' };
  assert.equal(inviteIsSure(r, ben, false, false, 0), true);
  assert.equal(inviteIsSure(r, baska, false, false, 0), false);
  assert.equal(inviteIsSure(r, baska, true, false, 0), false);
  assert.equal(inviteIsSure(r, { id: 'u3' }, false, false, 0), false);
});
test('Google dönüşü kısa süre geçerli', () => {
  const r = { key: 'ANNEM2', socialAt: 1000 };
  assert.equal(inviteIsSure(r, ben, false, true, 1000 + SOCIAL_MS - 1), true);
  assert.equal(inviteIsSure(r, ben, false, true, 1000 + SOCIAL_MS), false);
  assert.equal(inviteIsSure(r, baska, false, false, 1001), false); // Google bırakıldı, başkası e-postayla girdi
  assert.equal(inviteIsSure(r, ben, false, true, 0), false);
  assert.equal(inviteIsSure(r, ben, false, false, 0), false);
});
test('kullanan hesap yazıldıysa başkası kendiliğinden kullanamaz', () => {
  assert.equal(inviteIsSure({ key: 'ANNEM2', uid: 'u1' }, ben, false, false, 0), true);
  assert.equal(inviteIsSure({ key: 'ANNEM2', uid: 'u1' }, baska, true, true, 0), false);
});
