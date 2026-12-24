// Uzman paylaşımı metinleri (ortak/sozlesme/hukuk_notlari.md 3B, 3E–3F). Metin değişirse onay sürümü de değişir.
// Ekranda kısa satır + i; tam metin i'de (kullanıcı kararı 26 Ekim 2026: uzun açıklamalar i'de).

// Veli kutusunun altındaki tek satır (Kullanım Koşulları 6.2 ile aynı bilgi; ayrı uyarı kutusu 24 Aralık 2026'da kalktı)
// Davette ikinci yarısı da görünür; zaten bağlı uzmana başka çocuk eklerken davet yok, yalnız ilk yarısı
export const clinicianUnverified = (invited: boolean) =>
  `Moyo uzmanın kimliğini ve mesleki yetkisini doğrulamaz${invited ? '; davet edenin uzmanın olduğundan emin ol' : ''}.`;

// uzman-gecis-v1
export const historyConsent = (children: string, clinician: string) =>
  `Çocuğum ${children} için daha önce çalıştığım uzman(lar)ın Moyo Uzman'a girdiği notların, hedeflerin, haftalık değerlendirmelerin, rutin ve adım önerilerinin, aile programının ve benim uygulama kayıtlarımın, takibin kesintisiz sürmesi amacıyla yeni uzmanım ${clinician} ile yalnız okunur olarak paylaşılmasına açık rıza veriyorum. Önceki uzmanın adı ve bilgileri yeni uzmana gösterilmez. Bu izni Uzmanım bölümünden istediğim an geri alabilirim; geri aldığımda erişim hemen sona erer.`;

// Uzmanla paylaşımın onayı (ortak hukuk/30 §1.2, uzman-paylasim-v2 = shareConsent + SCOPE_SHORT + SHARE_STOP + SCOPE_FULL birlikte).
// Cümle ve kısa liste ekranda her zaman açık durur, düğme bunların onayıdır; ayrıntılı liste dokununca açılır.
// (names: joinNames ile birleşik; birden çok çocukta many)
export const shareConsent = (names: string, many: boolean, clinician: string) =>
  `${many ? 'Çocuklarım' : 'Çocuğum'} ${names ? `${names} ` : ''}ile ilgili aşağıdaki kayıtların, takibini yapabilmesi için ${clinician} ve kliniğindeki yetkili kişilerle (klinik sahibi ve görevlendirdiği ekip) paylaşılmasına açık rıza veriyorum.`;
export const SCOPE_SHORT = {
  sees: [
    'Profil bilgileri (ad, simge, yaş grubu; girdiysen doğum günü ve cinsiyet) ve ailedeki ebeveynlerin adı',
    'Rutinler ve adımlar, durumları ve değişiklik geçmişi',
    'Çocuğunun "Yaptım" ve "Yapamam" yanıtları (seçtiyse nedeni dahil)',
    'Onayların ve retlerin, notların, verdiğin Güneş Taşı sayısı, motivasyon yanıtın',
    'Davranış kayıtları (eklediysen ses kaydı dahil), bildirdiğin olaylar, "Bugün olmadı" işaretleri',
    'Randevu, takip planı, ders ve öneri yanıtların',
    'Paylaşımdan önceki rutin ve davranış kayıtları',
  ],
  hidden: [
    'Mesajlar (içindeki fotoğraf ve sesler dahil)',
    'Çocuğunun profil fotoğrafı',
    'Ödüller, İnci, Güneş Taşı bakiyesi ve harcamaları',
    'Oyun kaydı, tanışma yanıtların, kendi seçtiğin dersler',
  ],
};
export const SHARE_STOP = 'Uzman bu kayıtları değiştiremez; sana öneri, takip planı, randevu ve rapor gönderebilir. Önerileri eklemek senin kararın. Paylaşımı istediğin an Uzmanım bölümünden durdurabilirsin; erişim hemen biter, uzmanın kendi notları onda kalır.';

// Ayrıntılı liste (dokununca açılır); kısa listeyle aynı kapsam. Moyo Mercek yeni bir alan okuyacaksa önce bu liste ve yasal metin değişir, sonra kod
export const SCOPE_FULL = [
  'Paylaşılır:',
  '• Çocuğun profil bilgileri (ad ya da takma ad, simge, yaş grubu; girdiysen doğum günü ve cinsiyet) ve ailedeki ebeveynlerin adı',
  '• Rutinler, adımlar ve atamalar; adımların durumu ve saati, değişiklik geçmişiyle (geri alma ve "Tekrar dene" dahil)',
  '• "Yaptım" ve "Yapamam" yanıtları, "Yapamam" nedeni (çocuk seçtiyse)',
  '• Onay ve ret kararların (verdiğin Güneş Taşı sayısı dahil), adıma eklediğin not ve "Motive etmek ne kadar zordu?" yanıtın',
  '• Davranış kayıtları (eklediysen ses kaydı dahil); uzmanının istediği hedef davranışlar için bildirdiğin olaylar ve "Bugün olmadı" işaretlerin',
  '• Randevulara verdiğin yanıt ve notun',
  '• Takip planında uyguladığın günler, zorluk, engel ve notların; uzmanının önerdiği derslerde uyguladığın günler',
  '• Uzmanının rutin ve adım önerilerine verdiğin kararlar',
  '• Paylaşımdan önceki rutin ve davranış geçmişi',
  '',
  'Paylaşılmaz:',
  '• Mesajlar, mesajlardaki fotoğraf ve sesler',
  '• Çocuğunun profil fotoğrafı',
  '• İnci hareketleri, Güneş Taşı bakiyesi ve harcamaları, ödüller; oyun kaydı',
  '• Tanışma yanıtların; kendi seçtiğin dersler',
].join('\n');

// Uzman bağla › "Hayır, kodum yok": ebeveyn uzmanına ClinicApp'i anlatır (paylaşım metni; kişisel veri içermez)
export const TELL_CLINICIAN = 'Merhaba, çocuğumun günlük rutinlerini ve sorumluluklarını Moyo ile takip ediyorum. Uzman uygulaması Moyo Mercek ile (yalnız benim onayımla) ilerlemesini görebilir, eve program ve rutin önerisi gönderebilirsiniz. Klinik hesabınızı açınca bana bir davet kodu gönderebilir misiniz?';

// Uzmandan ayırma / uzmanı kaldırma (ortak akislar.md 5, 8: revoke_clinic_link): uzman yeni veriyi göremez, aldığı notlar onda kalır
export const unlinkText = (child: string, clinician: string) =>
  `${clinician}, ${child} ile ilgili kayıtları artık göremez. Kendi aldığı notlar uzmanda kalır. İstersen sonra yeniden paylaşabilirsin.`;
export const removeText = (clinician: string) =>
  `${clinician} ile bütün çocuklarının paylaşımı durur; uzman kayıtlarını göremez ve sana rutin önerisi gönderemez. Kendi aldığı notlar uzmanda kalır.`;
