// Adım takvimi testleri (geri bildirim 7 Aralık 2026: tek adım "eklenmedi", takvimde görünmedi). Çalıştırma: npm test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { taskOccursOn, firstOccurrence, dayToShow, scheduleProblem } from '../src/lib/taskSchedule.ts';

// Kullanıcının denemesi: başlangıç 6 Aralık 2026 (Pazar), son 31 Ocak 2027, her Cumartesi (6)
const saturdays = { startDate: '2026-12-06', recurring: true, repeatKind: 'weekly', repeatDays: [6], endDate: '2027-01-31' };

test('her Cumartesi: yalnız aralıktaki Cumartesiler', () => {
  const days = [];
  for (let d = new Date(2026, 11, 1); d <= new Date(2027, 1, 7); d.setDate(d.getDate() + 1)) {
    const iso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    if (taskOccursOn(saturdays, iso)) days.push(iso);
  }
  assert.deepEqual(days, ['2026-12-12', '2026-12-19', '2026-12-26', '2027-01-02', '2027-01-09', '2027-01-16', '2027-01-23', '2027-01-30']);
});

test('kaydettikten sonra Rutinler bugüne değil adımın ilk gününe açılır', () => {
  assert.equal(taskOccursOn(saturdays, '2026-12-07'), false); // bugün (Pazartesi): eskiden burada açılıp "eklenmedi" sanılıyordu
  assert.equal(dayToShow(saturdays, '2026-12-07'), '2026-12-12');
  assert.equal(firstOccurrence(saturdays, '2027-02-01'), undefined);
  // Geçmişte kalan tek seferlik adım: başlangıç günü
  assert.equal(dayToShow({ startDate: '2026-12-01', recurring: false, repeatKind: 'daily', repeatDays: [] }, '2026-12-07'), '2026-12-01');
  assert.equal(dayToShow({ startDate: '2026-12-09', recurring: false, repeatKind: 'daily', repeatDays: [] }, '2026-12-07'), '2026-12-09');
  assert.equal(dayToShow({ startDate: '2026-12-01', endDate: '2026-12-07', recurring: true, repeatKind: 'weekly', repeatDays: [6] }, '2026-12-27'), '2026-12-05'); // hepsi geçmişte: gerçekten düştüğü gün
});

test('iOS çarkında yıl ilerlemedi: 31 Ocak 2026 sessizce kaydedilmez, iki tarih yılıyla yazılır', () => {
  assert.equal(scheduleProblem(saturdays), null);
  const p = scheduleProblem({ ...saturdays, endDate: '2026-01-31' });
  assert.ok(p);
  assert.match(p.message, /6 Aralık 2026/);
  assert.match(p.message, /31 Ocak 2026/);
});

test('günü seçilmemiş ya da aralığa hiç düşmeyen tekrar reddedilir', () => {
  assert.equal(scheduleProblem({ ...saturdays, repeatDays: [] }).title, 'Haftanın en az bir gününü seç');
  // 6–11 Aralık arasında Cumartesi yok
  assert.equal(scheduleProblem({ ...saturdays, endDate: '2026-12-11' }).title, 'Adım hiçbir güne düşmüyor');
  // Tek seferlik adımda son tarih yok sayılır (formda gizli)
  assert.equal(scheduleProblem({ startDate: '2026-12-06', recurring: false, repeatKind: 'daily', repeatDays: [], endDate: '2026-01-01' }), null);
});

test('aylık: 31 olmayan ayda son gün', () => {
  const m = { startDate: '2027-01-01', recurring: true, repeatKind: 'monthly', repeatDays: [31] };
  assert.equal(taskOccursOn(m, '2027-02-28'), true);
  assert.equal(taskOccursOn(m, '2027-02-27'), false);
});
