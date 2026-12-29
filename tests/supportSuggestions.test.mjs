import test from 'node:test';
import assert from 'node:assert/strict';
import { showSuggestions, toSuggestions } from '../src/lib/supportSuggestionsRule.ts';

test('işlev yokken ya da metin yayımlanmamışken satır görünmez', () => {
  assert.equal(showSuggestions(undefined), false);
  assert.equal(showSuggestions(toSuggestions(null)), false);
  assert.equal(showSuggestions(toSuggestions({ available: false, on: true, other_off: true })), false);
});
test('metin yayındayken görünür; kapatılmış ayar metin kapansa da görünür', () => {
  assert.equal(showSuggestions(toSuggestions({ available: true, on: true })), true);
  assert.equal(showSuggestions(toSuggestions({ available: false, on: false })), true);
});
test('öteki ebeveynin kapatması ayrı okunur', () => {
  assert.deepEqual(toSuggestions({ available: true, on: true, other_off: true }), { available: true, on: true, otherOff: true });
});
