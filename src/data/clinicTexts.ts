// Uzman paylaşımı metinleri (ortak/sozlesme/hukuk_notlari.md 3B, 3E–3F). Metin değişirse onay sürümü de değişir.
// Ekranda kısa satır + i; tam metin i'de (kullanıcı kararı 26 Ekim 2026: uzun açıklamalar i'de).

// uzman-paylasim-v2 (24 Aralık 2026): SHARE_WARNING + shareFacts + shareConsent + SCOPE_FULL birlikte
export const SHARE_WARNING = 'Moyo uzmanların kimliğini ve mesleki belgelerini doğrulamaz. Çocuğunun bilgilerini paylaşmadan önce bu uzmanı gerçek hayatta tanıdığından ve davetin ondan geldiğinden emin ol. Emin değilsen paylaşma; uzmanını bildiğin bir yoldan arayıp sor. Paylaşımı istediğin an Uzmanım bölümünden durdurabilirsin.';
export const SHARE_WARNING_SHORT = 'Uzmanlar doğrulanmaz. Tanımadığın biriyle paylaşma.';

// uzman-gecis-v1
export const historyConsent = (children: string, clinician: string) =>
  `Çocuğum ${children} için daha önce çalıştığım uzman(lar)ın Moyo Uzman'a girdiği notların, hedeflerin, haftalık değerlendirmelerin, rutin ve adım önerilerinin, aile programının ve benim uygulama kayıtlarımın, takibin kesintisiz sürmesi amacıyla yeni uzmanım ${clinician} ile yalnız okunur olarak paylaşılmasına açık rıza veriyorum. Önceki uzmanın adı ve bilgileri yeni uzmana gösterilmez. Bu izni Uzmanım bölümünden istediğim an geri alabilirim; geri aldığımda erişim hemen sona erer.`;

// Uzmanla paylaşımın onay cümlesi (ortak hukuk/30 §1.2, uzman-paylasim-v2): ekranda her zaman açık ve tam durur, düğme bu cümlenin onayıdır
// (names: joinNames ile birleşik; birden çok çocukta many)
export const shareConsent = (names: string, many: boolean, clinician: string) =>
  `${many ? 'Çocuklarım' : 'Çocuğum'} ${names ? `${names} ` : ''}ile ilgili şu kayıtların, takibini yapabilmesi için ${clinician} ve kliniğinde bu paylaşımı görmeye yetkili kişilerle (klinik sahibi ve onun görevlendirdiği ekip üyeleri) yalnız okunur olarak paylaşılmasına açık rıza veriyorum: profil bilgileri ve ailedeki ebeveynlerin adı; rutinler, adımlar, atamalar ve adımların durum geçmişi; "Yaptım" ve "Yapamam" yanıtları ("Yapamam" nedeni dahil); onay ve ret kararlarım (verdiğim Güneş Taşı sayısı dahil), adıma eklediğim not ve motivasyon yanıtım; davranış kayıtları (eklediysem ses kaydı dahil), bildirdiğim davranış olayları ve "Bugün olmadı" işaretlerim; randevu yanıtlarım; takip planında uyguladığım günler, zorluk, engel ve notlarım; uzmanımın önerdiği derslerde uyguladığım günler; önerilere verdiğim kararlar. Paylaşımdan önceki rutin ve davranış geçmişi de görünür. Mesajlarımız (içindeki fotoğraf ve sesler dahil), İnci hareketleri, Güneş Taşı bakiyesi ve harcamaları, ödüller, oyun kaydı, tanışma yanıtlarım ve kendi seçtiğim dersler paylaşılmaz. Paylaşımı Uzmanım bölümünden istediğim an durdurabilirim; durdurduğumda erişim hemen sona erer.`;

// Onaydan önceki kısa bilgi (hukuk/30 §1.1)
export const shareFacts = (clinician: string): [string, string][] => [
  ['Veri sorumlusu ve hakların', "Aydınlatma Metni'nde."],
  ['Ne için', `${clinician} çocuğunun takibini yapabilsin diye.`],
  ['Kim görür', `${clinician}, kliniğin sahibi ve sahibin bu paylaşımı atadığı ekip üyeleri. Kayıtları yalnız okurlar, değiştiremezler.`],
  ['Ne paylaşılır', 'Aşağıdaki onay cümlesinde yazan kayıtlar.'],
  ['Ne kadar', 'Sen durdurana kadar. Uzmanım bölümünden istediğin an durdurursun; erişim hemen biter.'],
];

// Uzmanın gördükleri (i'de); onay cümlesiyle aynı kapsam. Moyo Mercek yeni bir alan okuyacaksa önce bu liste ve yasal metin değişir, sonra kod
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
  '• İnci hareketleri, Güneş Taşı bakiyesi ve harcamaları, ödüller; oyun kaydı',
  '• Tanışma yanıtların; kendi seçtiğin dersler',
  '',
  'Uzman kayıtları yalnız okur ve sana rutin önerebilir; eklemek senin kararındır. Paylaşımı istediğin an Uzmanım bölümünden durdurabilirsin; erişim hemen biter.',
].join('\n');

// Uzman bağla › "Hayır, kodum yok": ebeveyn uzmanına ClinicApp'i anlatır (paylaşım metni; kişisel veri içermez)
export const TELL_CLINICIAN = 'Merhaba, çocuğumun günlük rutinlerini ve sorumluluklarını Moyo ile takip ediyorum. Uzman uygulaması Moyo Mercek ile (yalnız benim onayımla) ilerlemesini görebilir, eve program ve rutin önerisi gönderebilirsiniz. Klinik hesabınızı açınca bana bir davet kodu gönderebilir misiniz?';

// Uzmandan ayırma / uzmanı kaldırma (ortak akislar.md 5, 8: revoke_clinic_link): uzman yeni veriyi göremez, aldığı notlar onda kalır
export const unlinkText = (child: string, clinician: string) =>
  `${clinician}, ${child} için yeni rutinleri ve davranış kayıtlarını artık göremez. Daha önce aldığı notlar uzmanda kalır. İstersen sonra yeni bir kodla yeniden paylaşabilirsin.`;
export const removeText = (clinician: string) =>
  `${clinician} ile bütün çocuklarının paylaşımı durur; uzman yeni verileri göremez ve sana rutin önerisi gönderemez. Daha önce aldığı notlar uzmanda kalır.`;
