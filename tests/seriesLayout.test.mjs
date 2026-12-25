import test from 'node:test';
import assert from 'node:assert/strict';
import { isColumns, labelWeeks, phaseLabels, textWidth } from '../src/lib/seriesLayout.ts';

test('hedef davranış sütun, rutin yüzdesi çizgi', () => {
  const v = [1, 2];
  for (const kind of ['frequency', 'abc', 'duration']) assert.equal(isColumns([{ kind, values: v }]), true);
  assert.equal(isColumns([{ kind: 'rate', values: v }]), false);
  assert.equal(isColumns([]), false);
});

test('değerler sığmazsa yalnız en yüksek ve son', () => {
  assert.deepEqual(labelWeeks([3, 9, null, 0, 4], 10, 30), [0, 1, 4]);
  assert.deepEqual(labelWeeks([3, 9, null, 0, 4], 28, 24), [1, 4]);
  assert.deepEqual(labelWeeks([3, 4, 9], 28, 24), [2]);
  assert.deepEqual(labelWeeks([0, null], 28, 24), []);
});

test('müdahale adı sağa sığmazsa sola tam yazılır', () => {
  const name = 'Önceden uyarı ve zamanlayıcı';
  const [p] = phaseLabels([260], [name], 0, 320);
  assert.deepEqual(p, { text: name, side: 'left', row: 0, cut: false });
  assert.equal(phaseLabels([40], [name], 0, 320)[0].side, 'right');
});

test('hiçbir yana sığmayan ad kısalır ve işaretlenir, sınırı aşmaz', () => {
  const [p] = phaseLabels([150], ['Önceden uyarı ve zamanlayıcı · Seçenek sunma ve sıra kartı'], 0, 320);
  assert.equal(p.cut, true);
  assert.ok(p.text.endsWith('…') && 154 + textWidth(p.text, 12) <= 320);
});

test('birden çok ad ayrı satırlarda', () => {
  const rows = (xs) => phaseLabels(xs, ['Uyarı', 'Zamanlayıcı', 'Sıra kartı'], 0, 320).map((p) => p.row);
  assert.deepEqual(rows([60, 90, 120]), [0, 1, 2]);
  assert.deepEqual(rows([240, 270, 300]), [2, 1, 0]);
});
