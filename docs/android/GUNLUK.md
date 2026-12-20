# Moyo Android günlüğü

Yalnız Android; iOS kayıtları `docs/DURUM.md`. Ortak Android günlüğü: ortak `android/DURUM.md`. En yeni üstte.

- 2026-12-20 · **iOS ile eşitlendi** (kullanıcı: "en güncel IOS versiyonuyla hizalanacak şekilde android'i geliştirmeye devam et"). iOS'ta 14 Aralık'tan beri yeni yerel paket ya da izin yok; Android'e dokunan tek değişiklik e-posta bağlantıları (iOS Universal Link). **App Links:** `app.json` ebeveyn.moyoapp.com.tr/auth ve moyoapp.com.tr/d/ (autoVerify); `site/build-cf.sh` (iki site) `.well-known/assetlinks.json` yazar (yükleme anahtarının parmak izi varsayılan; Play imza anahtarı Cloudflare değişkeni `ANDROID_CERT_SHA256` ile eklenir). `tools/android/build.sh` parmak izini günlüğe ve çıktıya (`yukleme-anahtari-sha256.txt`) yazar. Bildirim izni telefon ayarlarından sonradan açılınca anahtar uygulamaya dönüşte de kaydolur. Gerçek cihazda denenmedi; site Cloudflare Access kilidi arkasındaysa `/.well-known/assetlinks.json` kilit dışında olmalı.
- 2026-12-14 · Yeni derleme (iş 49175639606, `moyo-android-12`): ana dal + pushData. İlk deneme Gradle eklentisi (foojay) indirilemediği için düştü, bir kez yeniden çalıştırınca geçti (geçici ağ hatası).
- 2026-12-14 · Ana dalla eşitlendi. Bildirime dokununca FCM verisi iOS biçimine getirilir (`notifications.ts` `pushData`: `body` JSON'u ve iç içe JSON metinleri açılır). Bütün pencerelerde `onRequestClose` var (geri tuşu pencereyi kapatır).
- 2026-12-12 · **Bildirimli derleme hazır** (iş 48956154271, artifact `moyo-android-8`, versionCode 8): Firebase ayarlı, imzalı AAB + aynı anahtarla imzalı APK.
- 2026-12-12 · Kullanıcı: Firebase projesi açıldı, `ANDROID_GOOGLE_SERVICES_JSON` (GitHub) ve `FCM_SERVICE_ACCOUNT` (Supabase) eklendi; Google Analytics kapalı. Bildirimli derleme başlatıldı; imzalı derlemede AAB'nin yanında aynı anahtarla imzalı APK da üretiliyor (emülatör için).
- 2026-12-12 · **İlk imzalı AAB hazır** (iş 48929854318, artifact `moyo-android-6`, versionCode 6, Firebase'siz). Kullanıcı Play iç test kanalına elle yükleyecek (ilk yükleme API ile yapılamaz).
- 2026-12-12 · Kullanıcı: Play Console'da Moyo oluşturuldu, yükleme anahtarı secret'ları eklendi, deneme APK'sı emülatörde sorunsuz açıldı. İlk imzalı AAB derlemesi başlatıldı.
- 2026-12-11 · Paket adları kullanıcı kararıyla: `com.parentapp.ebeveyn` (Moyo), `com.clinicapp.uzman` (Moyo Mercek, iOS ile aynı), `com.gameapp.oyun` (Moyo Oyun; Java paketi de `com.gameapp.pofi`). Play'de ilk yüklemeden sonra değişmez.
- 2026-12-11 · **İlk Android deneme APK'sı derlendi** (iş 48741226515, artifact `moyo-android-3`, 54 MB; imzasız deneme, Play'e yüklenemez). Emülatörde denenecek.
- 2026-12-11 · İlk deneme derlemesi (iş 48739293950) Gradle yayın denetiminde bellek yetmediği için düştü (Metaspace); build.sh Gradle belleğini 6 GB / 2 GB yapıyor.
- 2026-12-11 · Android dosyaları ayrı klasörlerde (`docs/android/`, `tools/android/`); ilk deneme derlemesi `[android]` ile başlatıldı.
- 2026-12-11 · Başlangıç kodu: paket `com.parentapp.ebeveyn`, bildirim kanalı, cam menü yedeği, Gradle derleme işi.
