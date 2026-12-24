import test from 'node:test';
import assert from 'node:assert/strict';
import { SCOPE_FULL, SCOPE_SHORT, SHARE_STOP, shareConsent } from '../src/data/clinicTexts.ts';

// Metin değişirse onay sürümü de değişir (src/lib/clinic.ts SHARE_CONSENT, ortak hukuk/30)
test('onay cümlesi: çocuk adı, uzman ve amaç', () => {
  const one = shareConsent('Nazlı', false, 'Uzm. Psk. Deniz Ak');
  assert.ok(one.startsWith('Çocuğum Nazlı ile ilgili aşağıdaki kayıtların, takibini yapabilmesi için Uzm. Psk. Deniz Ak ve kliniğindeki'));
  assert.ok(one.endsWith('açık rıza veriyorum.'));
  assert.ok(shareConsent('Nazlı ve Arven', true, 'D').startsWith('Çocuklarım Nazlı ve Arven ile ilgili'));
  assert.ok(shareConsent('', false, 'D').startsWith('Çocuğum ile ilgili'));
});
test('ekranda açık duran kısa liste kapsamı eksik söylemez', () => {
  const sees = SCOPE_SHORT.sees.join(' ');
  for (const w of ['ebeveynlerin adı', 'değişiklik geçmişi', '"Yapamam" yanıtları', 'Onayların ve retlerin, notların', 'Güneş Taşı sayısı', 'ses kaydı dahil', '"Bugün olmadı"', 'Randevu', 'takip planı', 'Paylaşımdan önceki']) assert.ok(sees.includes(w), w);
  const hidden = SCOPE_SHORT.hidden.join(' ');
  for (const w of ['Mesajlar (içindeki fotoğraf ve sesler dahil)', 'profil fotoğrafı', 'Ödüller', 'Oyun kaydı', 'tanışma yanıtların']) assert.ok(hidden.includes(w), w);
  assert.ok(SHARE_STOP.includes('istediğin an'));
});
test('ses kaydı paylaşılanlarda, mesajlardaki ses paylaşılmayanlarda', () => {
  const [on, off] = SCOPE_FULL.split('Paylaşılmaz:');
  assert.ok(on.includes('eklediysen ses kaydı dahil'));
  assert.ok(off.includes('mesajlardaki fotoğraf ve sesler') && !off.includes('ses kaydı'));
});
