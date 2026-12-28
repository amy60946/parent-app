// Ad ve adres geçişi (Moyo → Leikki, 28 Aralık 2026): gösterilen ve üretilen her şey yeni, gelen eski bağlantı da açılır.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import ts from 'typescript';
import { SITE_HOST, SITE_URL, WEB_APP_URL } from '../src/lib/addresses.ts';
import { AUTH_WEB_URL, parseAuthLink } from '../src/lib/authLink.ts';
import { addresses, check, reachable } from '../tools/ci/check-addresses.mjs';

const OLD = 'moyoapp.com.tr';
const app = JSON.parse(fs.readFileSync('app.json', 'utf8')).expo;
const files = [];
(function walk(d) { for (const f of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, f.name); if (f.isDirectory()) walk(p); else if (/\.(tsx?|js)$/.test(f.name)) files.push(p); } })('src');
files.push('App.tsx');

// Koddaki bütün yazılar; yorumlar sayılmaz
function texts(file) {
  const out = [];
  (function visit(n) {
    if (ts.isStringLiteralLike(n) || ts.isJsxText(n) || n.kind === ts.SyntaxKind.TemplateHead || n.kind === ts.SyntaxKind.TemplateMiddle || n.kind === ts.SyntaxKind.TemplateTail) out.push(n.text);
    ts.forEachChild(n, visit);
  })(ts.createSourceFile(file, fs.readFileSync(file, 'utf8'), ts.ScriptTarget.Latest, true, file.endsWith('x') ? ts.ScriptKind.TSX : ts.ScriptKind.TS));
  return out;
}

test('uygulamanın yazılarında eski ad ve eski adres yok', () => {
  const found = files.flatMap((f) => texts(f).filter((x) => /Moyo|moyoapp/.test(x)).map((x) => `${f}: ${x.slice(0, 90)}`));
  assert.deepEqual(found, []);
  assert.equal(app.name, 'Leikki');
});

test('Leikki adının ekleri ünlü uyumuna uyar', () => {
  const wrong = files.flatMap((f) => texts(f).flatMap((x) => x.match(/Leikki(?:['’](?:yu|ya|da|dan|daki|nun|yla|dur|lu|ysa)(?![a-zçğıöşü])| (?:mu|da)(?![a-zçğıöşü]))/g) ?? []).map((x) => `${f}: ${x}`));
  assert.deepEqual(wrong, []);
});

test('adres tek yerde: alan adı yalnız addresses.ts içinde yazılı', () => {
  const found = files.filter((f) => f !== path.join('src', 'lib', 'addresses.ts') && !f.startsWith(path.join('src', 'chart')))
    .flatMap((f) => texts(f).filter((x) => x.includes(SITE_HOST)).map((x) => `${f}: ${x.slice(0, 90)}`));
  assert.deepEqual(found, []);
  assert.equal(AUTH_WEB_URL, `${WEB_APP_URL}/auth`);
  assert.deepEqual(addresses(), { site: SITE_URL, web: WEB_APP_URL });
});

test('uygulama hem yeni hem eski bağlantıyı açar (app.json)', () => {
  const hosts = [SITE_HOST, `ebeveyn.${SITE_HOST}`, OLD, `ebeveyn.${OLD}`];
  for (const h of hosts) assert.ok(app.ios.associatedDomains.includes(`applinks:${h}`), h);
  const android = app.android.intentFilters.flatMap((f) => f.data.map((d) => ({ ...d, verified: f.autoVerify })));
  for (const h of hosts) {
    const pathPrefix = h.startsWith('ebeveyn.') ? '/auth' : '/d/';
    assert.ok(android.some((d) => d.scheme === 'https' && d.host === h && d.pathPrefix === pathPrefix && d.verified), h);
  }
});

test('e-postadaki eski ve yeni adres aynı sonucu verir', () => {
  const q = `/auth?token_hash=${'abcd'.repeat(8)}&type=recovery`;
  const [now, old] = [SITE_HOST, OLD].map((h) => parseAuthLink(`https://ebeveyn.${h}${q}`));
  assert.equal(now?.kind, 'otp');
  assert.deepEqual(old, now);
});

test('uzman daveti eski ve yeni adresten aynı kodu okur', () => {
  // clinicInvite.ts sunucu istemcisini de yükler; burada yalnız kalıbı okunur
  const src = fs.readFileSync('src/lib/clinicInvite.ts', 'utf8').match(/url\.match\(\/(.+)\/\);/)[1];
  for (const h of [SITE_HOST, OLD]) assert.equal(`https://${h}/d/AB12CD`.match(new RegExp(src))?.[1], 'AB12CD', h);
});

test('derleme kapısı: yeni adres kapalıysa ya da bağlantı dosyası eksikse durur', async () => {
  const a = addresses();
  const body = 'com.parentapp.ios com.parentapp.ebeveyn';
  const open = async (url) => ({ status: url.endsWith('/auth') ? 302 : 200, text: async () => body });
  const closed = async () => { throw new Error('ENOTFOUND'); };
  assert.deepEqual(await check(a, open), []);
  assert.equal((await check(a, closed)).length, 7);
  assert.equal((await check(a, async (u) => ({ status: u.includes('.well-known') ? 301 : 200, text: async () => body }))).length, 4);
  assert.equal((await check(a, async () => ({ status: 200, text: async () => '<html>' }))).length, 4);
  assert.deepEqual(await reachable(a, async () => ({ status: 500 })), []);
  assert.equal((await reachable(a, closed)).length, 2);
});
