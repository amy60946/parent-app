// Yazılardan toplu sonuç izni: ekran metni. ÖNİZLEME, iki seçenek (karar Oguz'da). Kutu cümleleri hukuk işinden (26 Aralık 2026);
// A'nın ayrıntısı Açık Rıza Metinleri 5.2. B'nin ayrıntısı TASLAK: 5.2 yalnız davranış günlüğünü anlatıyor, B için yeni metin gerekir.
export type TopicsText = { title: string; row: string; text: string; details: { title: string; text: string }[] };
export const TOPICS_LINK = 'açık rıza';
export const TOPICS_NOTE = "İşaretlemesen de günlük aynı çalışır. Aile › Hesap'tan istediğin an değiştirirsin.";
const KEEP = "Sen geri alana ya da hesabını silene kadar. Aile › Hesap'tan istediğin an geri alırsın; geri alınca okuma durur ve kayıtların son 12 haftanın toplamlarından çıkarılır. Daha eski haftaların toplamları kimseye bağlı olmadığı için değişmez.";
export const TOPICS: Record<'A' | 'B', TopicsText> = {
  A: {
    title: 'Davranış konuları', row: 'Davranış konuları',
    text: `Davranış günlüğüne yazdıklarımın, konusunun bulunması için Moyo'nun kendi sisteminde otomatik olarak okunmasına ve yalnız kimliksiz toplamlarda sayılmasına ${TOPICS_LINK} veriyorum.`,
    details: [
      { title: 'Neye bakılır', text: 'Davranış günlüğündeki kayıtların "Davranış" alanı ("Öncesi" ve "Sonucu" okunmaz); yalnız konusunu bulmak için, bir bilgisayar kuralıyla. Ailede iki ebeveyn varsa ikinizin de izni gerekir.' },
      { title: 'Ne yapılmaz', text: 'Yazı hiçbir kişiye gösterilmez, kopyalanmaz, yapay zekâ servisine ya da başka bir şirkete gönderilmez; puan, tanı ya da reklam için kullanılmaz; kişiye bağlı sonuç saklanmaz.' },
      { title: 'Kim görür', text: 'Ekibimiz yalnız konuların sayısını, tek bir aileyi belli etmeyen gruplar hâlinde görür.' },
      { title: 'Ne kadar', text: KEEP },
    ],
  },
  B: {
    title: 'Yazdıklarından toplu sonuç', row: 'Yazdıklarından toplu sonuç',
    text: `Davranış günlüğüne yazdıklarımın ve uzmanımızın çocuğumla ilgili kayıtlarının (not, seans kaydı, rapor), kimliğimiz çıkarılarak yalnız toplu sayılara çevrilmesine ve bu sayıların hangi konuların sık yaşandığını görüp Moyo'nun içerik ve önerilerini geliştirmek için kullanılmasına ${TOPICS_LINK} veriyorum.`,
    details: [
      { title: 'Neye bakılır', text: 'Davranış günlüğüne yazdıkların ve uzmanının çocuğunla ilgili not, seans kaydı ve raporları; yalnız konusunu bulmak için, bir bilgisayar kuralıyla. Ailede iki ebeveyn varsa ikinizin de izni gerekir.' },
      { title: 'Ne yapılmaz', text: 'Bu amaçla yazı kimseye gösterilmez, yapay zekâ servisine ya da başka bir şirkete gönderilmez; puan, tanı ya da reklam için kullanılmaz; kişiye bağlı sonuç saklanmaz.' },
      { title: 'Kim görür', text: 'Ekibimiz yalnız konuların sayısını, tek bir aileyi belli etmeyen gruplar hâlinde görür.' },
      { title: 'Ne kadar', text: KEEP },
    ],
  },
};
// Uzmanla paylaşım ekranının bilgilendirmesine eklenen satır (hukuk işi, 26 Aralık 2026)
export const MOYO_ACCESS = { title: 'Moyo ekibi', text: "Moyo'nun yetkili ekibi destek, hizmetin çalışması ve hata giderme, güvenlik ve kanuni yükümlülük için uzmanın kayıtlarını açabilir; her açılış gerekçesiyle kayda geçer." };
