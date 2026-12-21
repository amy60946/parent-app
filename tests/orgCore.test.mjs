import test from 'node:test';
import assert from 'node:assert/strict';
import { cleanOrgCode, canPreview, prettyOrgCode, orgKindLabel, toPreview, toMine, ORG_NOTICE_VERSION, ORG_ERRORS } from '../src/lib/orgCore.ts';
import { ORG_TEXT } from '../src/data/orgNotice.ts';

test('kod sunucudaki org_code_clean gibi temizlenir', () => {
  assert.equal(cleanOrgCode('ab-cd 12ıi'), 'ABCD12II');
  assert.equal(cleanOrgCode('  x7k9 l2m4 p8 '), 'X7K9L2M4P8');
  assert.equal(cleanOrgCode('A'.repeat(20)), 'A'.repeat(16));
  assert.equal(cleanOrgCode('çğöşü!'), '');
});

test('önizleme en az 6 karakterle', () => {
  assert.equal(canPreview('ABC12'), false);
  assert.equal(canPreview('ABC 123'), true);
});

test('kod 5\'erli gösterilir', () => {
  assert.equal(prettyOrgCode('abcdefghij'), 'ABCDE FGHIJ');
  assert.equal(prettyOrgCode('ABCDE'), 'ABCDE');
});

test('kurum türü adları; bilinmeyen tür "Kurum"', () => {
  assert.equal(orgKindLabel('okul'), 'Okul');
  assert.equal(orgKindLabel('isveren'), 'İşveren');
  assert.equal(orgKindLabel('merkez'), 'Merkez');
  assert.equal(orgKindLabel('diger'), 'Kurum');
  assert.equal(orgKindLabel('baska'), 'Kurum');
  assert.equal(orgKindLabel(null), 'Kurum');
});

test('sunucu yanıtları okunur; boş yanıt null', () => {
  assert.deepEqual(toPreview({ name: ' Deniz Koleji ', kind: 'okul', ends_on: '2027-06-30' }), { name: 'Deniz Koleji', kind: 'okul', endsOn: '2027-06-30' });
  assert.equal(toPreview(null), null);
  assert.equal(toPreview({ error: 'invalid_code', message: 'x' }), null);
  assert.deepEqual(toMine({ name: 'Acme', kind: 'isveren', joined_at: '2026-12-22T10:00:00Z', ends_on: null, open: false }),
    { name: 'Acme', kind: 'isveren', joinedAt: '2026-12-22T10:00:00Z', endsOn: null, open: false });
  assert.equal(toMine(null), null);
  assert.equal(toMine({ name: 'X', kind: 'yeni' }).kind, 'diger');
});

test('metin sürümü ve hata iletileri', () => {
  assert.equal(ORG_NOTICE_VERSION, 'kurum-v1');
  assert.ok(ORG_ERRORS.invalid_code && ORG_ERRORS.too_many_attempts);
});

// Apple 3.1.1 ve kurumsal.md §3: ekranda "hediye", "premium", "özellik aç" denmez
test('bilgilendirme metninde yasak sözcük yok', () => {
  const all = [ORG_TEXT.intro, ORG_TEXT.before('X'), ...ORG_TEXT.points, ORG_TEXT.after('X'), ORG_TEXT.leaveText].join(' ').toLocaleLowerCase('tr');
  for (const w of ['hediye', 'premium', 'özellik aç', 'ücretsiz', 'satın al']) assert.ok(!all.includes(w), w);
});

// ortak hukuk/26 §1 ile aynı (sürüm kurum-v1)
test('ekran metinleri hukuk/26 §1 ile aynı', () => {
  assert.equal(ORG_TEXT.points.length, 4);
  assert.equal(ORG_TEXT.before('Deniz Koleji'), 'Deniz Koleji programına katılıyorsun.');
  assert.equal(ORG_TEXT.after('Deniz Koleji'), 'Deniz Koleji programındasın.');
  assert.equal(ORG_TEXT.leaveText, 'Moyo hesabın ve kayıtların aynen kalır.');
});
