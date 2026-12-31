# Üyelik, deneme ve Premium: uygulamadaki her yer

> **Arşiv (27 Aralık 2026):** burada anlatılan ekranlar koddan çıkarıldı; `docs/KAPALI_OZELLIKLER.md` M1. Dosya ve satırlar `arsiv/kapali-ozellikler-2026-12` etiketinde.

30 Kasım 2026 · "Moyo Ebeveyn: 7" (kullanıcı: "Moyo ebeveyn ücretsiz olsun") için döküm. Kod değişmedi; sözleşme (ortak `ekonomi.md` 9, `family_access`) koordinatörden gelince bu listeye göre değişecek. Satır numaraları ana dalın 30 Kasım hâline göredir.

**Karar (kullanıcı, 30 Kasım 2026; ortak `DURUM.md` 30 Kasım Koordinatör satırı):** Leikki Ebeveyn ücretsiz, kod durur: Üyelik ekranı ve kilitler bayrakla gizlenir, App Store abonelikleri satıştan kalkar, aile davet ödülü kapanır. Sunucu sözleşmesi (C3) koordinatörden gelecek; uygulama ondan sonra değişir.

## Bugün nasıl çalışıyor

- Sunucu `family_access` durumu döndürür: `pending` · `trial` · `premium` · `clinic` · `expired` (`src/lib/billing.ts` 8–39). Çağrı başarısız olursa kimse kısıtlanmaz.
- Kısıt yalnız deneme bittiyse **ve** sunucuda `billing.enforce` açıksa uygulanır. Bugün kapalı: deneme bitince yalnız "Ücretsiz deneme süresi bitti" bandı çıkar.
- Uzmana bağlı aile (`clinic`) üye sayılır.

## Ücretsiz planda kısıtlanan özellikler (`src/billing.tsx` 11–20, 96–102)

| Özellik | Kural | Kapı |
|---|---|---|
| Etkin adım | en çok 3 (`limits.max_tasks`) | `TasksScreen` 76, 293, 341 |
| Çocuk | en çok 1 (`limits.max_children`) | `FamilyScreen` 512, 560 |
| Ödüller (ekle, öner, ver) | yalnız Premium | `RewardsScreen` 63, 125, 139, 150, 160, 258 |
| Güneş Taşı düşme | yalnız Premium | `RewardsScreen` 174 |
| Çocuğa mesaj (yazı, ses, fotoğraf, çıkartma) | yalnız Premium | `ChatScreen` 45, 85, 91, 98, 167; `store.tsx` 705 |
| Davranış kaydı | yalnız Premium | `AbcScreen` 171, 218 |
| Sunucunun `premium_required` yanıtı | Üyelik ekranını açar | `store.tsx` 416–417, `InviteScreen` 21, 122 |

## Ekranlar ve bileşenler

