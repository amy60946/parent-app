// Tanışmadaki dokuz sorunun izni: ekran metni (ortak hukuk/30 bölüm 3 ile birebir aynı; Oguz, 24 Aralık 2026: "C ile ilerleyelim").
// Açıklama ve rıza cümlesi telefonda en fazla ikişer satır (Oguz, 24 Aralık 2026: "kısalt, en fazla iki satır").
// Amaç yalnız kişisel öneriler: bu yanıtlar ürün geliştirme için, toplam olarak da, kullanılmaz (Oguz, aynı gün: "Moyo'yu geliştirmek" çıktı).
// Yayından sonra metin ya da soru listesi değişirse INTAKE_CONSENT sürümü de değişir. Rıza cümlesi INTAKE_CONSENT_LINK'ten bölünür (altı çizili, dokunulur).
export const INTAKE_CONSENT = 'tanisma-yanitlari-v1';
export const INTAKE_CONSENT_LINK = 'açık rıza';

export const intakeConsentTitle = (child: string) => `${child} için kişisel öneriler`;
export const INTAKE_CONSENT_WHY =
  'İleride kişisel öneriler için çocuğunla ilgili dokuz soru soracağız.';
export const INTAKE_CONSENT_TEXT =
  `Yanıtlarımın, kişisel öneriler için saklanıp kullanılmasına ${INTAKE_CONSENT_LINK} veriyorum.`;
export const INTAKE_CONSENT_FOOT = 'Reddetmen uygulamayı kullanmanı engellemez.';

export const INTAKE_CONSENT_DETAILS: { title: string; text: string }[] = [
  { title: 'Hangi yanıtlar', text: 'Çocuğunun bir uzmanla çalışıp çalışmadığı ve geçen hafta bazı davranışların ne sıklıkta olduğu (dokuz soru).' },
  { title: 'Bugün', text: 'Bu yanıtlar yalnız saklanır; öneriler bunları henüz kullanmaz. Kullanmaya başlamadan önce sana haber veririz.' },
  { title: 'Kim görür', text: 'Leikki ekibinde yalnız yetkili tek kişi, gerekçe yazarak ve yalnız öneri sistemini hazırlamak için; her erişim kayda geçer. Bu yanıtlar başka bir amaçla (ör. genel istatistik ya da pazarlama) kullanılmaz. Uzmanın görmesi için ayrıca onayın istenir.' },
  { title: 'Ne kadar', text: 'Onayını geri alana ya da hesabını silene kadar. Aile › Hesap\'tan istediğin an geri alırsın; geri alınca bu yanıtlar silinir.' },
];
