import test from 'node:test';
import assert from 'node:assert/strict';
import { NO_CONSENTS, SENSITIVE_KEYS, afterSensitive, isSensitive, landingStep, mustAsk, toConsents } from '../src/lib/intakeConsentRule.ts';
import { childSteps } from '../src/data/intake.ts';
import { INTAKE_CONSENT, INTAKE_CONSENT_DETAILS, INTAKE_CONSENT_LINK, INTAKE_CONSENT_TEXT, INTAKE_CONSENT_WHY, intakeConsentTitle } from '../src/data/intakeConsent.ts';

const steps = childSteps('Nazlı');
const keyAt = (i) => steps[i]?.key;
const given = { available: true, children: [{ childId: 'c1', version: INTAKE_CONSENT, at: '2026-12-24T10:00:00Z' }] };

test('dokuz soru soru listesinde art arda durur; düzen ve hedef soruları izne bağlı değildir', () => {
  const at = steps.map((s, i) => (isSensitive(s) ? i : -1)).filter((i) => i >= 0);
  assert.equal(at.length, 9);
  assert.equal(SENSITIVE_KEYS.length, 9);
  assert.equal(at[8] - at[0], 8);
  assert.deepEqual(new Set(at.map(keyAt)), new Set(SENSITIVE_KEYS));
  for (const k of ['child_routine', 'child_goals', 'child_interests', 'child_motivators']) assert.ok(!isSensitive({ kind: 'question', key: k }), k);
});
test('izin ne zaman sorulur', () => {
  assert.equal(mustAsk('c1', { available: true, children: [] }, false), true);
  assert.equal(mustAsk('c1', given, true), false);
  assert.equal(mustAsk('c2', given, true), true); // izin çocuk başına
  assert.equal(mustAsk('c1', NO_CONSENTS, true), false); // sunucu kapalı dedi
  assert.equal(mustAsk('c1', undefined, true), true); // durum okunamadı: bayrağa bakılır
  assert.equal(mustAsk('c1', undefined, false), false);
  assert.equal(mustAsk(null, { available: true, children: [] }, true), false); // aile soruları
  assert.equal(mustAsk('c1', { available: false, children: given.children }, false), false);
});
test('izin ekranı tek yerde durur, Atla hedef sorusuna geçer', () => {
  const first = steps.findIndex(isSensitive);
  assert.equal(keyAt(first - 1), 'child_routine');
  assert.equal(keyAt(afterSensitive(steps)), 'child_goals');
  assert.equal(landingStep(steps, first, true), first);
  assert.equal(landingStep(steps, afterSensitive(steps) - 1, true), first); // hedeften geri dönüş
  assert.equal(landingStep(steps, afterSensitive(steps) - 1, false), afterSensitive(steps) - 1); // izin varsa son soruya
  assert.equal(landingStep(steps, first - 1, true), first - 1);
});
test('sunucu yanıtı', () => {
  assert.deepEqual(toConsents(null), NO_CONSENTS);
  assert.deepEqual(toConsents({ available: true, children: [{ child_id: 'c1', version: 'v', at: 't' }, { child_id: 5 }] }), { available: true, children: [{ childId: 'c1', version: 'v', at: 't' }] });
});
// Metin değişirse sürüm de değişir (ortak hukuk/30 bölüm 3)
test('ekran metni', () => {
  assert.equal(INTAKE_CONSENT, 'tanisma-yanitlari-v1');
  assert.equal(intakeConsentTitle('Nazlı'), 'Nazlı için kişisel öneriler');
  assert.ok(INTAKE_CONSENT_WHY.startsWith('İleride kişisel öneriler için çocuğunla ilgili'));
  assert.equal(INTAKE_CONSENT_TEXT.split(INTAKE_CONSENT_LINK).length, 2);
  assert.ok(INTAKE_CONSENT_TEXT.includes('kişisel öneriler için saklanıp kullanılmasına'));
  // 103 karakter: 360–430 genişlikte iki satır olarak ölçüldü (24 Aralık 2026); daha uzunu önizlemede yeniden ölçülür
  for (const t of [INTAKE_CONSENT_WHY, INTAKE_CONSENT_TEXT]) assert.ok(t.length <= 103, `iki satırı aşar: ${t}`);
  const all = INTAKE_CONSENT_DETAILS.map((d) => d.text).join(' ');
  assert.ok(!/geliştir/i.test(INTAKE_CONSENT_TEXT + all)); // tek amaç: kişisel öneriler
  // Açıklama soruların konusunu yazmıyor: uzman sorusu ayrıntıda açıkça yazmak zorunda (hukuk koşulu)
  assert.ok(INTAKE_CONSENT_DETAILS[0].text.includes('bir uzmanla çalışıp çalışmadığı'));
  for (const w of ['dokuz soru', 'henüz kullanmaz', 'tek kişi', 'Uzmanın görmesi için ayrıca', 'Aile › Hesap', 'silinir']) assert.ok(all.includes(w), w);
});
