import test from 'node:test';
import assert from 'node:assert/strict';
import { pickerStart } from '../src/lib/pickerDate.ts';

test('sınırın dışındaki gün sınıra çekilir', () => {
  const min = new Date(2027, 0, 10), max = new Date(2027, 1, 1);
  assert.equal(pickerStart(new Date(2026, 11, 27), { min }).getTime(), min.getTime());
  assert.equal(pickerStart(new Date(2027, 5, 1), { min, max }).getTime(), max.getTime());
});
test('dakika adımına yuvarlanır, saat değişmez', () => {
  const t = (h, m) => { const d = pickerStart(new Date(2026, 11, 27, h, m), { minuteStep: 15 }); return `${d.getHours()}:${d.getMinutes()}`; };
  assert.equal(t(14, 10), '14:15'); assert.equal(t(14, 5), '14:0'); assert.equal(t(23, 58), '23:45');
});
test('sınır yoksa değer aynı', () => { const d = new Date(2026, 1, 3, 4, 7); assert.equal(pickerStart(d).getTime(), d.getTime()); });
