import test from 'node:test';
import assert from 'node:assert/strict';
import { ofAcc, ofLoc, weekHeadline, weekCompare, supportText, stepA11y, countsForWeek } from '../src/lib/progressText.ts';

test('sayı ekleri', () => {
  assert.deepEqual([1, 2, 3, 4, 5, 6, 7, 8, 9].map(ofAcc), ["1'ini", "2'sini", "3'ünü", "4'ünü", "5'ini", "6'sını", "7'sini", "8'ini", "9'unu"]);
  assert.deepEqual([10, 20, 30, 40, 50, 60, 70, 80, 90, 100, 32].map(ofAcc), ["10'unu", "20'sini", "30'unu", "40'ını", "50'sini", "60'ını", "70'ini", "80'ini", "90'ını", "100'ünü", "32'sini"]);
  assert.deepEqual([1, 2, 3, 6, 9, 10, 40].map(ofLoc), ["1'inde", "2'sinde", "3'ünde", "6'sında", "9'unda", "10'unda", "40'ında"]);
});
test('haftanın cümlesi', () => {
  assert.equal(weekHeadline('Nazlı', 0, 'bu hafta', { total: 40, done: 32 }), "Nazlı bu hafta bugüne kadar planlanan 40 adımın 32'sini tamamladı.");
  assert.equal(weekHeadline('Nazlı', -1, 'geçen hafta', { total: 12, done: 12 }), 'Nazlı geçen hafta planlanan 12 adımın hepsini tamamladı.');
  assert.equal(weekHeadline('Nazlı', 0, 'bu hafta', { total: 6, done: 0 }), 'Nazlı için bu hafta bugüne kadar planlanan 6 adımdan henüz tamamlanan yok.');
  assert.equal(weekHeadline('Nazlı', -2, '7 Aralık haftası', { total: 6, done: 0 }), 'Nazlı için 7 Aralık haftası planlanan 6 adımdan tamamlanan olmadı.');
  assert.equal(weekHeadline('Nazlı', -1, 'geçen hafta', { total: 0, done: 0 }), 'Nazlı için geçen hafta planlı adım yok.');
});
test('kıyas: fark yalnız plan eşitken ve artışta', () => {
  assert.deepEqual(weekCompare(0, { total: 20, done: 15 }, { total: 20, done: 12 }), { text: '▲ Geçen haftanın aynı günlerinden 3 adım fazla', up: true });
  // Plan yarıya indi: "5 adım az" demek yanıltır, iki hafta kendi sayısıyla durur
  assert.deepEqual(weekCompare(0, { total: 10, done: 10 }, { total: 20, done: 15 }), { text: "Geçen haftanın aynı günlerinde 20 adımın 15'i tamamlanmıştı", up: false });
  assert.deepEqual(weekCompare(-1, { total: 20, done: 12 }, { total: 20, done: 15 }), { text: "Önceki hafta 20 adımın 15'i tamamlanmıştı", up: false });
  assert.deepEqual(weekCompare(-1, { total: 20, done: 12 }, { total: 9, done: 0 }), { text: 'Önceki hafta 9 adımdan tamamlanan yoktu', up: false });
  assert.equal(weekCompare(0, { total: 5, done: 5 }, { total: 5, done: 5 }).text, 'Geçen haftanın aynı günlerinde de 5 adım tamamlanmıştı');
  assert.equal(weekCompare(0, { total: 5, done: 5 }, { total: 0, done: 0 }), null);
});
test('destek cümlesi ve ekran okuyucu', () => {
  assert.equal(supportText('Diş fırçalama', 5, 2), "\"Diş fırçalama\" bu hafta planlandığı 5 günün 2'sinde tamamlandı. Saatini ya da günlerini değiştirmeyi deneyebilirsin.");
  assert.match(supportText('Çanta', 3, 0), /planlandığı 3 günde henüz tamamlanmadı/);
  assert.equal(stepA11y('Çanta', 7, 6), "Çanta: 7 günün 6'sında tamamlandı");
});
test('bugünün bitmemiş adımı sayılmaz', () => {
  assert.equal(countsForWeek('2026-12-24', '2026-12-24', undefined), false);
  assert.equal(countsForWeek('2026-12-24', '2026-12-24', 'pending'), false);
  assert.equal(countsForWeek('2026-12-24', '2026-12-24', 'approved'), true);
  assert.equal(countsForWeek('2026-12-23', '2026-12-24', undefined), true);
  assert.equal(countsForWeek('2026-12-25', '2026-12-24', undefined), false);
});
