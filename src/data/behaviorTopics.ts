// Kimliksiz istatistik izni: ekran metni. ÖNİZLEME, iki seçenek (karar Oguz'da). Metinler hukuk işinden (26 Aralık 2026, kısa hâl);
// A'nın ayrıntısı Açık Rıza Metinleri 5.2, B'ninki taslak.
export type TopicsText = { text: string; details: { title: string; text: string }[] };
export const TOPICS_LINK = 'açık rıza';
export const TOPICS_TITLE = 'İstatistik izni'; // Hesap satırı ve ayrıntı penceresi; kutunun üstünde başlık yok
export const TOPICS: Record<'A' | 'B', TopicsText> = {
  A: {
    text: `Günlüğümün istatistik için kimliksiz sayılmasına ${TOPICS_LINK} veriyorum.`,
    details: [
      { title: 'Neye bakılır', text: 'Davranış günlüğündeki kayıtların "Davranış" alanı ("Öncesi" ve "Sonucu" okunmaz); yalnız konusunu bulmak için, bir bilgisayar kuralıyla. Ailede iki ebeveyn varsa ikinizin de izni gerekir.' },
      { title: 'Ne yapılmaz', text: 'Yazı hiçbir kişiye gösterilmez, kopyalanmaz, yapay zekâ servisine ya da başka bir şirkete gönderilmez; puan, tanı ya da reklam için kullanılmaz; kişiye bağlı sonuç saklanmaz.' },
      { title: 'Kim görür', text: 'Ekibimiz yalnız konuların sayısını, tek bir aileyi belli etmeyen gruplar hâlinde görür.' },
      { title: 'Ne kadar', text: "Sen geri alana ya da hesabını silene kadar. Aile › Hesap'tan istediğin an geri alırsın; geri alınca yazıların okunması durur ve kayıtların son 12 haftanın toplamlarından çıkarılır. Daha eski haftaların toplamları kimseye bağlı olmadığı için değişmez." },
    ],
  },
  B: {
    text: `Günlüğümün ve uzman kayıtlarının istatistik için kimliksiz sayılmasına ${TOPICS_LINK} veriyorum.`,
    details: [
      { title: 'Neye bakılır', text: 'Davranış günlüğündeki kayıtların "Öncesi" ve "Davranış" alanları ("Sonucu" okunmaz) ve uzmanın da izin verdiyse uzmanının çocuğunla ilgili Moyo Mercek\'te yazdığı notlar, seans kayıtları, hedefler ve raporlar. Yalnız konusunu bulmak için, otomatik olarak. Tanışma yanıtların ve mesajlar girmez. Ailede iki ebeveyn varsa ikinizin de izni gerekir.' },
      { title: 'Ne yapılmaz', text: 'Yazılar hiçbir kişiye gösterilmez, kopyalanmaz, kimliksiz kopyası da tutulmaz; yapay zekâ servisine ya da başka bir şirkete gönderilmez, yapay zekâ eğitiminde kullanılmaz; puan, tanı ya da reklam için kullanılmaz; kişiye bağlı sonuç saklanmaz.' },
      { title: 'Kim görür, ne için', text: "Ekibimiz yalnız konuların sayısını, tek bir aileyi ya da uzmanı belli etmeyen gruplar hâlinde görür. Bu sayılarla hangi konuların sık yaşandığını görüp Moyo'nun içerik ve önerilerini geliştiririz." },
      { title: 'Ne kadar', text: "Sen geri alana ya da hesabını silene kadar. İşaretlemesen de uygulama aynı çalışır. Aile › Hesap'tan istediğin an geri alırsın; geri alınca okunma durur ve kayıtların son 12 haftanın toplamlarından çıkarılır. Daha eski toplamlar kimseye bağlı olmadığı için değişmez." },
    ],
  },
};
// Uzmanla paylaşım ekranının bilgilendirmesine eklenen satır (hukuk işi, 26 Aralık 2026)
export const MOYO_ACCESS = { title: 'Moyo ekibi', text: "Moyo'nun yetkili ekibi destek, hizmetin çalışması ve hata giderme, güvenlik ve kanuni yükümlülük için uzmanın kayıtlarını açabilir; her açılış gerekçesiyle kayda geçer." };
