import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fromISO, toISO } from '../src/dates.ts';

test('İstanbul’da gece yarısı tarih alanında önceki güne kaymaz', () => {
  const previous = process.env.TZ;
  try {
    process.env.TZ = 'Europe/Istanbul';
    assert.equal(toISO(fromISO('2026-01-01')), '2026-01-01');
    assert.equal(toISO(new Date('2026-06-30T21:00:00Z')), '2026-07-01');
  } finally {
    if (previous === undefined) delete process.env.TZ;
    else process.env.TZ = previous;
  }
});
