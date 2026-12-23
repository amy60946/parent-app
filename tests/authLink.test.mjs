// E-posta bağlantıları her cihazda (ortak sozlesme/akislar.md 30). Moyo Mercek'teki testin Moyo adresleriyle kopyası.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  createRepeatGuard, parseAuthLink, isMobileBrowser, appLinkFor, linkCopy, AUTH_WEB_URL, APP_AUTH_URL,
} from '../src/lib/authLink.ts';

const H = 'pkce_0123456789abcdef0123456789abcdef0123456789abcdef01234567';

test('yeni biçim: token_hash + tür', () => {
  assert.deepEqual(parseAuthLink(`${AUTH_WEB_URL}?token_hash=${H}&type=recovery`), { kind: 'otp', tokenHash: H, type: 'recovery' });
  assert.deepEqual(parseAuthLink(`${APP_AUTH_URL}?token_hash=abcdef0123&type=email`), { kind: 'otp', tokenHash: 'abcdef0123', type: 'email' });
  for (const t of ['signup', 'invite', 'magiclink', 'email_change']) assert.equal(parseAuthLink(`${AUTH_WEB_URL}?token_hash=${H}&type=${t}`).type, t);
});

test('yeni biçim: tanınmayan tür ya da bozuk anahtar geçersiz', () => {
  assert.deepEqual(parseAuthLink(`${AUTH_WEB_URL}?token_hash=${H}`), { kind: 'invalid' });
  assert.deepEqual(parseAuthLink(`${AUTH_WEB_URL}?token_hash=${H}&type=sms`), { kind: 'invalid' });
  assert.deepEqual(parseAuthLink(`${AUTH_WEB_URL}?token_hash=a%3Cb%3E12345&type=recovery`), { kind: 'invalid' });
  assert.deepEqual(parseAuthLink(`${AUTH_WEB_URL}?token_hash=abc&type=recovery`), { kind: 'invalid' });
});

test('eski biçim (PKCE kodu) geçiş süresince karşılanır', () => {
  assert.deepEqual(parseAuthLink(`${AUTH_WEB_URL}?code=4f1c2b3a-1111-2222-3333-444455556666&type=recovery`),
    { kind: 'code', code: '4f1c2b3a-1111-2222-3333-444455556666', type: 'recovery' });
  assert.deepEqual(parseAuthLink(`${APP_AUTH_URL}?code=4f1c2b3a-1111-2222-3333-444455556666`),
    { kind: 'code', code: '4f1c2b3a-1111-2222-3333-444455556666' });
});

test('hata ve bağlantıdaki belirteç', () => {
  assert.deepEqual(parseAuthLink(`${AUTH_WEB_URL}#error=access_denied&error_code=otp_expired&error_description=Email+link`), { kind: 'error', expired: true });
  assert.deepEqual(parseAuthLink(`${AUTH_WEB_URL}?error=server_error`), { kind: 'error', expired: false });
  // access_token oturum açtırmaz (güvenlik denetimi 22 Kasım 2026)
  assert.deepEqual(parseAuthLink(`${AUTH_WEB_URL}#access_token=x.y.z&refresh_token=abc`), { kind: 'invalid' });
  assert.equal(parseAuthLink(`${AUTH_WEB_URL}`), null);
  assert.equal(parseAuthLink('https://ebeveyn.moyoapp.com.tr/#kayit'), null);
  assert.equal(parseAuthLink(null), null);
  assert.equal(parseAuthLink(`${AUTH_WEB_URL}?code=%E0%A4%A`), null);   // bozuk kodlama: bağlantı sayılmaz
});

test('telefon / tablet tarayıcısı', () => {
  assert.equal(isMobileBrowser('Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X)'), true);
  assert.equal(isMobileBrowser('Mozilla/5.0 (Linux; Android 15; Pixel 9)'), true);
  assert.equal(isMobileBrowser('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)', 5), true);   // iPadOS Safari
  assert.equal(isMobileBrowser('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)', 0), false);
  assert.equal(isMobileBrowser('Mozilla/5.0 (Windows NT 10.0; Win64; x64)'), false);
});

test('bağlantıyı uygulamaya aktarma ve ekran metni', () => {
  assert.equal(appLinkFor({ kind: 'otp', tokenHash: H, type: 'recovery' }), `parentapp://auth?token_hash=${H}&type=recovery`);
  assert.equal(appLinkFor({ kind: 'code', code: 'abcd-1234-efgh', type: 'recovery' }), 'parentapp://auth?code=abcd-1234-efgh&type=recovery');
  assert.equal(appLinkFor({ kind: 'code', code: 'abcd-1234-efgh' }), 'parentapp://auth?code=abcd-1234-efgh');
  assert.equal(linkCopy('recovery').title, 'Şifreni yenile');
  assert.equal(linkCopy('signup').title, 'E-postanı onayla');
  assert.equal(linkCopy('email').title, 'E-postanı onayla');
});

test('ilk adres ile olaydan gelen aynı bağlantı bir kez işlenir', () => {
  let t = 0;
  for (const [a, b] of [['initial', 'event'], ['event', 'initial']]) {
    const repeated = createRepeatGuard(3_000, () => t);
    assert.equal(repeated('parentapp://auth?a', a), false);
    t += 300; assert.equal(repeated('parentapp://auth?a', b), true);
  }
});

test('kullanıcının yeniden açtığı bağlantı yutulmaz', () => {
  let t = 0;
  const repeated = createRepeatGuard(3_000, () => t);
  assert.equal(repeated('parentapp://auth?a', 'event'), false);
  t = 500; assert.equal(repeated('parentapp://auth?a', 'event'), false);
  const cold = createRepeatGuard(3_000, () => t);
  assert.equal(cold('parentapp://auth?a', 'initial'), false);
  t = 700; assert.equal(cold('parentapp://auth?a', 'event'), true);
  t = 900; assert.equal(cold('parentapp://auth?a', 'event'), false);
  t = 0; const late = createRepeatGuard(3_000, () => t);
  late('parentapp://auth?a', 'initial');
  t = 4_000; assert.equal(late('parentapp://auth?a', 'event'), false);
  assert.equal(late('parentapp://auth?b', 'initial'), false);
});

test('Google dönüşü e-posta bağlantısından ayrılır', () => {
  assert.deepEqual(parseAuthLink('parentapp://auth?google=1&code=abcd-1234-efgh'), { kind: 'google', code: 'abcd-1234-efgh' });
  assert.deepEqual(parseAuthLink('https://ebeveyn.moyoapp.com.tr/auth?google=1&code=abcd-1234-efgh#'), { kind: 'google', code: 'abcd-1234-efgh' });
  assert.deepEqual(parseAuthLink('parentapp://auth?google=1&error=access_denied&error_description=x'), { kind: 'google', code: null, cancelled: true });
  assert.deepEqual(parseAuthLink('parentapp://auth?google=1&error=server_error'), { kind: 'google', code: null, cancelled: false });
  assert.deepEqual(parseAuthLink('parentapp://auth?google=1&code=<x>'), { kind: 'invalid' });
  assert.equal(parseAuthLink('parentapp://auth?google=1'), null);
  assert.deepEqual(parseAuthLink('parentapp://auth?google=1#access_token=abc'), { kind: 'invalid' });
  assert.deepEqual(parseAuthLink('parentapp://auth?code=abcd-1234-efgh'), { kind: 'code', code: 'abcd-1234-efgh' });
});
