# Leikki yeni görünüm · uygulama kılavuzu

Kullanıcı isteği 7 Aralık 2026 (Koordinatör penceresinden): "Moyo arayüzlerinde logodaki mor ton kullanılsın; uygulamadaki lacivert
renkler beyaza (açık tona) dönsün; düğmeler vb. siyah ve mor; mor en az oranda; Moyo Mercek'teki arayüz diline benzesin."
Durum: **karar verildi 8 Aralık 2026: mor Az (ACCENT_LEVEL 1), leikki yazısı siyah, koyu görünüm sonraki iş.** Ana dala ve TestFlight'a kullanıcı onayıyla.

Dayanak Leikki Uzman'ın yeni görünümü: clinic-app `src/theme.ts` ve `docs/tasarim/yeni-gorunum-uygulama.md`. Jeton adları ve nötr
değerler aynıdır; Leikki'ye özgü olan mor (anlam jetonları) ve aşağıdaki çizgi kuralıdır.

## 1. Renkler: `src/theme.ts`

`colors.*` çalışma anında açık / koyu değer alan **dinamik renktir** (web: `var(--mm-…)`, iOS: `DynamicColorIOS`).

1. `colors.x` bir metin değildir: birleştirme (`colors.ink + '20'`), `rgba()` içine gömme, `===` ile karşılaştırma, HTML / paylaşılan
   içerik metnine yazma YOK. Orada `PALETTE.ad[0]`. Yarı saydamlık için `opacity` ya da `colors.scrim` (pencere perdesi).
2. `shadowColor`'a `colors.*` verme; gölge için `...shadow.card` / `...shadow.float` / `...shadow.sheet`.
3. `Animated` renk geçişinde `colors.*` kullanma; saydamlık / dönüşüm canlandır.
4. Ekran dosyasına `'#…'` yazılmaz. Yeni ton gerekiyorsa `PALETTE`'e çift olarak eklenir; `PALETTE`'i yalnız ana oturum değiştirir.
   Eksik ton varsa en yakın jetonu kullan ve teslim notuna yaz.

| Jeton | Ne için |
|---|---|
| `bg` | sayfa zemini |
| `card` | kart, pencere, beyaz yuvarlak düğme |
| `inset` | kartın içindeki gri dolgu, giriş alanı, ikincil düğme, parça seçici izi |
| `line` | ince ayırıcı (yalnız ayırıcı; kart çerçevesi değil) |
| `ink` / `onInk` | siyah dolgu (düğme, rozet) ve üstündeki yazı / simge; vurgulu simge |
| `text` | gövde yazısı ve başlık |
| `muted` | ikincil yazı (daha açığı yok) |
| `faint` | pasif simge, kesikli çerçeve, kapalı anahtar, yer tutucu |
| `ok` / `okBg`, `amber` / `amberBg` / `amberEdge`, `danger` / `dangerBg`, `teal` / `tealBg`, `gold` | YALNIZ veri ve durum (zorluk, onay, uyarı, ödül) |
| `blue*`, `orange*`, `purple*` | YALNIZ grafik ve kayıt türü (sıklık · ABC · süre); arayüzde kullanılmaz |
| `pearl` / `pearlEdge` | oyun parası İnci |
| `white`, `black` | renkli dolgunun (kırmızı, yeşil, altın, perde, fotoğraf) üstündeki yazı |
| `scrim` | pencere arkasındaki perde |

Eski adlar çalışır (`navy` = `ink`, `navySoft` = `ink`, `today` = `inset`) ama dokunduğun dosyada kalmaz:
yazıda `colors.navy` → `colors.text`; dolgu ve simgede → `colors.ink` ya da aşağıdaki anlam jetonu.

## 2. Mor: yalnız anlam jetonlarıyla

Mor logodaki tondur ve **en az oranda** kullanılır. Ekran dosyası `colors.accent*` yazmaz; şu anlam jetonlarını kullanır
(dozu `theme.ts` `ACCENT_LEVEL` belirler: 1 = yalnız bağlantı ve ilerleme, 2 = + seçili durum, 3 = + tek ana düğme):

| Jeton | Nerede | Nerede DEĞİL |
|---|---|---|
| `link` | dokunulan yazı bağlantısı ("Geri al", "Tümünü gör", "Şifremi unuttum"), 600–700 ağırlık | başlık, gövde yazısı, satırın tamamı |
| `progress` | ilerleme çubuğunun / halkasının dolu kısmı, adım göstergesinde etkin nokta, okunmamış noktası | "tamamlandı" tiki (o `ink` ya da `ok`) |
| `sel` + `onSel` | seçili DURUMUN dolgusu: seçili çip, hafta şeridinde seçili gün, işaretli radyo / onay kutusu, açık anahtar, seçili avatar halkası | `Segmented` (gri iz + `card`), alt menü, "tamamlandı" işareti |
| `selSoft` + `onSelSoft` | güçlü dolgunun ağır kaçtığı seçili satır / seçili kart zemini | |
| `cta` + `onCta` | ekranın **TEK** ana düğmesi (alttaki "Kaydet", "Devam et", "Gönder", "Onayla") | aynı ekrandaki ikinci dolu düğme (`ink` / `onInk`), silme (`danger`) |

Kural: bir ekranda en çok bir `cta`. Emin değilsen `ink` kullan ve teslim notuna yaz.

## 3. Çizgi ve yüzey (kullanıcının 7 Aralık görsel referansı: "çok az renk, boşluk, siyah çizgi yok")

