# Leikki: denenen ve denenemeyen işlevler (30 Aralık 2026)

Deneme, uygulamanın gerçek kodunun tarayıcıdaki derlemesiyle ve deneme veritabanıyla yapıldı. Ayrı ayrı: sunucu işlevleri 161 test dosyasıyla boş bir veritabanında denendi (hepsi geçti).

## Özet

| Ne | Sonuç |
|---|---|
| Baştan sona akışlar (aşağıdaki liste) | 255 akış, 254 geçti, 1 yeni akış henüz denenmedi |
| Her ekrandaki her düğme, internet varken | 418 düğme (oturum kapalıyken 21 daha). Bozuk düğme yok. Rutinler takviminde 12–17 Ekim günlerine araç basamadı (şerit kaydıkça yeniden çiziliyor); elle kaydırınca eski günlere ulaşıldığı ayrıca görüldü |
| Aynı düğmeler, internet yokken | Sessizce başarısız olan kayıt işlemi yok |
| Davet, giriş, geçiş, hesap, aile, uzman ve kurulum akışları iPhone simülatöründe | 119 / 119 geçti (e-posta, Google ve Apple düğmesiyle) |
| Uygulamanın çağırdığı sunucu işlevleri | 64'ün 61'i tetiklendi |

## Bu taramada bulunup düzeltilenler

1. Girişten önce yazılan eş kodu aileye katmıyor, kişi yeni kayıt gibi soruları ve çocuk eklemeyi görüyordu.
2. Eşin kodu kullanılamayınca uzmandan söz eden uyarı çıkıyordu.
3. Yanıt yolda kaybolunca başarılı katılma "olmadı" görünebiliyordu.
4. Başka bir ailesi olan kişi sorulmadan o aileden çıkıyordu; artık önce sorulur.
5. Zaten ailede olan kişi aynı ailenin kodunu yazınca "ailenden çıkacaksın" deniyordu.
6. Hesap silme ekranında öteki ebeveynin adına gelen ek yanlıştı ("Anne da var").
7. Bağımsız kod incelemesinin (30 Aralık) bulduğu nadir durumlar: bırakılmış kodun başka hesapta kullanılması, çocuklar okunamadığında aile değişiminin sorulmaması, aile değişince eski verinin ekranda kalabilmesi, katıldıktan hemen sonra kapanan uygulamada "kod kullanıldı" uyarısı, yarım kurulumda kodun geç kullanılması, oyun koşullarının geç sorulması, kod gönderilirken ekrandan çıkılabilmesi.
8. "Ben aileye katıldı" bildirimi: sunucu düzeltmesi hazır, canlıya henüz alınmadı.

## Denenemeyenler

- **Gerçek Google ve Apple hesabıyla giriş.** İkisi de taklit girişle denendi (Apple iPhone simülatöründe); Google ve Apple'ın kendi pencereleri açılmadı.
- **Gerçek telefon ve tablet:** bu değişiklikler henüz bir TestFlight sürümünde değil.
- **Telefon bildirimi kaydı** (`register_push_token`, `unregister_push_token`): yalnız gerçek cihazda çalışır.
- **Kendi hata kaydımız** (`track_app_errors`): ayarı kapalı olduğu için uygulama çağırmaz.
- **Gerçek e-posta** (onay, şifre yenileme): bağlantılar taklit edildi, posta kutusundan denenmedi.
- **Canlı veritabanı:** gerçek hesaplara bakılmadı.

## Denenen akışlar


### aile

- adsız çocuk eklenmez
- aynı adla ikinci çocuk
- bildirim ayarları
- cihaz bağlantısını kaldır, yeniden kod al
- ebeveyn davet kodu
- eşin koduyla aileye katıl
- kaydı olan tek ebeveyn başka aileye geçemez, verisi durur
- oyundaki yaş grubu
- profilini düzenle
- yanlış aile kodu
- çocuk ekle
- çocuğa bildirim, sessiz saat, hatırlatma
- çocuğun adı ve resmi

### bildirim listesi

- basılı tutunca silinir
- tümü okundu

