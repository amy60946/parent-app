import test from 'node:test';
import assert from 'node:assert/strict';
import { historyConsent, MOYO_ACCESS, SHARE_LINK, SHARE_TERM, shareConsent, shareDetails } from '../src/data/clinicTexts.ts';
import { genitive, joinNames } from '../src/lib/tr.ts';

// Metin değişirse onay sürümü de değişir (src/lib/clinic.ts SHARE_CONSENT, ortak hukuk/30)
test('onay cümlesi: kimin, ne için, hangi kayıtlar, kiminle', () => {
  const one = shareConsent("Nazlı'nın", 'Uzm. Psk. Deniz Ak', 'Ak Klinik');
  for (const w of ["Nazlı'nın takibi için", "Takip Bilgileri'ni", 'Uzm. Psk. Deniz Ak ve kliniğiyle', 'açık rıza veriyorum.']) assert.ok(one.includes(w), w);
  assert.ok(one.length <= 115, String(one.length));
  assert.equal(one.split(SHARE_TERM).length, 2);
  assert.equal(one.split(SHARE_LINK).length, 2); // bir kez geçer: ekran cümleyi ondan böler (altı çizili, dokunulur)
  assert.ok(!/ses/i.test(one)); // ses kaydı cümlede değil, tanımda
  assert.ok(shareConsent('', 'D', 'K').startsWith('Çocuğumun takibi için'));
  assert.ok(shareConsent('', '', 'Ak Klinik').includes('Ak Klinik ile paylaşmaya'));
});
test('cümledeki ad doğru ek alır', () => {
  for (const [n, e] of [['Ece', "Ece'nin"], ['Ali', "Ali'nin"], ['Efe', "Efe'nin"], ['Arven', "Arven'in"], ['Can', "Can'ın"], ['Uğur', "Uğur'un"], ['Gül', "Gül'ün"]]) assert.equal(genitive(n), e);
  assert.ok(shareConsent(genitive(joinNames(['Nazlı', 'Arven'])), 'D', '').startsWith("Nazlı ve Arven'in takibi için"));
});
test('ayrıntılı liste kapsamı eksik söylemez', () => {
  const d = shareDetails('Deniz Ak', true);
  const part = (t) => { const x = d.find((y) => y.title === t); return [x?.text, ...(x?.items ?? [])].join(' '); };
  assert.ok(part('Kim görür').includes('klinik sahibi ve görevlendirdiği ekip'));
  for (const w of ['ebeveynlerin adı', 'değişiklik geçmişiyle', '"Yapamam" yanıtları', 'onay ve ret kararların', 'Güneş Taşı sayısı', 'senin eklediğin sesli notlar', 'kendiliğinden ses kaydetmez', '"Bugün olmadı"', 'randevulara', 'paylaşımdan önceki']) assert.ok(part('Uzman görür').includes(w), w);
  for (const w of ['mesajlar (içindeki fotoğraf ve sesler dahil)', 'profil fotoğrafı', 'ödüller', 'oyun kaydı', 'tanışma yanıtların']) assert.ok(part('Uzman görmez').includes(w), w);
  assert.ok(!part('Uzman görmez').includes('sesli not'));
  // Koddan çıkan özellikler (28 Aralık 2026) paylaşım listesinde anılmaz: olmayan bir şey için onay alınmaz
  assert.doesNotMatch(d.map((x) => [x.text, ...(x.items ?? [])].join(' ')).join(' '), /[Tt]akip planı|ders|eğitim|[Pp]rogram/);
  assert.doesNotMatch(historyConsent('Nazlı', 'Deniz Ak'), /[Pp]rogram|[Tt]akip planı/);
  assert.ok(part(SHARE_TERM).includes('Yalnız aşağıda "Uzman görür" altında yazanları kapsar')); // kapalı tanım
  assert.ok(!JSON.stringify(d).includes('sınırlı olma'));
  assert.ok(part('Paylaşımı durdurma').includes('istediğin an'));
  assert.ok(part('Uzman ne yapabilir').includes('değiştiremez'));
});
test('doğrulama cümlesi: davette ikinci yarısı da var, zaten bağlı uzmanda yok', () => {
  const id = (inv) => shareDetails('D', inv).find((x) => x.title === 'Uzmanın kimliği').text;
  assert.ok(id(true).endsWith('davet edenin uzmanın olduğundan emin ol.'));
  assert.ok(id(false).endsWith('doğrulamaz.'));
});

test('Leikki ekibi satırı: amaçlar tam liste, rıza cümlesinden ayrı', () => {
  assert.ok(!/\bgibi\b|vb\.|gerekli durum|açık rıza/.test(MOYO_ACCESS));
  assert.ok(!shareConsent("Nazlı'nın", 'D', 'K').includes('Leikki ekibi'));
  for (const inv of [true, false]) {
    const t = shareDetails('D', inv).find((x) => x.title === 'Leikki ekibi').text;
    for (const w of ['gerekçe yazarak', 'silinemez bir kayda', 'ekibimize gösterilmez', 'rızanın parçası değildir']) assert.ok(t.includes(w), w);
  }
});

test('hukuk/30 §1.1–1.2 v5 örneği ve ekip erişimi', () => {
  assert.equal(shareConsent("Nazlı'nın", 'Uzm. Psk. Ayşe Yılmaz', ''),
    "Nazlı'nın takibi için Takip Bilgileri'ni Uzm. Psk. Ayşe Yılmaz ve kliniğiyle paylaşmaya açık rıza veriyorum.");
  assert.equal(MOYO_ACCESS, 'Leikki ekibi destek, hata giderme, güvenlik ve kanuni yükümlülük için uzmanının sana gönderdiği raporları açabilir; her açılış kayda geçer.');
  const details = shareDetails('Deniz Ak', true);
  assert.doesNotMatch(JSON.stringify(details), /Moyo/);
  assert.match(details.find(x => x.title === 'Leikki ekibi').text, /rapora yazdığı not ekibimize gösterilmez/);
});
