// Kimliksiz istatistik izni: ekran metni. ÖNİZLEME (26 Aralık 2026). Kapsam yalnız ebeveynin Davranış kaydı'na yazdıkları; dokuz sorunun
// yanıtları ve uzmanın yazdıkları girmez (Oguz, aynı gün: "günlük" sözcüğü çıktı). Kesin metin hukuk işinden onaylanır.
export type TopicsText = { text: string; details: { title: string; text: string }[] };
export const TOPICS_LINK = 'açık rıza';
export const TOPICS_TITLE = 'İstatistik izni'; // Hesap satırı ve ayrıntı penceresi; kutunun üstünde başlık yok
export const TOPICS: TopicsText = {
  text: `Davranış kayıtlarımın istatistik için kimliksiz sayılmasına ${TOPICS_LINK} veriyorum.`,
  details: [
    { title: 'Neye bakılır', text: 'Davranış kaydında "Ne yaşandı?" altına yazdıkların (öncesi, sonrası ve sesli not okunmaz); yalnız konusunu bulmak için, otomatik olarak. Tanışma yanıtların, mesajlar ve uzmanının yazdıkları girmez. Ailede iki ebeveyn varsa ikinizin de izni gerekir.' },
    { title: 'Ne yapılmaz', text: 'Yazı hiçbir kişiye gösterilmez, kopyalanmaz, yapay zekâ servisine ya da başka bir şirkete gönderilmez; puan, tanı ya da reklam için kullanılmaz; kişiye bağlı sonuç saklanmaz.' },
    { title: 'Kim görür, ne için', text: "Ekibimiz yalnız konuların sayısını, tek bir aileyi belli etmeyen gruplar hâlinde görür. Bu sayılarla hangi konuların sık yaşandığını görüp Moyo'nun içerik ve önerilerini geliştiririz." },
    { title: 'Ne kadar', text: "Sen geri alana ya da hesabını silene kadar. İşaretlemesen de uygulama aynı çalışır. Aile › Hesap'tan istediğin an geri alırsın; geri alınca okunma durur ve kayıtların son 12 haftanın toplamlarından çıkarılır. Daha eski toplamlar kimseye bağlı olmadığı için değişmez." },
  ],
};

// Uzmanla paylaşım ekranı: bilgi satırı (kutu değil) ve ayrıntıdaki tam hâli
export const MOYO_ACCESS_SHORT = 'Moyo ekibi, destek ve hata giderme gibi gerekli durumlarda uzmanının sana gönderdiği raporları açabilir; her açılış kayda geçer.';
export const MOYO_ACCESS = { title: 'Moyo ekibi', text: "Moyo'nun yetkili ekibi destek, hizmetin çalışması ve hata giderme, güvenlik ve kanuni yükümlülük için uzmanının sana gönderdiği raporları açabilir; her açılış gerekçesiyle kayda geçer." };
