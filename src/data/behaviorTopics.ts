// "Davranış konuları" izni: ekran metni. TASLAK: kesin metin ortak hukuk/30 bölüm 5'ten gelecek; yayından önce birebir karşılaştırılır.
// Rıza cümlesi TOPICS_LINK'ten bölünür (altı çizili, dokunulur).
export const TOPICS_CONSENT = 'davranis-konu-v1';
export const TOPICS_LINK = 'açık rıza';
export const TOPICS_TITLE = 'Davranış konuları';
export const TOPICS_WHY = "Moyo'yu geliştirmek için uyku, ödev gibi konuları toplu sayarız. Yazını kimse okumaz.";
export const TOPICS_TEXT = `Davranış günlüğüne yazdıklarımdan konu çıkarılmasına da ${TOPICS_LINK} veriyorum.`;
export const TOPICS_FAMILY = 'Ailede iki ebeveyn varsa ikinizin de izni gerekir.';
export const TOPICS_DETAILS: { title: string; text: string }[] = [
  { title: 'Neye bakılır', text: 'Davranış günlüğündeki "Davranış" alanına. "Öncesi" ve "Sonucu" okunmaz. Bir bilgisayar kuralı yalnız konusunu bulur.' },
  { title: 'Ne yapılmaz', text: 'Yazı hiçbir kişiye gösterilmez, kopyalanmaz, yapay zekâ servisine ya da başka bir şirkete gönderilmez. Puan, tanı ya da reklam için kullanılmaz.' },
  { title: 'Kim görür', text: 'Ekibimiz yalnız konuların sayısını, tek bir aileyi belli etmeyen gruplar hâlinde görür.' },
  { title: 'Ne kadar', text: "Sen geri alana ya da hesabını silene kadar. Aile › Hesap'tan istediğin an kapatırsın." },
];
