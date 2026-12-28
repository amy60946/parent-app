import test from 'node:test';
import assert from 'node:assert/strict';
import { changedFields, sharedDifficulty, pearls } from '../src/lib/taskForm.ts';

const f = { title: 'Diş', description: '', startDate: '2026-12-01', recurring: true, repeatKind: 'weekly', repeatDays: [1], endDate: undefined, reminder: '19:00', dayPart: 'evening', requiresReview: true };

test('yalnız değişen alan gider; hiçbir şey değişmediyse boş', () => {
  assert.deepEqual(changedFields(f, { ...f, repeatDays: [1] }), {});
  assert.deepEqual(changedFields(f, { ...f, title: 'Diş fırçala' }), { title: 'Diş fırçala' });
});
test('silinen saat ve son tarih anahtarıyla gider (sunucuda da silinsin)', () => {
  const p = changedFields(f, { ...f, reminder: undefined });
  assert.ok('reminder' in p); assert.equal(p.reminder, undefined); assert.deepEqual(Object.keys(p), ['reminder']);
  const q = changedFields({ ...f, endDate: '2027-01-01' }, f); assert.ok('endDate' in q); assert.equal(q.endDate, undefined);
});
test('tekrar düzeni bütün gider: gün listesi tek başına gönderilmez', () => {
  assert.deepEqual(Object.keys(changedFields(f, { ...f, repeatDays: [1, 3] })).sort(), ['endDate', 'recurring', 'repeatDays', 'repeatKind', 'startDate']);
});
test('farklı zorlukta şablonlar: ortak zorluk yok, her biri kendi incisiyle', () => {
  assert.equal(sharedDifficulty([{ difficulty: 'easy' }, { difficulty: 'easy' }]), 'easy');
  assert.equal(sharedDifficulty([{ difficulty: 'easy' }, { difficulty: 'hard' }]), undefined);
  assert.equal(sharedDifficulty([]), undefined);
  assert.equal(pearls('', 7, 20), 7); assert.equal(pearls('', undefined, 20), 0);
  assert.equal(pearls('5', 7, 20), 5); assert.equal(pearls('99', 7, 20), 20); assert.equal(pearls('0', 7, 20), 0);
});
