import { readFileSync } from 'node:fs';
import test from 'node:test';
import assert from 'node:assert/strict';
import { chartGroups, pictureFor } from '../src/lib/routineChart.ts';
import { firstOccurrence } from '../src/lib/taskSchedule.ts';
import resim from '../src/chart/pictures.js';

const t = (title, x = {}) => ({ title, emoji: '⭐', startDate: '2026-12-01', recurring: true, repeatKind: 'daily', repeatDays: [], sortOrder: 0, assignments: [{ childId: 'a' }], ...x });
const kur = (l, c = 'a') => chartGroups(l, c, '2026-12-22', (x) => x.part, resim, firstOccurrence);

test('rutin kendi adı ve sırasıyla, ötekiler günün bölümüyle', () => {
  const r = (position) => ({ routine: { id: 'r1', title: 'Okul sabahı', position }, part: 'morning' });
  const g = kur([t('Çantanı hazırla', r(2)), t('Kitap oku', { part: 'evening' }), t('Yüzünü yıka', r(1)), t('Yatağını topla', { part: 'morning' }), t('Su iç')]);
  assert.deepEqual(g.map((x) => [x.title, x.steps.map((s) => s.ad)]), [['Okul sabahı', ['Yüzünü yıka', 'Çantanı hazırla']], ['Sabah', ['Yatağını topla']], ['Akşam', ['Kitap oku']], ['Serbest', ['Su iç']]]);
});
test('başka çocuğun, biten, tek seferlik ve aylık adımlar girmez', () => {
  assert.deepEqual(kur([t('A', { assignments: [{ childId: 'b' }] }), t('B', { endDate: '2026-12-21' }), t('C', { recurring: false }), t('D', { repeatKind: 'monthly', repeatDays: [1] })]), []);
});
test('haftanın günleri taşınır; resim yazıdan, yoksa adımın simgesinden', () => {
  const [g] = kur([t('Satranç kulübüne git', { emoji: '♟️', repeatKind: 'weekly', repeatDays: [1, 3] }), t('DİŞLERİNİ FIRÇALA')]);
  assert.deepEqual(g.steps[0], { r: 'simge:♟️', ad: 'Satranç kulübüne git', ilk: 'simge:♟️', gunler: [1, 3] });
  assert.equal(g.steps[1].r, 'dis'); assert.equal(g.steps[1].gunler, undefined);
  assert.equal(pictureFor('Ilık süt iç', resim), undefined);
});
test('haftaya kadar başlamayan adım girmez; günsüz haftalık adım başladığı günde', () => {
  const [g] = kur([t('A', { startDate: '2027-01-10' }), t('B', { startDate: '2026-12-26', repeatKind: 'weekly' })]);
  assert.deepEqual(g.steps.map((s) => [s.ad, s.gunler]), [['B', [6]]]);
});
test('8 adımdan uzun grup bölünür, adım kaybolmaz', () => {
  const g = kur(Array.from({ length: 10 }, (_, i) => t('Adım ' + i, { sortOrder: i, part: 'noon' })));
  assert.deepEqual(g.map((x) => [x.key, x.title, x.steps.length]), [['rutin-1', 'Öğlen 1', 8], ['rutin-2', 'Öğlen 2', 2]]);
});

test('bir daha sırası gelmeyecek haftalık adım girmez', () => {
  const pzt = { repeatKind: 'weekly', repeatDays: [1] }; // 22 Aralık 2026 Salı
  assert.equal(kur([t('Piyano', { ...pzt, endDate: '2026-12-23' })]).length, 0);
  assert.equal(kur([t('Piyano', { ...pzt, endDate: '2026-12-28' })]).length, 1);
});

// Android'in WebView'ı bu değeri yalnız dizi olarak okur: düz yazı verilince ekran açılırken uygulama kapanıyordu (25 Aralık 2026).
// iPhone'da kitaplık kendisi diziye çevirdiği için fark edilmiyordu.
test('WebView dataDetectorTypes dizi verilir', () => {
  const kaynak = readFileSync(new URL('../src/screens/RoutineChartScreen.tsx', import.meta.url), 'utf8');
  assert.match(kaynak, /dataDetectorTypes=\{\[/);
});
