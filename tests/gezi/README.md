# Gezi: uygulamayı gerçekten kullanan denemeler

Birim testler (`npm test`) kuralları, buradakiler **ekranı** dener: önizleme derlemesini tarayıcıda açar, düğmelere basar, sonucu deneme veritabanından okur. Canlı sunucuya bağlanmaz.

Önce derleme ve tarayıcı:

```bash
npm run preview
export PREVIEW_APP_HTML=$PWD/preview/out/app.html
```

`playwright-core` depoda değildir: ayrı bir klasöre kurulur, yolu `NODE_PATH` ile verilir. Bilgisayardaki Chrome kullanılır (`CHROME_PATH` ile başkası verilebilir).

| Komut | Ne yapar |
|---|---|
| `node tests/gezi/gezgin.cjs` | Her ekrandaki her düğmeye temiz hâlden bir kez basar. Hatayı, yanıtsız düğmeyi ve tetiklenen sunucu işlevlerini yazar. `DERIN=2`: açılan pencerelerin düğmelerine de. |
| `node tests/gezi/gezgin.cjs --kes` | Aynısı, basmadan önce bağlantı koparılır; uyarı vermeden başarısız olan yazma işlemlerini listeler. |
| `node tests/gezi/gezgin.cjs cikis` | Oturum kapalıyken görünen ekranlar (karşılama, giriş, kayıt, uzman kodu, şifre). |
| `node tests/gezi/akislar.cjs ["adın başı"]` | Baştan sona işler (`akislar/`): ödül, uzman, aile, hesap, bildirim. Sonuç veritabanından doğrulanır. `PARCA=0/8` … `7/8`: sekiz parça, aynı anda koşabilir. |
| `ONCE=eski.html SONRA=yeni.html TIKLA=1 node tests/gezi/karsilastir.cjs` | İki derlemeyi ekran ekran, düğme düğme karşılaştırır. Kod çıkarma ve toplu düzenlemede kullanılır. |
| `node tests/gezi/rapor.cjs` | Uzman raporu: veri, ekran ve PDF aynı sayıları mı gösteriyor (`tests/ornek/mercek-rapor.json`). |
| `node tests/gezi/gelisim.cjs` | Gelişim: ekrandaki sayılar veritabanından ayrı hesapla aynı mı. |
| `node tests/gezi/erisim.cjs` | Erişilebilirlik (`axe-core` da kurulur): adsız düğme, karşıtlık, yanlış rol. |
| `node tests/gezi/yuk.cjs` | 8 çocuk, 15.000 kayıt, uzun adlar ve kod içeren metinler: açılış süresi, taşma, çalışan kod (olmamalı). |
| `node tests/site/denetim.cjs` | Tanıtım sitesi (`site/`): kırık bağlantı, taşma, karşıtlık, sayfa boyu. |

Kural: yeni ekran `ekranlar.cjs`'e, yeni bildirim türü `akislar/bildirim.cjs`'e eklenir; eklenmezse `tests/gezi.test.mjs` kırılır. Yeni iş (kaydetme, onay, gönderme) `akislar/` altına bir akış ister: işi yap, veritabanındaki satırı oku.

## iPhone, iPad ve Android'in içinde

`akislar.cjs` aynı işleri cihazın içinde de yapar. `cihaz/kopru.ts` yalnız deneme derlemesine girer (deneme veritabanıyla; mağaza sürümünde yoktur), bilgisayardaki `cihaz/surucu.cjs` ile konuşur: düğmeye basar, yazı girer, veritabanını okur. Her akışta uygulama yeniden açılır.

```bash
CIHAZ=iphone KIMLIK=<simülatör kimliği> node tests/gezi/akislar.cjs
CIHAZ=ipad KIMLIK=<simülatör kimliği> node tests/gezi/akislar.cjs
CIHAZ=android KIMLIK=emulator-5560 ADB=<adb yolu> node tests/gezi/akislar.cjs
```

Deneme derlemesi: uygulamanın ayrı bir kopyasında `src/lib/supabase.ts` yerine `preview/demo-supabase.ts` konur, giriş dosyası önce köprüyü sonra `App.tsx`'i açar, `App.tsx`'te gezinme başvurusu dışarı verilir (Android kopyasında `usesCleartextTraffic`). Kopya depoya girmez. Paket gerçek sürümdeki gibi `--minify false` ile hazırlanır: küçültülmüş pakette Hermes bazı işlevlerden boş yanıt döndürür, yanlış hata görünür.

Bununla görülmeyenlere elle bakılır: dokunmanın üst üste binen bir yüzeye gitmesi, klavyenin alanı kapatması, sistem pencereleri (fotoğraf, tarih, paylaş), PDF ve ekranın görünüşü.