### bildirim

- care_plan_shared (çıkan özellik: takip planı)
- child_reminder_quiet (silinmiş adım)
- clinic_revoked (yalnız bilgi)
- clinic_suggestion
- clinic_suggestion (uzman kimliği yok)
- day_complete
- day_complete (günün özeti, yanıtsız)
- device_linked (yalnız bilgi)
- guest_pass_used (çıkan özellik ya da tanınmayan)
- hic_bilinmeyen_tur (çıkan özellik ya da tanınmayan)
- kvkk_answered
- lesson_assigned (çıkan özellik ya da tanınmayan)
- message
- nudge
- nudge (eski deneme hatırlatması)
- nudge (hiç adım yapılmamış)
- nudge (onay bekliyor)
- nudge (oyun bağlantısı)
- nudge (rutin yok)
- nudge (uzun süredir açılmamış)
- parent_joined (yalnız bilgi)
- parent_left (yalnız bilgi)
- referral_reward (çıkan özellik ya da tanınmayan)
- report_shared
- retry_done (adım bilgisi yok)
- retry_done (silinmiş adım)
- reward_canceled
- reward_decided (yalnız bilgi)
- reward_given (yalnız bilgi)
- reward_request
- routine_done
- routine_left
- routine_left (yarım rutin)
- session_cancelled (randevu)
- session_change_expired (randevu)
- session_change_kept (randevu)
- session_changed (randevu)
- session_changed (silinmiş randevu)
- session_note (randevu kimliği yok)
- session_note (randevu)
- session_offer (randevu)
- session_scheduled (randevu)
- stones_deducted (yalnız bilgi)
- target_behavior_added
- task_declined
- task_done
- task_undone
- training_assigned (çıkan özellik ya da tanınmayan)
- training_mastered (çıkan özellik ya da tanınmayan)
- training_reminder (çıkan özellik ya da tanınmayan)
- trial_ending (çıkan özellik ya da tanınmayan)

### davet

- başka ailesi olan sorulmadan geçirilmez
- katıldıktan sonra uygulama kapanırsa aynı yerden
- kodla Google
- kodla kayıt, doğrudan aileye
- kullanılamayan kod BITTI2, yeni kodla sürer
- kullanılamayan kod KULLN2, yeni kodla sürer
- kullanılamayan kod YOKYOK, yeni kodla sürer
- kullanılamayan kod, kodsuz devam
- çocuksuz aileye
- çocuğu olan tek ebeveyn girişte reddedilir, verisi durur

### eski sunucu odul

- çocuğa oyunda hediye

### eski sunucu rutin

- farklı zorlukta şablonlar kendi incisiyle eklenir
- hazır rutin ekle
- yeni adım, düzenle, sil

### eski sunucu saglam

- hediyenin fiyatı değişince gönderilmez, yeni fiyat söylenir

### gecis

- aynı telefonda başka hesap, öncekinden iz kalmaz
- ayrılan ebeveyn kodla geri döner
- eşin kodu, kurulumu yarım kalmış hesap
- eşin kodu, zaten o ailede
- ikinci ebeveyn adımları onaylar, davet kodu üretir
- ikinci ebeveyn hesabını siler, aile durur
- ikinci ebeveyn uzmanı görür, paylaşımı durdurur
- kod yazıldı, vazgeçip kodsuz kayıt
- kurulumu bitmemiş kişi kapatıp açar
- uzman bağlantısı (/d/…), kayıtlı ebeveyn girer
- uzman kodu, Google, çocuk davetten eklenir
- uzman kodu, e-postayla kayıt, çocuk davetten eklenir
- uzman kodu, kayıtlı ebeveyn girer

### hazır rutin

- bütün saatler 30 dakika kayar

### hesap

