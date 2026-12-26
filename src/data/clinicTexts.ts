// Uzman paylaşımı metinleri (ortak/sozlesme/hukuk_notlari.md 3B, 3E–3F). Metin değişirse onay sürümü de değişir.
// Ekranda kısa satır + i; tam metin i'de (kullanıcı kararı 26 Ekim 2026: uzun açıklamalar i'de).

// uzman-gecis-v1
export const historyConsent = (children: string, clinician: string) =>
  `Çocuğum ${children} için daha önce çalıştığım uzman(lar)ın Moyo Uzman'a girdiği notların, hedeflerin, haftalık değerlendirmelerin, rutin ve adım önerilerinin, aile programının ve benim uygulama kayıtlarımın, takibin kesintisiz sürmesi amacıyla yeni uzmanım ${clinician} ile yalnız okunur olarak paylaşılmasına açık rıza veriyorum. Önceki uzmanın adı ve bilgileri yeni uzmana gösterilmez. Bu izni Uzmanım bölümünden istediğim an geri alabilirim; geri aldığımda erişim hemen sona erer.`;

// Uzmanla paylaşımın onayı (ortak hukuk/30 §1.2, uzman-paylasim-v3 = shareConsent + shareDetails birlikte).
// Ekranda yalnız cümle durur: ne için, hangi bilgiler (tanımlı terim), kiminle (KVKK md. 3/1-a). Cümledeki altı çizili
// "açık rıza"ya (SHARE_LINK) dokununca tanım açılır, onay kutusundan önce (Oguz, 24 Aralık 2026). Tanım KAPALI listedir:
// "bunlarla sınırlı olmamak üzere" yazılmaz (Kurul 20.05.2020, 2020/404: kapsam muğlak kalır, açık rıza geçersiz). Yeni bir kayıt türü
// eklenirse liste ve sürüm değişir, onay yeniden alınır.
// childs: tamlayan ekli ad(lar), ör. "Nazlı'nın" (lib/tr genitive); çocuk seçilmediyse boş. clinic: uzman adı yoksa kliniğin adı
export const SHARE_TERM = 'Takip Bilgileri';
export const SHARE_LINK = 'açık rıza';
export const shareConsent = (childs: string, clinician: string, clinic: string) =>
  `${childs || 'Çocuğumun'} takibi için ${SHARE_TERM}'ni ${clinician ? `${clinician} ve kliniğiyle` : `${clinic || 'uzmanım'} ile`} paylaşmaya ${SHARE_LINK} veriyorum.`;

