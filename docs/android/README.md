# Leikki (ParentApp) — Android

Plan belgesi: "Moyo ekosistemi: Android geçiş planı" (https://claude.ai/artifact/XWnAEzZGqA27AVp35LCQ8y).
Durum (11 Aralık 2026): başlangıç kodu hazır, ilk derleme yapılmadı, gerçek cihazda denenmedi.

## Yol

Aynı kod; `expo prebuild --platform android` + Gradle, GitHub Actions'ta Linux makinede
(`.github/workflows/android.yml` → `tools/android/build.sh`). EAS bulutu kullanılmaz (iOS'taki gibi).
`android/` klasörü depoya yazılmaz; her derlemede `app.json` + `app.config.js`'ten üretilir.

## Neler hazır

| Yer | Ne |
| --- | --- |
| `app.json` › `android` | paket `com.parentapp.ebeveyn` (kullanıcı kararı 11 Aralık 2026; Play'de ilk yayından sonra değişmez), bildirim izni, kamera kapalı, davet bağlantısı `https://leikki.com.tr/d/…` (`autoVerify`) |
| `app.config.js` | derlemede `versionCode` (iş numarası) ve varsa `google-services.json` |
| `src/lib/notifications.ts` | Android bildirim kanalı `default` (izin penceresinden önce kurulur; sunucu aynı kanala gönderir); `pushData` FCM verisini iOS biçimine getirir |
| `src/components/Glass.tsx` | Android'de cam menü bulanıklık yerine yarı saydam düz dolgu |
| `tools/android/build.sh` | imza secret'ları varsa AAB, yoksa telefona kurulacak deneme APK'sı; JS paketinde sunucu adresi denetimi |
| `tools/android/play_upload.py` | AAB'yi yalnız Play dahili test kanalına yükler, testçilere hemen açılır (uygulama Play'de henüz taslaksa taslak yükler); mağaza yayını elle. Testi `test_play_upload.py`, paketleri `play-requirements.txt` |

Bilerek dokunulmayanlar: renk teması Android'de açık değerlerle (koyu görünüm kararı bekliyor), ödeme (`purchases.ts`) yalnız iOS (Leikki ücretsiz).
`expo-system-ui` yok: prebuild "userInterfaceStyle" için onu öneriyor; tarih seçici gibi yerel parçalar telefon koyu temadaysa koyu açılabilir. İlk denemede bakılır, gerekirse `npx expo install expo-system-ui`.

## Senin yapacakların (sırayla)

1. **Paket adı kararı.** Önerim `com.parentapp.ebeveyn`. Başka ad istersen `app.json` ve `android.yml`'de tek satır.
2. **Google Play geliştirici hesabı:** https://play.google.com/console → hesap aç (bir kerelik 25 dolar). Uygulama oluştur → ad "Leikki", varsayılan dil Türkçe, ücretsiz.
3. **Firebase (bildirim):** https://console.firebase.google.com → Proje ekle → Android uygulaması ekle → paket adı → `google-services.json` indir. Dosyanın içeriğini GitHub → Settings → Secrets and variables → Actions → New repository secret → ad `ANDROID_GOOGLE_SERVICES_JSON` olarak ekle (sohbete yapıştırma).
4. **Yükleme anahtarı (bir kez, kendi bilgisayarında):**
   `keytool -genkeypair -v -keystore moyo-upload.jks -alias moyo -keyalg RSA -keysize 2048 -validity 10000`
   Sonra `base64 -i moyo-upload.jks | pbcopy` (Mac) ile içeriği kopyala, secret'lar: `ANDROID_KEYSTORE_B64`, `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS` (= moyo), `ANDROID_KEY_PASSWORD`. Dosyayı güvenli bir yerde sakla; kaybolursa Play App Signing ile sıfırlatılır.
5. **İlk yükleme elle:** Actions → "Android (Play)" → Run workflow → derleme bitince "Artifacts"tan AAB'yi indir → Play Console → Test ve yayın → İç deneme → Yeni sürüm → AAB'yi bırak. (Play, API ile yüklemeye ilk elle yüklemeden sonra izin verir.)
6. **Sonraki yüklemeler otomatik (kullanıcı kararı 23 Aralık 2026):** anahtar dosyası yok; GitHub işi Google'a anahtarsız girer (Workload Identity Federation) ve kısa ömürlü jeton alır. Google Cloud'da kimlik havuzu ve sağlayıcı yalnız bu depolara açılır, hizmet hesabı Play Console → Kullanıcılar ve izinler'den eklenir (yalnız bu uygulama ve test kanallarına sürüm izni; üretim izni verilmez). GitHub → Settings → Secrets and variables → Actions → **Variables**: `PLAY_WIF_PROVIDER` (sağlayıcının tam adı) ve `PLAY_SERVICE_ACCOUNT` (hizmet hesabının e-postası); ikisi de gizli değildir. Actions → "Android (Play)" → Run workflow'da "dahili teste yükle" kutusunu işaretle. Mağaza değişikliği incelemedeyken yükleme hata verir (incelemeyi iptal etmemek için).
7. **Davet bağlantısı:** Play Console → Uygulama bütünlüğü → Uygulama imzalama → SHA-256 parmak izi. `leikki.com.tr/.well-known/assetlinks.json` bu parmak iziyle yayınlanır (tanıtım sayfaları Leikki Uzman penceresinde: `site/build-cf.sh`).

## Telefonsuz deneme (kullanıcının Android telefonu yok, 11 Aralık 2026)

1. **Deneme APK'sı:** her `[android]` derlemesi Actions › çalışma › Artifacts'ta `moyo-android-<no>` zip'i bırakır (imza secret'ları yoksa APK).
2. **Android Studio emülatörü (Mac'te, ücretsiz):** https://developer.android.com/studio → kur → More Actions › Virtual Device Manager → Create device → "Pixel 8" → sistem görüntüsü "API 35" (Apple işlemcili Mac'te arm64) → Finish → ▶. APK dosyasını çalışan emülatörün penceresine sürükleyip bırak; uygulama kurulur.
3. **Küçük ekran denemesi:** aynı yoldan "Pixel 4a" ya da "Medium Phone" ekle (eski ve küçük ekran).
4. **Play ön yayın raporu:** AAB iç deneme kanalına yüklenince Play birkaç gerçek cihazda kendiliğinden açar; Play Console › Test ve yayın › Ön yayın raporu'nda çökme ve ekran görüntüleri.
5. **Bildirim:** emülatörde "Google Play" yazan sistem görüntüsü seçilirse FCM bildirimleri de gelir.

## Denenecekler (ilk derlemeden sonra, emülatörde ya da gerçek telefonda)

- Giriş, e-posta bağlantısı (`parentapp://` dönüşü), davet bağlantısı, kod girme
- Geri tuşu: açık pencere (Sheet, Dialog) kapanmalı, ekran geri gitmeli, uygulama kapanmamalı
- Klavye: `KeyboardAvoidingView` Android'de `undefined` davranışla; formların altı klavyede kalmamalı
- Bildirim: izin penceresi, bildirime dokununca doğru ekran
- Ses kaydı ve oynatma, fotoğraf seçme, tarih seçici
- Cam alt menü, gölgeler, güvenli alan (kenardan kenara ekranda alt gezinme çubuğu)

## Sunucu

Bildirim gönderimi bugün yalnız Apple'a (ortak `supabase/functions/push-apns`). Android için FCM gönderimi ortakta öneri:
ortak `DURUM.md` 11 Aralık 2026 satırı. Uygulama jetonu zaten `register_push_token(…, p_platform: 'android')` ile kaydeder.
