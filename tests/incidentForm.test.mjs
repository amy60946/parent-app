import test from 'node:test';
import assert from 'node:assert/strict';
import { changedMeanwhile, choiceOk, countProblem, incidentLines, maybeSaved, minutesLabel, minutesProblem, minutesText } from '../src/lib/incidentForm.ts';

const row = (x) => ({ id: '1', childId: 'c', behaviorId: 'b', title: 'Ağlama', occurredAt: '2026-12-28T10:00:00Z', count: null, durationMin: null, before: '', after: '', strategy: '', response: null, reporter: '', ...x });

test('sayı ve süre sınırları sunucuyla aynı', () => {
  assert.equal(countProblem(''), ''); assert.equal(countProblem('1'), ''); assert.equal(countProblem('1000'), '');
  assert.ok(countProblem('0')); assert.ok(countProblem('1001'));
  assert.equal(minutesProblem('0'), ''); assert.equal(minutesProblem('1440'), ''); assert.ok(minutesProblem('1441'));
});
test('sayı birden büyükse süre tek olay için sorulur', () => {
  assert.match(minutesLabel('3', true), /Her biri/);
  for (const [c, a] of [['1', true], ['', true], ['3', false]]) assert.match(minutesLabel(c, a), /Ne kadar sürdü/);
});
test('listeden kalkan seçim ve gizli yazı sayılmaz', () => {
  assert.equal(choiceOk(['A'], 'A', '', 'Diğer'), true); assert.equal(choiceOk(['A'], 'B', 'yazı', 'Diğer'), false);
  assert.equal(choiceOk(['A'], 'Diğer', ' ', 'Diğer'), false); assert.equal(choiceOk([], null, 'yazı', 'Diğer'), true);
});
test('uzman form açıkken değiştirdiyse ilgili adıma dönülür', () => {
  assert.equal(changedMeanwhile('behavior_not_found'), 'behavior');
  for (const m of ['count_required', 'abc_required', 'duration_required', 'antecedent_choice_invalid']) assert.equal(changedMeanwhile(m), 'fields');
  assert.equal(changedMeanwhile('Network request failed'), null);
});
test('bilerek verilen ret kaydedilmiş olamaz, bağlantı hatası olabilir', () => {
  assert.equal(maybeSaved('date_out_of_range'), false); assert.equal(maybeSaved('link_not_found'), false);
  assert.equal(maybeSaved('TypeError: Failed to fetch'), true); assert.equal(maybeSaved(''), true);
});
test('geçmiş satırı iki kayıt türünü de yazar, eski kayıt da okunur', () => {
  assert.deepEqual(incidentLines(row({ count: 3, durationMin: 15 })), ['3 kez, 15 dakika']);
  assert.deepEqual(incidentLines(row({ count: 1, durationMin: 90 })), ['1 kez, 1 saat 30 dakika']);
  assert.deepEqual(incidentLines(row({ durationMin: 0, before: 'Ekran kapandı', after: 'Sarıldık', strategy: 'Mola', response: 4 })),
    ['1 dakikadan kısa', 'Önce: Ekran kapandı', 'Sonra: Sarıldık', 'Denenen: Mola', 'Çocuğun tepkisi: İyi']);
  assert.deepEqual(incidentLines(row({})), []); assert.equal(minutesText(120), '2 saat');
});