| Yer | Dosya | Ne gösterir |
|---|---|---|
| Üyelik ekranı | `src/screens/PaywallScreen.tsx` (`App.tsx` 55, 280–286, 315) | planlar, fiyat, "Devam et", "Satın alımları geri yükle", "Aboneliği yönet", Apple yenileme metni, "Şimdilik ücretsiz devam et" |
| Ücretsiz plan bandı (deneme sayacı 7 Aralık 2026'da kalktı) | `src/components/TrialBanner.tsx` (Rutinler, Ben) | "Ücretsiz plandasın", "Premium'a geç ›" (yalnız bayrak açık + kısıt açık + plan ücretsizken) |
| Aile › Hesap › Üyelik satırı | `FamilyScreen` 401, 423–428 | "Yıllık" / "Aylık" / "Klinik" / "Ücretsiz" ("Deneme · N gün" 7 Aralık 2026'da kalktı) |
| Aile davet et | `src/screens/GuestPassScreen.tsx`, `MeScreen` 134–138, 161–173, `src/lib/guestPass.ts` | "onlara +1 hafta, sana 1 ay", Apple hediye kodu, "Kodu kullan" |
| Davet kodu girişi | `AuthScreens` 200–235, `SetupScreen` 50–56, 119, 159, `FamilyScreen` 467, 475, `CodeStep` 25 | "ücretsiz deneme süresi 7 gün uzar" |
| Hesap silme | `DeleteAccountScreen` 27–36, 73–80, 105 | "Aboneliğin Apple'da devam ediyor", "Aboneliği yönet", deneme hakkı için e-posta özeti notu |
| Bildirimler | `NotificationsScreen` 17, 36, 62 | `guest_pass_used`, `referral_reward`, `trial_ending` |
| Bildirim ayarları | `NotificationSettingsScreen` 113 | "Hesap, abonelik, güvenlik … bu ayarlara bağlı değildir" |
| Günde bir kendiliğinden Üyelik ekranı | `src/billing.tsx` 86–94 | deneme bitti + kısıt açıkken |

## Metin ve fiyatlar

- `src/data/plans.ts`: yedek fiyatlar ₺349,99 / ay, ₺3.499,99 / yıl, "2 ay ücretsiz"; Premium özellik listesi; ücretsiz plan açıklaması.
- `PaywallScreen` 14–16, 25–27, 38, 56–60, 70–86, 104, 141–176: bütün üyelik metinleri.
- Deneme süresi (14 gün, davet koduyla 21) uygulamada yazmaz; sunucudan gelen gün sayısı gösterilir.

## Mağaza (RevenueCat)

- `src/lib/purchases.ts`: anahtar `EXPO_PUBLIC_REVENUECAT_IOS_KEY`, yetki `premium`, teklif `default`, ürünler `parentapp.premium.monthly` / `parentapp.premium.yearly`; yapılandırma, giriş / çıkış, teklifler, satın alma, geri yükleme, abonelik yönetimi, kod kullanma.
- `src/lib/purchases.web.ts`, `preview/demo-purchases.ts`: web ve önizleme karşılıkları.
- `package.json` `react-native-purchases`; `app.json` 58 gizlilik beyanı (satın alma geçmişi); CI `ios-testflight.yml` 30–31, 52–55, 61, 72 ve `tools/ci/ios-testflight.sh` 60–62 (anahtar denetimi).

## Sunucu çağrıları

`family_access`, `create_guest_pass`, `redeem_guest_pass`, `my_referrals` (denetim `tools/contract/check.mjs` bunları kendiliğinden tarar). Önizleme karşılıkları `preview/demo-supabase.ts` 91–92, 345–362, 884–928, 1202, 1216.

## Sözleşme gelince yapılacaklar

1. Tek bayrak (adı sözleşmeden): kapalıyken kapılar (`allow`) herkese açık, Üyelik ekranı, deneme bandı, Aile › Hesap › Üyelik satırı, günde bir kendiliğinden açılan Üyelik ekranı ve `trial_ending` bildirimi görünmez. Kod ve `react-native-purchases` paketi durur.
2. Aile daveti ("+1 hafta", "1 ay"): Ben ekranındaki davet kartı, Aile davet et ekranı ve kayıt / kurulumdaki davet kodu adımındaki "deneme 7 gün uzar" metinleri aynı bayrakla gizlenir. Uzman davet kodu etkilenmez.
3. Etkin aboneliği olan aile varsa: Üyelik satırı ve "Aboneliği yönet" onlara görünmeye devam etmeli (karar koordinatörle).
4. Hesap silmedeki abonelik uyarısı, etkin aboneliği olan aileler bitene kadar kalmalı.
5. App Privacy'de "Purchases" beyanı ve mağaza metnindeki fiyat bilgisi güncellenir.

## 7 Aralık 2026: deneme sayacı kalktı

Kullanıcı kararı (Leikki Uzman penceresinden; ortak `akislar.md` 5.8a): ücretsiz kullanım olduğu için deneme sayacı ve deneme metinleri bayraktan bağımsız kalktı: bant ("Ücretsiz deneme · N gün kaldı", "Ücretsiz deneme süresi bitti"), Aile › Hesap › Üyelik satırındaki "Deneme · N gün", Üyelik ekranındaki "Ücretsiz deneme süren bitti" başlığı ve "denemende N gün kaldı" cümlesi. Sunucu `family_access` hâlâ `trial` ve `days_left` döndürebilir; ekranda kullanılmaz. Duranlar (aile davet programı kapalı, bayrak arkasında): davet kodundaki "deneme süresi 7 gün uzar" metinleri ve hesap silmedeki deneme hakkı notu (yasal metin; Koordinatör `hukuk/50` ile birlikte).