- **İnce siyah çizgi yok.** `borderColor: colors.navy` / `colors.ink` kalmaz:
  - seçili durumu çerçeveyle gösteren öğe → **dolguyla** göster: küçük öğede (çip, gün, seçenek) `sel` + `onSel`, satır / kartta `selSoft`;
    yerleşim kaymasın diye `borderWidth` kalacaksa `borderColor: 'transparent'`;
  - çerçeveli ikincil düğme → çerçevesiz gri hap: `backgroundColor: colors.inset`, yazı `colors.text` (zemin zaten `inset` ise `colors.card`);
  - giriş alanı → kartın içindeyse `inset` dolgu, sayfa zeminindeyse `card` dolgu; çerçeve yok;
  - ayırıcı → `line`.
- **Kart:** `backgroundColor: colors.card`, yarıçap aynı, `...shadow.card`; 1 px `line` çerçeveli kartta çerçeveyi kaldır.
  Kartın içindeki alt kutu `inset`, gölgesiz.
- **Ana düğme:** hap (`borderRadius: radius.pill`), yükseklik aynı; `cta` + `onCta` (ekranın tek ana düğmesi) ya da `ink` + `onInk`.
- Pasif (disabled) düğme: `opacity` ile; ayrı gri dolgu yazma.
- **Pastel büyük zemin yok** (8 Aralık denetimi): sarı / nane / pembe bant ve düğme zemini `card` + `shadow.card` ya da `inset` olur; vurgu
  gerekiyorsa yalnız küçük etiket (`amber` yazı + `amberBg` hap) ya da rozet sayısı (`gold` + `black`). Renkli 1 px çerçeveli kart yok.
- **Bağlantı:** tek başına duran bağlantı ("Tümü ›", "Geri al", "Takvime ekle") `link`, 700, altı çizgisiz; cümlenin içindeki bağlantı
  (yasal metin) altı çizili kalır (yalnız renge dayanmasın).
- **Üst seçici (`Segmented`):** gri iz `inset`, seçili parça `raised` (açıkta beyaz, koyuda izden açık gri); mor değil (gezinme parçası,
  seçim çipi değil). Çip, gün ve onay kutusu `sel`.
- **Rapor grafiği:** kayıt türü renkleri yalnız `kindFreq` / `kindAbc` / `kindDur` (ortak `rapor.md` §2.5); `blue` / `orange` / `purple`
  etiket ve kimlik rengidir, grafikte ve vurgu olarak kullanılmaz.
- Yazı boyutları, yerleşim, akış, metin, `testID`, olay adları (`track`), titreşim çağrıları DEĞİŞMEZ. Bu iş yalnız görünümdür.

## 4. `onInk` denetimi (koyu görünüm buradan bozulur)

İlk mekanik geçiş `color: '#fff'` → `colors.onInk`, `backgroundColor: '#fff'` → `colors.card` yaptı. Dosyandaki **her** `colors.onInk`'e bak:
altındaki dolgu `ink` ise doğru; `sel` ise `onSel`, `cta` ise `onCta`; kırmızı / yeşil / altın dolgu, perde ya da fotoğraf üstündeyse
`colors.white`. Koyu görünümde `ink` açık renktir: `ink` dolgunun üstünde `colors.white` / `colors.card` yazı görünmez.
Aynı biçimde `backgroundColor: colors.card` yazan yerde aslında "koyu dolgunun üstündeki beyaz parça" kastediliyorsa (ör. anahtarın
topu) `colors.white` / `colors.onSel` yap.

## 5. Dokunulmayacaklar

- `src/theme.ts`, `src/lib/appearance*.ts`, `src/components/BehaviorDaysCard*.tsx`, `App.tsx` (ana oturumda).
- `src/components/LiquidTabBar.tsx`, `src/lib/incidents.ts`, `src/lib/haptics*.ts`, `src/lib/cache*.ts` (Leikki Uzman penceresinde: G2, G3, G6).
- Marka ve çizim: `src/components/Splash.tsx` (açılış görseli, marka laciverti), `FairyScene.tsx`, avatar çizimleri, `QrCode.tsx`
  (kare kod hep siyah / beyaz), `src/data/*`, `Pearl` simgesinin sabitleri.
- Aileye / uzmana giden içerik ve paylaşılan metin (varsa HTML, .ics, paylaşım metni): hep açık görünüm, sabit kalır.
- `site/`, `brand/`, `store/`, `preview/`, `tools/`.

## 6. Çalışma kuralları (alt ajan)

- Yalnız brifte **sahibi olduğun** dosyalara yaz. Başka dosyada değişiklik gerekiyorsa yapma, teslim notuna yaz.
- git durumunu değiştirme (commit, stash, checkout, reset yok). Önizleme derleme, yayınlama, ekran görüntüsü alma yok.
- Depoya model adı yazma. Yorum ekleyeceksen Türkçe ve kısa: neden öyle olduğunu söyler.
- Satırları gereksiz yere yeniden biçimlendirme (başka pencerenin dalıyla çakışma olmasın): yalnız renk / çerçeve / gölge / yarıçap değeri
  değişen satıra dokun.
- Doğrulama: `npx tsc --noEmit` (kendi dosyaların temiz), `npm test`; kendi dosyalarında
  `grep -nE "'#[0-9A-Fa-f]{3,8}'|\"#[0-9A-Fa-f]{3,8}\"|rgba?\(|colors\.navy|colors\.today|colors\.accent" <dosyalar>` boş dönmeli
  (bilinçli bırakılan sabitler teslim notunda gerekçesiyle).
- Teslim notu (en çok 25 satır): dosya dosya ne değişti (tek satır), `cta` verdiğin düğmeler (ekran → düğme), emin olamadığın yerler,
  eksik ton, sahibi olmadığın dosyada gördüğün sorun.