// Terimin tanımı ve ayrıntılar (dokununca açılır). Moyo Mercek yeni bir alan okuyacaksa önce bu liste ve yasal metin değişir, sonra kod.
// invited: davetle gelindi (zaten bağlı uzmana başka çocuk eklerken davet yok)
export type ShareDetail = { title: string; text?: string; items?: string[] };
export const shareDetails = (clinician: string, invited: boolean): ShareDetail[] => [
  { title: SHARE_TERM, text: 'Çocuğunun takibi için uzmanla paylaşılan bilgilerdir. Yalnız aşağıda "Uzman görür" altında yazanları kapsar.' },
  { title: 'Kim görür', text: `${clinician} ve kliniğindeki yetkili kişiler (klinik sahibi ve görevlendirdiği ekip).` },
  { title: 'Uzman görür', items: [
    'Çocuğun profil bilgileri (ad ya da takma ad, simge, yaş grubu; girdiysen doğum günü ve cinsiyet) ve ailedeki ebeveynlerin adı',
    'Rutinler, adımlar ve atamalar; adımların durumu ve saati, değişiklik geçmişiyle (geri alma ve "Tekrar dene" dahil)',
    '"Yaptım" ve "Yapamam" yanıtları, "Yapamam" nedeni (çocuk seçtiyse)',
    'Onay ve ret kararların (verdiğin Güneş Taşı sayısı dahil), adıma eklediğin not ve "Motive etmek ne kadar zordu?" yanıtın',
    'Davranış kayıtları; uzmanının istediği hedef davranışlar için bildirdiğin olaylar ve "Bugün olmadı" işaretlerin',
    'Davranış kaydına senin eklediğin sesli notlar. Moyo kendiliğinden ses kaydetmez; mikrofon yalnız sen kayda bastığında açılır.',
    'Randevulara verdiğin yanıt ve notun',
    'Takip planında uyguladığın günler, zorluk, engel ve notların; uzmanının önerdiği derslerde uyguladığın günler',
    'Uzmanının rutin ve adım önerilerine verdiğin kararlar',
    'Paylaşımdan önceki rutin ve davranış geçmişi',
  ] },
  { title: 'Uzman görmez', items: [
    'Mesajlar, mesajlardaki fotoğraf ve sesler',
    'Çocuğunun profil fotoğrafı',
    'İnci hareketleri, Güneş Taşı bakiyesi ve harcamaları, ödüller; oyun kaydı',
    'Tanışma yanıtların; kendi seçtiğin dersler',
  ] },
  { title: 'Uzman ne yapabilir', text: 'Bu kayıtları değiştiremez; sana öneri, takip planı, randevu ve rapor gönderebilir. Önerileri eklemek senin kararın.' },
  { title: 'Paylaşımı durdurma', text: 'İstediğin an Uzmanım bölümünden durdurabilirsin; erişim hemen biter, uzmanın kendi notları onda kalır.' },
  { title: 'Uzmanın kimliği', text: `Moyo uzmanın kimliğini ve mesleki yetkisini doğrulamaz${invited ? '; davet edenin uzmanın olduğundan emin ol' : ''}.` },
  { title: 'Moyo ekibi', text: 'Uzmanının sana gönderdiği raporların senin kayıtlarından üretilen kısmını (sayılar, tablolar ve grafikler) en yetkili ekip üyemiz; senin ya da uzmanının destek talebini çözmek, hizmetin düzgün çalışması için bildirilen ya da sistemin bulduğu bir hatayı gidermek, güvenlik ya da kötüye kullanım incelemesi ve kanuni yükümlülük için, uzmanının talimatıyla ve gerekçe yazarak açabilir; her açılış silinemez bir kayda geçer. Uzmanının notları, seans kayıtları ve rapora yazdığı not ve yorum ekibimize gösterilmez. Bu bilgi rızanın parçası değildir; ayrıntısı Ebeveyn Aydınlatma Metni 5.9\'dadır.' },
];

// Bilgi satırı (ortak hukuk/30 §1.2, Oguz 26 Aralık 2026): rıza cümlesinden ayrı ve küçük durur, onaya bağlı değildir. Amaçlar tam listedir:
// "gibi", "vb.", "gerekli durumlarda" yazılmaz (Aydınlatma Tebliği md. 5/1-g).
export const MOYO_ACCESS = 'Moyo ekibi destek, hata giderme, güvenlik ve kanuni yükümlülük için uzmanının sana gönderdiği raporları açabilir; her açılış kayda geçer.';

// Uzman bağla › "Hayır, kodum yok": ebeveyn uzmanına ClinicApp'i anlatır (paylaşım metni; kişisel veri içermez)
export const TELL_CLINICIAN = 'Merhaba, çocuğumun günlük rutinlerini ve sorumluluklarını Moyo ile takip ediyorum. Uzman uygulaması Moyo Mercek ile (yalnız benim onayımla) ilerlemesini görebilir, eve program ve rutin önerisi gönderebilirsiniz. Klinik hesabınızı açınca bana bir davet kodu gönderebilir misiniz?';

// Uzmandan ayırma / uzmanı kaldırma (ortak akislar.md 5, 8: revoke_clinic_link): uzman yeni veriyi göremez, aldığı notlar onda kalır
export const unlinkText = (child: string, clinician: string) =>
  `${clinician}, ${child} ile ilgili kayıtları artık göremez. Kendi aldığı notlar uzmanda kalır. İstersen sonra yeniden paylaşabilirsin.`;
export const removeText = (clinician: string) =>
  `${clinician} ile bütün çocuklarının paylaşımı durur; uzman kayıtlarını göremez ve sana rutin önerisi gönderemez. Kendi aldığı notlar uzmanda kalır.`;