- yarım kurulumda başka hesapla giriş (henüz denenmedi)
- Google ile yeni kişi
- Google kaydından vazgeç
- KVKK başvurusu
- ayrılma isteği hiç gitmez, aile durur
- ayrılma sonucu okunamaz, ayrılamadın denmez
- ayrılma yanıtı kaybolur, üyelik okunur
- açılışta geç gelen yanıt, çıkıştan sonra hesabı geri açmaz
- açılışta yanıt gecikir, bağlantı gelince kendiliğinden açılır
- destek önerisi ayarı
- doğrulama başka cihazda açıldıysa ayrılma kod ister
- doğrulama uygulamasına erişemeyen desteğe yönlenir
- hesabı sil
- iki adımlı doğrulama aç, girişte kod, kapat
- iki adımlı doğrulama açık değilken satır yok
- iki adımlı doğrulamayla şifre değiştir ve hesap sil
- iki adımlı doğrulamayla şifre yenileme bağlantısı
- iki ebeveynden biri aileden ayrılır
- internetsiz açılış, giriş istenmez, tekrar dene
- kayıt
- kayıtlı e-postayla kayıt
- klavyedeki return ile giriş
- klavyedeki return ile kayıt
- klavyedeki return ile şifre değiştir
- kısa şifre ve bozuk e-posta
- onay kutusu ekran okuyucu, boşluk ve Enter ile
- oturum hiç okunamaz, giriş ekranı ve tekrar dene
- oturum ilk okumada hata verir, ikincide açılır
- tanıtım izni
- tek ebeveyn aileden ayrılamaz
- uzman hesabıyla Google
- uzman paylaşımı okunmadan ayrılma düğmesi çıkmaz
- yanlış şifre
- yasal metin güncellendi
- çıkış ve yeniden giriş
- çıkıştan vazgeç
- şifre değiştir
- şifremi unuttum

### kapsam

- adım ebeveyne de atanır, sonra kaldırılır
- destek önerileri kapatılır ve açılır
- eski sürüm güncelleme ekranında durur
- kayıtlı şablon kaldırılır, sonra geri kaydedilir
- uzman raporu Gelişim ekranından açılır
- yasal belgeler listesi

### kurulum

- yeni aile, baştan sona
- çocuğun adını düzelt

### odul

- Güneş Taşı düşür
- Güneş Taşım, yaptığım adım
- davranış kaydında açılamayan ses
- isteği nazikçe reddet
- isteği onayla
- sohbette adresi alınamayan ses kaydı
- sohbette açılamayan ses kaydı
- sohbette yazı ve çıkartma
- taş yetmeyince hediye gitmez
- yeni ödül, düzenle, sil
- çocuğa oyunda hediye
- ödülü çocuğa ver

### olay

- Bugün kartında noktaya dokununca ne bildirildiği görünür
- iki kayıt türü sorulur, kaydedilir, geçmişte görünür
- uzman form açıkken davranışı kaldırınca listeye dönülür
- uzman form açıkken türü değiştirince form takılmaz
- yanıtı kaybolan gönderim ikinci kez kaydedilmez
- üç kayıt türü ve sınır dışı sayılar

### onay

- hızlı onay, geri al, hepsini onayla
- reddet, tekrar dene, notla onayla

### rutin

- Yapılamayan sayısı kişi süzgecine uyar
- bağlantı yokken adım eklenmez, form açık kalır, sonra bir kez eklenir
- bağlantı yokken silinen adım geri gelir
- farklı zorlukta şablonlar kendi incisiyle eklenir
- form açıkken öteki ebeveynin değişikliği korunur
- hazır rutin ekle
- hazır rutin takvimde seçilen günden başlar
- saati olan adımda Serbest yok, saat silinince var
- yeni adım, düzenle, sil

### rutinler

- sürükleyip sırala
- tutamaçta ok tuşuyla sıra değişir

### saglam

