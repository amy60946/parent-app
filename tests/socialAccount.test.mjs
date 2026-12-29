// Google / Apple ile açılan hesap kuralları (src/lib/socialAccount.ts; ortak akislar.md 33)
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { isHiddenEmail, isPasswordless, needsKindCheck, reauthWith, recentOAuth, serverProviders, signedUpWithApple, suggestedName } from '../src/lib/socialAccount.ts';

const u = (provider, providers, meta = {}) => ({ app_metadata: { provider, providers }, user_metadata: meta });

test('hesap türü yalnız gerekince sorulur', () => {
  assert.equal(needsKindCheck(u('email', ['email'])), false);
  assert.equal(needsKindCheck(u('email', ['email', 'google'])), false);      // eski hesap Google'a bağlandı
  assert.equal(needsKindCheck(u('google', ['google'])), true);               // yarım kayıt
  assert.equal(needsKindCheck(u('google', ['google'], { account: 'parent' })), false);
  assert.equal(needsKindCheck(u('email', ['email'], { account: 'clinician' })), true);
  assert.equal(needsKindCheck(u('email', ['email'], { account: 'clinician' }), 'clinician'), false); // Mercek
  assert.equal(needsKindCheck({ is_anonymous: true }), false);
  assert.equal(needsKindCheck(null), false);
});

test('şifresiz hesap ve silmede yeniden giriş yolu', () => {
  assert.equal(isPasswordless(u('google', ['google'])), true);
  assert.equal(isPasswordless(u('email', ['email', 'google'])), false);
  assert.equal(isPasswordless({}), false);
  assert.equal(reauthWith(u('google', ['google']), true), 'google');
  assert.equal(reauthWith(u('email', ['email', 'google']), true), null);
  assert.equal(reauthWith(u('email', ['email', 'apple']), true), 'apple');   // iznin kaldırılması gerekir
  assert.equal(reauthWith(u('email', ['email', 'apple']), false), null);
});

test('yakın Google girişi belirteçten okunur', () => {
  const now = 1_800_000_000_000;
  const tok = (amr) => `x.${Buffer.from(JSON.stringify({ ad: 'çğş', amr })).toString('base64url')}.x`;
  assert.equal(recentOAuth(tok([{ method: 'oauth', timestamp: now / 1000 - 60 }]), 10, now), true);
  assert.equal(recentOAuth(tok([{ method: 'oauth', timestamp: now / 1000 - 660 }]), 10, now), false);
  assert.equal(recentOAuth(tok([{ method: 'password', timestamp: now / 1000 }]), 10, now), false);
  assert.equal(recentOAuth('bozuk', 10, now), false);
  assert.equal(recentOAuth(undefined, 10, now), false);
});

test('önerilen ad', () => {
  assert.equal(suggestedName({ user_metadata: { full_name: ' Ayşe Kaya ', name: 'x' } }), 'Ayşe Kaya');
  assert.equal(suggestedName({}), '');
});

test("Apple'ın gizli e-posta adresi: eski ve yeni alan adı", () => {
  for (const e of ['a1@privaterelay.appleid.com', 'b2@private.icloud.com', ' C3@Private.iCloud.com ']) assert.equal(isHiddenEmail(e), true, e);
  for (const e of ['kisi@icloud.com', 'a@xprivate.icloud.com', 'private.icloud.com@gmail.com', '']) assert.equal(isHiddenEmail(e), false, e);
  assert.equal(signedUpWithApple({ app_metadata: { provider: 'apple' } }), true); assert.equal(signedUpWithApple({ app_metadata: { provider: 'google' } }), false);
});

test('düğmelerin görünürlük koşulu', () => {
  const external = { google: true, apple: true };
  assert.equal(serverProviders({ external, mailer_autoconfirm: true }), null);
  assert.equal(serverProviders({ external }), null);                                 // alan yok
  assert.equal(serverProviders({ external, mailer_autoconfirm: 'false' }), null);
  assert.equal(serverProviders(null), null);
  assert.deepEqual(serverProviders({ external, mailer_autoconfirm: false }), { google: true, apple: true });
  assert.deepEqual(serverProviders({ external: { google: true }, mailer_autoconfirm: false }), { google: true, apple: false });
  assert.deepEqual(serverProviders({ mailer_autoconfirm: false }), { google: false, apple: false });
});
