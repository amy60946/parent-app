import test from 'node:test';
import assert from 'node:assert/strict';
import { SCOPE_FULL, shareConsent, shareFacts } from '../src/data/clinicTexts.ts';

// Metin değişirse onay sürümü de değişir (src/lib/clinic.ts SHARE_CONSENT, ortak hukuk/30)
test('onay cümlesi: çocuk adı, uzman ve kapsam', () => {
  const one = shareConsent('Nazlı', false, 'Uzm. Psk. Deniz Ak');
  assert.ok(one.startsWith('Çocuğum Nazlı ile ilgili şu kayıtların, takibini yapabilmesi için Uzm. Psk. Deniz Ak ve kliniğinde'));
  assert.ok(shareConsent('Nazlı ve Arven', true, 'D').startsWith('Çocuklarım Nazlı ve Arven ile ilgili'));
  assert.ok(shareConsent('', false, 'D').startsWith('Çocuğum ile ilgili'));
  for (const w of ['açık rıza veriyorum', 'eklediysem ses kaydı dahil', 'içindeki fotoğraf ve sesler dahil', 'ailedeki ebeveynlerin adı', 'adıma eklediğim not', '"Bugün olmadı" işaretlerim', 'zorluk, engel ve notlarım', 'istediğim an durdurabilirim']) assert.ok(one.includes(w), w);
});
test('ses kaydı paylaşılanlarda, mesajlardaki ses paylaşılmayanlarda', () => {
  const [on, off] = SCOPE_FULL.split('Paylaşılmaz:');
  assert.ok(on.includes('eklediysen ses kaydı dahil'));
  assert.ok(off.includes('mesajlardaki fotoğraf ve sesler') && !off.includes('ses kaydı'));
  assert.equal(shareFacts('D').length, 5);
});