- "Tümü" 200 hareketten fazlasını da toplar
- Gelişim onay bekleyen adımı söyler
- Gelişimdeki onay bağlantısı yalnız o çocuğu açar
- KVKK sekmesi değişince sayfa baştan başlar
- aile bilgisi okunamadan hesap silinemez
- bağlantı yokken açılan sohbet okundu isteğini yinelemez
- bağlantı yokken ödül formu açık kalır
- beşten çok randevu düğmeyle açılır
- davranış kaydı düğmeyle silinir
- fiyat okunamazsa hediye gitmez
- geniş ekranda kenar boşluğundan sayfa kayar
- geç gelen ödül yanıtı yeni açılan formu kapatmaz
- hediyenin fiyatı değişince gönderilmez, yeni fiyat söylenir
- kayıtlı ödülün türü değişir
- okunamayan bakiye sıfır görünmez
- okunamayan geçmiş "hareket yok" demez, Tekrar dene çalışır
- okundu yazılamazsa bildirim yeniden okunmamış olur
- paket eklendi ama karar gitmedi: yalnız yeniden iletilir
- paylaşım okunamayınca "uzmanın yok" denmez
- süresi dolan randevu teklifi görünmez
- süresi dolmuş duraklatma sınır değişikliğini engellemez
- yanıtı kaybolan hediye yeniden gönderilince çoğalmaz
- yanıtı kaybolan rutin yeniden eklenince çoğalmaz
- yanıtı kaybolan taş düşürme yeniden denenince bir kez düşer
- yanıtı kaybolan ödül yeniden verilince taş bir kez düşer
- çocuk değişince olay taslağı sıfırlanır
- öteki ebeveyn ödülü değiştirince yeniden sorar
- öteki ebeveynin kabul ettiği paket ikinci kez eklenmez

### tanışma

- sorular baştan sona

### sahip

- bırakılan kod başka girişte sorulur (Kullanma / Kodu kullan)
- bırakılan kod Başla deyince kod ekranında görünür
- geri dönülünce kod sonraki girişe geçmez
- çocuklar okunamazsa aile sorulmadan değişmez
- aile değişince okuma hatasında eski ailenin verisi kalmaz
- katıldıktan hemen sonra kapanırsa kod "kullanıldı" demez
- çocuğu olan yarım kurulumda kod önce sorulur / vazgeçerse kaldığı yer
- katılınca oyunun koşulları hemen sorulur
- kod gönderilirken ekrandan çıkılmaz
- iptal edilen Google girişinden sonra başka hesap sorulmadan katılmaz
- öteki cihazda aile değiştiyse eski aileye bakılıp geçilmez
- çocuklar geç okunursa oyunun koşulları yine sorulur (kendi koşul ekranı açıkken de)
- katılma sürerken gelen uzman bağlantısı silinmez
- kayıttan dönülüp Google ile başka hesap seçilirse sorulur
- kurulumda katılırken / vazgeçilirken gelen uzman bağlantısı silinmez
- başka sekmede yazılan kod bu girişte sorulmadan kullanılmaz
- kurulumda vazgeçilen kod sonraki açılışta yeniden sorulmaz
- kayıt ve kurulum ekranında kod düzeltilmeye başlanınca, Kod gir ekranında başka kod yazılınca eski kod silinir
- onay açıkken hesap değişirse aile değişmez
- Google'dan sayfa yenilenerek dönünce kod sorulmadan kullanılır
- bağlantı yokken uzman bağlantısı kurulumda silinmez

### uzman

- başka çocuğu da paylaş
- bugün olmadı işareti
- davet kodu, izin kutusu, paylaşım
- davet reddi
- davranış kaydı ekle
- davranış kaydında çocuk kendiliğinden seçilmez
- davranış olayı bildir
- değişiklik önerisini geri çek
- paylaşımı durdur
- randevu değiştirme isteği
- randevu iptali
- randevu saat önerisini kabul
- randevu yanıtı
- uzmanı kaldırma eski sunucuda da biter
- uzmanı kaldırınca bütün çocukların paylaşımı biter
- yanlış kod açıklar
- önceki uzmanın kayıtlarını paylaş, durdur

### öneri

- bağlantı yokken eklenmez, öneri bekler
- değişikliği isteme
- değişikliği uygula
- rutinden bir adımı çıkar, her gün yap
- rutini isteme
- rutinin hepsini ekle
- tek adımı ekle
- tek adımı isteme
- yanıtlardan adım önerisi

### şablon

- kaydet, sonra kaldır
