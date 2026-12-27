import test from 'node:test';
import assert from 'node:assert/strict';
import { answeredParts, coveredBySignup, readSignupMark, signupMark } from '../src/lib/consentRules.ts';

const at = Date.parse('2026-12-27T10:00:00Z');
test('kayıttan sonra yayımlanan metin kişinin adına onaylanmaz', () => {
  const pending = [{ key: 'a', published_at: '2026-12-01T00:00:00Z' }, { key: 'b', published_at: '2026-12-28T00:00:00Z' }, { key: 'c', published_at: null }];
  assert.deepEqual(coveredBySignup(pending, ['a', 'b'], at).map((d) => d.key), ['a']);
});
test('kayıt onayı e-posta ve zamanla saklanır; eski biçim okunur', () => {
  assert.deepEqual(readSignupMark(signupMark(' Ayse@Ornek.com ', at), 1), { email: 'ayse@ornek.com', at });
  assert.deepEqual(readSignupMark('ayse@ornek.com', 5), { email: 'ayse@ornek.com', at: 5 });
  assert.equal(readSignupMark(null, 5), null);
});
test('tanıma cümleleri aile sorusu sayılmaz', () => {
  assert.deepEqual(answeredParts([{ child_id: null, question_key: 'relate_reminding' }]), { family: false, children: [] });
  assert.deepEqual(answeredParts([{ child_id: null, question_key: 'main_goal' }, { child_id: 'x', question_key: 'child_goals' }, { child_id: 'x', question_key: 'child_routine' }]), { family: true, children: ['x'] });
});
