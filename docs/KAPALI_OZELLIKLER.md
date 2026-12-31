# Koddan çıkarılan kapalı özellikler (arşiv listesi)

27 Aralık 2026 · Oguz: "redde sebep olacak içerikleri koddan çıkartalım tamam, koddan çıkartılan detaylar ayrı bir arşiv içeriğinde olsun, ileride istediğimde listelersin".

**Neden:** Apple, gizli ya da kapalı özellik taşıyan sürümü reddedebiliyor (App Review Guideline 2.3.1). Bu özellikler zaten kapalıydı; kullanıcı bir fark görmez.

**Nerede duruyor:**
- `arsiv/kapali-ozellikler-2026-12` etiketi: özelliklerin hepsinin çalışan son hâli (bütün dosyalar).
- `arsiv/kapali-ozellikler-cikarma-2026-12` etiketi: her özelliğin ayrı ayrı çıkarıldığı kayıtlar (aşağıdaki numaralar). Biri geri isteniyorsa yalnız onun kaydı ters çevrilir.
- Sunucudaki tablo ve işlevlere dokunulmadı; veriler duruyor.

| | Özellik | Ne yapıyordu | Kapatan ayar | Kayıt | Başlıca dosyalar |
|---|---|---|---|---|---|
| M1 | Ücretli plan ve aile daveti | Üyelik ekranı, App Store ödemesi (RevenueCat), ücretsiz plan sınırları, "Aile davet et" kodu ve kazanılan süre | `parent_paywall`; aile daveti programı | `cdb9fec` | `PaywallScreen`, `GuestPassScreen`, `billing.tsx`, `purchases.ts`, `guestPass.ts`, `plans.ts` |
| M2 | Telefon numarası ve SMS ile doğrulama | Kurulumda numara sorma ve gelen kodu girme | SMS ayarı | `8e69f5b` | `PhoneStep.tsx`, `phone.ts` |
| M3 | Ebeveyn eğitimi ve kısa dersler | Uzmandan gelen eğitimler, oynatıcı, eğitim görevleri, Gelişim › Ben dersleri | `parent_training` | `5e5fbc4` | `TrainingScreen`, `TrainingPlayerScreen`, `TrainingTaskScreen`, `LessonScreen`, `trainings.ts`, `lessons.ts`, `trainingLibrary.json` |
| M4 | Takip planı | Uzmanın programı, günün uygulamaları, davranış kaydında hedef seçimi | `care_plan` | `fa4ec9f` | `CarePlanScreen`, `care.ts` içindeki plan bölümü |
| M5 | "Belgesi incelendi" rozeti | Uzmanın adının yanında rozet | belge denetimi ayarı | `a686dfb` | `VerifiedBadge.tsx` |
| M6 | Uygulamadan randevu alma | Uzmanın boş saatlerinden seçip istek gönderme | `requests_open` | `5e04b2c` | `SessionsSection` ve `sessions.ts` içindeki bölümler |

Bunlarla birlikte `app.json` gizlilik bildiriminden **telefon numarası** ve **satın alma geçmişi** de çıktı: Leikki ikisini de toplamıyor. App Store Connect'teki gizlilik etiketi ile yasal metinlerdeki RevenueCat cümleleri koordinatörün işidir.

## İlk mağaza sürümünden çıkarılan sorular (28 Aralık 2026, Oguz)

Tanışmadaki sekiz sıklık sorusu ("Geçen hafta … ne sıklıkla…"), "Hangi uzmanla çalışıyor" sorusu, bunlardan önceki izin ekranı ve Aile › Hesap › "Kişisel öneri izni". Çalışan son hâli `arsiv/siklik-sorulari-2026-12` dalında (izin metni v2, dokuz yanıtla çalışan öneriler, testler). Sonraki bir sürümde güncel mağaza etiketi ve izin metniyle birlikte geri gelir; uzman sorusu geri gelmez. Hedef yanıtlarıyla çalışan öneriler uygulamada duruyor. Sunucuda kalmış eski yanıtlar okunmaz.

## Duranlar (bunlarla karıştırılmasın)

- Uzman davet kodu ve eşin aile kodu (6 karakter); hediye dükkânı; ödüller.
- Seans listesi, "Geleceğiz", iptal ve saat değişikliği isteği, boşalan saat teklifi.
- Davranış olayı bildirme, uzman önerileri, uzman raporları.
- Sunucuda kalmış eski bildirimler: listede simgesi ve yazısıyla görünür, dokununca hata vermez.

## Geri getirmek için

1. Yeni dalda ilgili kaydı ters çevir: `git revert <kayıt>`. Aradan zaman geçtiyse arşiv etiketindeki dosyalar elle taşınır.
2. M1 için `react-native-purchases` paketi, RevenueCat anahtarı (`EXPO_PUBLIC_REVENUECAT_IOS_KEY`), `app.json`'da satın alma geçmişi bildirimi ve mağaza etiketi; M2 için telefon numarası bildirimi, aydınlatma metni ve SMS sağlayıcısı gerekir.
3. Takip planı ya da dersler dönerse uzman paylaşım onayının listesine (`src/data/clinicTexts.ts`, `shareDetails`) yeniden yazılır, `SHARE_CONSENT` yeni ad alır ve onay yeniden istenir (28 Aralık 2026'da listeden çıktı, `uzman-paylasim-v4`; `v3` sunucuda tanışma yanıtlarına ayrılmış, kullanılmaz).
4. `npm test`, `tests/gezi/gezgin.cjs`, `akislar.cjs`, `karsilastir.cjs`; ardından Oguz'un onayı. Özellik kapalıyken mağazaya gönderilmez.

Ücretli planın ekrandaki bütün yerleri: `docs/UYELIK_ENVANTERI.md` (30 Kasım 2026 dökümü; satır numaraları arşiv etiketine göredir).
