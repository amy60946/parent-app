// Davet kodunun sahibi ve yarıda kalan katılma (30 Aralık 2026, bağımsız inceleme bulguları): kod yanlış hesapta kullanılmaz,
// okunamayan veri "çocuk yok" sayılmaz, eski ailenin verisi ekranda kalmaz, istek sürerken ekrandan çıkılmaz.
module.exports = ({ akis, git, bas: tikla, yaz, bekle, esit, dogru, cagrilar, db, metin, dugmeler }) => {
  // Süre yalnız üst sınır. Ekran, depo ve deneme sunucusu farklı anlarda güncellenir.
  const olanaDek = async (p, kontrol, ne) => {
    const son = Date.now() + 20000;
    while (!(await kontrol())) {
      dogru(Date.now() < son, ne + ' beklenirken süre doldu: ' + (await metin(p)).slice(-350));
      await bekle(p, 150);
    }
  };
  const bas = (p, ad, ayar = { ms: 0 }) => tikla(p, ad, ayar);
  const gorunur = (p, re, ne) => olanaDek(p, async () => re.test(await metin(p)), ne || String(re));
  const katildi = async (p) => {
    await gorunur(p, /Aileye katıldın|Davet kodun kullanılamadı/, 'katılma yanıtı');
    const ekran = await metin(p);
    dogru(/Aileye katıldın/.test(ekran), 'katılma tamamlanmadı: ' + ekran.slice(-350));
  };
  const silindi = (p) => olanaDek(p, async () => (await depo(p)) === null, 'kod silinmeli');
  // Önizleme önce üyeliği yazar, geciktirilen yanıtı döndürünce çağrıyı kaydeder.
  const katilirken = async (p, id) => {
    await olanaDek(p, async () => (await aile(p, id)) === 'demo-family', 'katılma isteği');
    dogru(!(await cagrilar(p)).some((x) => x.ad === 'join_family'), 'katılma yanıtı henüz gelmemeli');
  };
  const SIFRE = 'Deneme1234', BEKLEYEN = 'pending-clinic-invite';
  const kisi = (id, posta, fam, ad, bitti = true) => `d.users.push({ id: '${id}', email: '${posta}', password: '${SIFRE}', meta: {} }); d.profiles.push({ id: '${id}', family_id: '${fam}', nickname: '${ad}', name: '${ad}', avatar: 'erkek', setup_completed_at: ${bitti ? 'new Date().toISOString()' : 'null'} });`;
  const cocuk = (id, fam, ad) => `d.children.push({ ...d.children[0], id: '${id}', family_id: '${fam}', name: '${ad}', user_id: null });`;
  const KOD = `d.invite_codes.push({ code: 'EVLAT2', family_id: 'demo-family', kind: 'parent', child_id: null, created_by: 'demo-user', created_at: new Date().toISOString(), expires_at: new Date(Date.now() + 9e5).toISOString(), used_at: null, used_by: null });`;
  const TEK = `d.families.push({ id: 'aile-5', name: null });` + kisi('u5', 'cocuksuz@ornek.test', 'aile-5', 'Can');
  const ONAY = `d.legal_documents.filter((x) => x.apps.includes('parent')).forEach((x) => d.legal_acceptances.push({ user_id: 'u5', doc_key: x.key, version: x.version, app: 'parent', accepted_at: new Date().toISOString() }));`; // kendi koşulları önceden onaylı
  const ES = `d.families.push({ id: 'aile-3', name: null });` + kisi('u3', 'uclu@ornek.test', 'aile-3', 'Ali') + kisi('es-3', 'es3@ornek.test', 'aile-3', 'Es') + cocuk('c-3', 'aile-3', 'Mert')
    + `d.tasks.push({ ...d.tasks[0], id: 't-3', family_id: 'aile-3', title: 'Eski ailenin adımı' }); d.task_assignments.push({ ...d.task_assignments[0], task_id: 't-3', child_id: 'c-3' });`;
  const YARIM = `d.families.push({ id: 'aile-4', name: null });` + kisi('u4', 'yarim@ornek.test', 'aile-4', 'Ben', false) + kisi('es-4', 'es4@ornek.test', 'aile-4', 'Es') + cocuk('c-4', 'aile-4', 'Efe');
  const s = (v) => ({ veri: KOD + v });
  const { cik, cikisSonrasiYenile } = require('./cikis.cjs')({ git, bas, bekle, gorunur, db, dogru });
  const girisAc = async (p) => {
    await bas(p, 'Hesabım var, giriş yap');
    await gorunur(p, /Ebeveyn girişi/);
  };
  const kodEkrani = async (p) => {
    await git(p, 'Tabs', { screen: 'Aile' }); await gorunur(p, /Hesap/);
    await bas(p, 'Hesap'); await gorunur(p, /Kod gir/);
    await bas(p, /^Kod gir/); await gorunur(p, /Eşinden ya da uzmanından/);
  };
  const kodYaz = async (p) => { await cik(p); await bas(p, 'Başla'); await gorunur(p, /Davet kodun var mı/); await bas(p, 'Evet'); await gorunur(p, /Davet kodunu yaz/); await yaz(p, 'Davet kodu', 'EVLAT2'); };
  const gir = async (p, posta) => { await yaz(p, 'E-posta', posta); await yaz(p, 'Şifre', SIFRE); await bas(p, 'Giriş yap'); };
  const kodlaGirisAc = async (p) => {
    await bas(p, 'Hesabım var, bu kodla giriş yap');
    await gorunur(p, /Davet kodun EVLAT2\. Giriş yapınca/, 'kod girişte görünür');
  };
  const kodlaGir = async (p, posta) => { await kodYaz(p); await kodlaGirisAc(p); await gir(p, posta); };
  const aile = async (p, id) => (await db(p)).profiles.find((x) => x.id === id).family_id;
  const kes = (p, v) => p.evaluate((x) => { window.__kes = x; }, v);
  const cocuklariYenidenOku = async (p) => {
    const onceki = (await cagrilar(p)).length;
    await kes(p, null);
    await olanaDek(p, async () => (await cagrilar(p)).slice(onceki).some((x) => x.ad === 'children:select' && !x.hata), 'çocukların yeniden okunması');
  };
  const depo = (p) => p.evaluate((k) => localStorage.getItem(k), BEKLEYEN);
  const koy = (p, v) => p.evaluate(([k, v]) => localStorage.setItem(k, v), [BEKLEYEN, v]);
  const birak = async (p) => { await kodYaz(p); await bas(p, 'Devam'); await gorunur(p, /Davet kodun EVLAT2/); await cikisSonrasiYenile(p); }; // kodu yazdı, girişi bırakıp uygulamayı kapattı

  for (const [sec, son] of [['Kullanma', 'aile-5'], ['Kodu kullan', 'demo-family']]) akis(`sahip: bırakılan kod başka girişte sorulur, ${sec}`, async (p) => {
    await birak(p); await girisAc(p); dogru(!/Davet kodun/.test(await metin(p)), 'bırakılan kod süren giriş sayılmamalı'); await gir(p, 'cocuksuz@ornek.test');
    await gorunur(p, /Davet kodu kullanılsın mı\?[\s\S]*EVLAT2[\s\S]*cocuksuz@ornek\.test/, 'kod ve hesap sorulur'); esit(await aile(p, 'u5'), 'aile-5', 'sorulmadan geçmemeli');
    await bas(p, sec); if (sec === 'Kodu kullan') await katildi(p); else await silindi(p); esit(await aile(p, 'u5'), son, 'seçime göre aile'); esit(await depo(p), null, 'kod silinmeli');
    if (sec === 'Kullanma') { await p.reload(); await gorunur(p, /Koşullarımızı onayla/); dogru(!/kullanılsın mı/.test(await metin(p)), 'yeniden sorulmamalı'); }
  }, s(TEK));
  akis('sahip: bırakılan kod Başla deyince kod ekranında görünür', async (p) => {
    await birak(p); await bas(p, 'Başla'); await gorunur(p, /Davet kodunu yaz/); esit(await p.getByLabel('Davet kodu').locator('visible=true').last().inputValue(), 'EVLAT2', 'kod kutuda');
    await bas(p, 'Kodsuz devam et'); await gorunur(p, /Kayıt ol/, 'kayıt'); esit(await depo(p), null, 'kod silinmeli');
  }, s(TEK));
  akis('sahip: geri dönülünce kod sonraki girişe geçmez', async (p) => {
    await kodYaz(p); await kodlaGirisAc(p); await git(p, 'Welcome'); await gorunur(p, /Hesabım var, giriş yap/);
    await girisAc(p); await gir(p, 'cocuksuz@ornek.test'); await gorunur(p, /kullanılsın mı\?/, 'sorulur'); esit(await aile(p, 'u5'), 'aile-5', 'aile');
  }, s(TEK));
  if (!process.env.CIHAZ) akis('sahip: kod yazılamazsa Google bekler, e-postayla katılır', async (p) => {
    await kodYaz(p);
    await p.evaluate((key) => {
      const set = Storage.prototype.setItem;
      Storage.prototype.setItem = function (k, v) {
        if (k === key) throw new Error('Depo dolu');
        return set.call(this, k, v);
      };
    }, BEKLEYEN);
    await kodlaGirisAc(p); esit(await depo(p), null, 'kod yazılmadı');
    await bas(p, 'Google ile devam et'); await gorunur(p, /Davet kodun kaydedilemedi/); await bas(p, 'Tamam');
    await gir(p, 'cocuksuz@ornek.test'); await katildi(p);
    esit(await aile(p, 'u5'), 'demo-family', 'bellekteki kodla katıldı');
  }, s(TEK + ONAY));
  akis('sahip: ağ gelince Tekrar dene aile değişimini yeniden sorar', async (p) => {
    await kodYaz(p); await kodlaGirisAc(p); await kes(p, ['join_family']); await gir(p, 'uclu@ornek.test');
    await gorunur(p, /Şimdiki ailenden çıkacaksın/); await bas(p, 'Aileye geç');
    await gorunur(p, /Tekrar dene/); esit(await aile(p, 'u3'), 'aile-3', 'henüz katılmadı');
    await kes(p, null); await bas(p, 'Tekrar dene');
    await gorunur(p, /Şimdiki ailenden çıkacaksın/); await bas(p, 'Aileye geç'); await katildi(p);
    esit(await aile(p, 'u3'), 'demo-family', 'yeniden deneyince katıldı'); await silindi(p);
    esit((await cagrilar(p)).filter((x) => x.ad === 'join_family').length, 2, 'her denemede tek istek');
  }, s(ES));
  akis('sahip: çocuklar okunamazsa aile sorulmadan değişmez', async (p) => {
    await kodYaz(p); await kodlaGirisAc(p); await kes(p, ['children:select']); await gir(p, 'uclu@ornek.test');
    await gorunur(p, /Davet kodun kullanılamadı[\s\S]*[İi]nternet/, 'bağlantı uyarısı'); esit(await aile(p, 'u3'), 'aile-3', 'aile değişmemeli');
    await kes(p, null); await p.reload(); await gorunur(p, /Şimdiki ailenden çıkacaksın/, 'bağlantı gelince sorulur'); await bas(p, 'Vazgeç'); await silindi(p); esit(await aile(p, 'u3'), 'aile-3', 'vazgeçti');
  }, s(ES));
  akis('sahip: aile değişince okuma hatasında eski ailenin verisi kalmaz', async (p) => {
    await kodlaGir(p, 'uclu@ornek.test'); await gorunur(p, /Şimdiki ailenden çıkacaksın/, 'sorulur'); await kes(p, ['children:select', 'tasks:select']); await bas(p, 'Aileye geç');
    await katildi(p); esit(await aile(p, 'u3'), 'demo-family', 'geçti'); dogru(!/Mert|Eski ailenin adımı/.test(await metin(p)), 'eski aile görünmemeli');
    await bas(p, 'Tamam'); await cocuklariYenidenOku(p);
    await gorunur(p, /Koşullarımızı onayla|Nazlı/, 'yeni aile kendiliğinden gelir');
  }, s(ES));
  akis('sahip: katıldıktan hemen sonra kapanırsa kod "kullanıldı" demez', async (p) => {
    await kodlaGir(p, 'cocuksuz@ornek.test'); await katildi(p); esit(await aile(p, 'u5'), 'demo-family', 'katıldı');
    await koy(p, JSON.stringify({ key: 'EVLAT2', uid: 'u5' })); await p.reload(); await katildi(p);
    dogru(!/kullanılamadı|daha önce kullanıldı/.test(await metin(p)), 'uyarı çıkmamalı'); esit(await depo(p), null, 'kod silinmeli');
  }, s(TEK));
  akis('sahip: çocuğu olan yarım kurulumda kod önce sorulur', async (p) => {
    await kodlaGir(p, 'yarim@ornek.test'); await gorunur(p, /Şimdiki ailenden çıkacaksın/, 'sorulur'); await bas(p, 'Aileye geç');
    await gorunur(p, /Aileye katıldın[\s\S]*Nazlı/, 'doğrudan aile'); esit(await aile(p, 'u4'), 'demo-family', 'aile');
  }, s(YARIM));
  akis('sahip: çocuğu olan yarım kurulumda vazgeçerse kaldığı yer', async (p) => {
    await kodlaGir(p, 'yarim@ornek.test'); await gorunur(p, /Şimdiki ailenden çıkacaksın/); await bas(p, 'Vazgeç'); await gorunur(p, /Efe/, 'çocukları'); esit(await aile(p, 'u4'), 'aile-4', 'aile');
  }, s(YARIM));
  akis('sahip: katılınca oyunun koşulları hemen sorulur', async (p) => {
    await kodlaGir(p, 'cocuksuz@ornek.test'); await katildi(p); await bas(p, 'Tamam');
    await gorunur(p, /Koşullarımızı onayla[\s\S]*adına[\s\S]*kabul ediyorum/, 'öne gelmeyi beklemeden');
  }, s(TEK + ONAY));
  akis('sahip: kod gönderilirken ekrandan çıkılmaz', async (p) => {
    await cik(p); await girisAc(p); await gir(p, 'bos@ornek.test'); await gorunur(p, /Davet kodum var/); await bas(p, 'Davet kodum var'); await gorunur(p, /Kodu yaz/); await yaz(p, 'Kod', 'EVLAT2');
    await kes(p, ['join_family@3000']); await bas(p, 'Devam'); await katilirken(p, 'u6'); const l = await dugmeler(p);
    dogru(!l.some((x) => (x.ad || x.yazi) === 'Geri'), 'geri olmamalı'); dogru(l.filter((x) => /Kodsuz devam/.test(x.ad || x.yazi)).every((x) => x.kapali), 'kodsuz devam kapalı olmalı');
    await kes(p, null); await gorunur(p, /Aileye katıldın[\s\S]*Nazlı/, 'katıldı');
  }, s(`d.families.push({ id: 'aile-6', name: null });` + kisi('u6', 'bos@ornek.test', 'aile-6', 'Ben', false)));
  // İkinci inceleme (30 Aralık 2026)
  akis('sahip: iptal edilen Google girişinden sonra başka hesap sorulmadan katılmaz', async (p) => {
    await cik(p); await koy(p, JSON.stringify({ key: 'EVLAT2' })); await cikisSonrasiYenile(p);
    await girisAc(p); await gir(p, 'cocuksuz@ornek.test');
    await gorunur(p, /Davet kodu kullanılsın mı\?[\s\S]*cocuksuz@ornek\.test/, 'sorulur'); esit(await aile(p, 'u5'), 'aile-5', 'sorulmadan geçmemeli');
  }, s(TEK));
  akis('sahip: öteki cihazda aile değiştiyse eski aileye bakılıp geçilmez', async (p) => {
    await cik(p); await girisAc(p); await gir(p, 'cocuksuz@ornek.test'); await gorunur(p, /Bugün/);
    await kodEkrani(p); await yaz(p, 'Kod', 'EVLAT2');
    const d = await db(p); d.profiles.find((x) => x.id === 'u5').family_id = 'aile-3'; await p.evaluate(([k, v]) => localStorage.setItem(k, v), ['pofi-onizleme-v14', JSON.stringify(d)]);
    await bas(p, 'Devam'); await gorunur(p, /Şimdiki ailenden çıkacaksın/, 'şimdiki ailesi için sorulur'); esit(await aile(p, 'u5'), 'aile-3', 'sorulmadan geçmemeli');
  }, s(TEK + ES + ONAY));
  for (const [ad, once] of [['', ONAY], [', kendi koşul ekranı açıkken', '']]) akis(`sahip: çocuklar geç okunursa oyunun koşulları yine sorulur${ad}`, async (p) => {
    await kodYaz(p); await kodlaGirisAc(p); await yaz(p, 'E-posta', 'cocuksuz@ornek.test'); await yaz(p, 'Şifre', SIFRE);
    await kes(p, ['join_family@2500']); await bas(p, 'Giriş yap'); await katilirken(p, 'u5'); await kes(p, ['children:select']); await katildi(p);
    dogru(!/adına/.test(await metin(p)), 'çocuklar henüz okunmadı'); await bas(p, 'Tamam');
    await cocuklariYenidenOku(p);
    if (!once) { await p.getByRole('checkbox').first().click(); await bas(p, /^(Onayla|Kabul et|Devam)/); }
    await gorunur(p, /Koşullarımızı onayla[\s\S]*adına[\s\S]*kabul ediyorum/, 'okununca sorulur');
  }, s(TEK + once));
  akis('sahip: katılma sürerken gelen uzman bağlantısı silinmez', async (p) => {
    const yeni = 'a'.repeat(32);
    await kodYaz(p); await kodlaGirisAc(p); await yaz(p, 'E-posta', 'cocuksuz@ornek.test'); await yaz(p, 'Şifre', SIFRE);
    await kes(p, ['join_family@3000']); await bas(p, 'Giriş yap'); await katilirken(p, 'u5'); await koy(p, yeni); await kes(p, null); await katildi(p);
    esit(await aile(p, 'u5'), 'demo-family', 'katıldı'); esit(await depo(p), yeni, 'yeni bağlantı durmalı');
  }, s(TEK));
  akis('sahip: kayıttan dönülüp Google ile başka hesap seçilirse sorulur', async (p) => {
    await kodYaz(p); await kodlaGirisAc(p); await koy(p, JSON.stringify({ key: 'EVLAT2', uid: 'ilk' }));
    await p.evaluate(() => localStorage.setItem('demo-google', 'cocuksuz@ornek.test')); await bas(p, 'Google ile devam et');
    await gorunur(p, /Davet kodu kullanılsın mı\?[\s\S]*cocuksuz@ornek\.test/, 'sorulur'); esit(await aile(p, 'u5'), 'aile-5', 'sorulmadan geçmemeli');
  }, s(TEK));
  for (const [ad, katil] of [['katılırken', true], ['vazgeçilirken', false]]) akis(`sahip: kurulumda ${ad} gelen uzman bağlantısı silinmez`, async (p) => {
    const yeni = 'b'.repeat(32);
    await cik(p); await girisAc(p); await gir(p, 'bos@ornek.test'); await gorunur(p, /Davet kodum var/); await bas(p, 'Davet kodum var'); await gorunur(p, /Kodu yaz/);
    if (katil) { await yaz(p, 'Kod', 'EVLAT2'); await kes(p, ['join_family@3000']); await bas(p, 'Devam'); await katilirken(p, 'u6'); await koy(p, yeni); await kes(p, null); await gorunur(p, /Aileye katıldın/, 'katıldı'); }
    else { await koy(p, yeni); await bas(p, /^Kodsuz devam/); await gorunur(p, /Davet kodum var/); }
    esit(await depo(p), yeni, 'yeni bağlantı durmalı');
  }, s(`d.families.push({ id: 'aile-6', name: null });` + kisi('u6', 'bos@ornek.test', 'aile-6', 'Ben', false)));
  akis('sahip: başka sekmede yazılan kod bu girişte sorulmadan kullanılmaz', async (p) => {
    await kodYaz(p); await kodlaGirisAc(p); await koy(p, JSON.stringify({ key: 'BASKA3' })); await gir(p, 'cocuksuz@ornek.test');
    await gorunur(p, /Davet kodu kullanılsın mı\?[\s\S]*BASKA3[\s\S]*cocuksuz@ornek\.test/, 'hangi kod olduğu sorulur'); await bas(p, 'Kullanma'); await silindi(p); esit(await aile(p, 'u5'), 'aile-5', 'aile'); esit(await depo(p), null, 'kod silinmeli');
  }, s(TEK));
  akis('sahip: kurulumda vazgeçilen kod sonraki açılışta yeniden sorulmaz', async (p) => {
    await kodYaz(p); await kodlaGirisAc(p); await yaz(p, 'E-posta', 'yarim@ornek.test'); await yaz(p, 'Şifre', SIFRE); await kes(p, ['claim_clinic_invite']); await bas(p, 'Giriş yap');
    await gorunur(p, /Davet kodun kullanılamadı[\s\S]*(İnternet|bağlan)/i, 'ağ hatası kod ekranında'); await kes(p, null); await bas(p, 'Devam'); await gorunur(p, /Şimdiki ailenden çıkacaksın/); await bas(p, 'Vazgeç'); await silindi(p); esit(await depo(p), null, 'kod silinmeli'); esit(await aile(p, 'u4'), 'aile-4', 'aile');
    await p.reload(); await gorunur(p, /Efe/); dogru(!/Şimdiki ailenden çıkacaksın/.test(await metin(p)), 'yeniden sorulmamalı');
  }, s(YARIM));
  akis('sahip: kurulumda kod düzeltilmeye başlanınca eski kod silinir', async (p) => {
    await kodYaz(p); await kodlaGirisAc(p); await yaz(p, 'E-posta', 'bos@ornek.test'); await yaz(p, 'Şifre', SIFRE); await kes(p, ['claim_clinic_invite']); await bas(p, 'Giriş yap');
    await gorunur(p, /Davet kodun kullanılamadı/); await kes(p, null); await yaz(p, 'Kod', 'YOKYO'); await silindi(p); esit(await depo(p), null, 'eski kod silinmeli'); await p.reload(); await gorunur(p, /Davet kodum var/); esit(await aile(p, 'u6'), 'aile-6', 'eski kodla katılmamalı');
  }, s(`d.families.push({ id: 'aile-6', name: null });` + kisi('u6', 'bos@ornek.test', 'aile-6', 'Ben', false)));
  akis('sahip: onay açıkken hesap değişirse aile değişmez', async (p) => {
    await kodlaGir(p, 'uclu@ornek.test'); await gorunur(p, /Şimdiki ailenden çıkacaksın/, 'soru');
    const d = await db(p); d.sessions.parent = { user: { id: 'u5', email: 'cocuksuz@ornek.test' }, access_token: 'demo' }; await p.evaluate(([k, v]) => localStorage.setItem(k, v), ['pofi-onizleme-v14', JSON.stringify(d)]);
    await bas(p, 'Aileye geç'); await gorunur(p, /başka bir hesaba geçildi/); esit(await aile(p, 'u5'), 'aile-5', 'yeni hesap'); esit(await aile(p, 'u3'), 'aile-3', 'eski hesap');
  }, s(TEK + ES));
  akis('sahip: Kod gir ekranında başka kod yazılınca bekleyen kod silinir', async (p) => {
    await kodYaz(p); await kodlaGirisAc(p); await yaz(p, 'E-posta', 'cocuksuz@ornek.test'); await yaz(p, 'Şifre', SIFRE); await kes(p, ['claim_clinic_invite']); await bas(p, 'Giriş yap'); await gorunur(p, /Davet kodun kullanılamadı/); await bas(p, 'Vazgeç'); await gorunur(p, /Bugün/); await kes(p, null);
    await kodEkrani(p); await yaz(p, 'Kod', 'YOKYOK'); await bas(p, 'Devam'); await silindi(p); esit(await depo(p), null, 'eski kod silinmeli');
    await p.reload(); await gorunur(p, /Bugün/); esit(await aile(p, 'u5'), 'aile-5', 'eski kodla katılmamalı');
  }, s(TEK + ONAY));
  akis('sahip: onay bekleyen kayıtta kod düzeltilmeye başlanınca eski kod silinir', async (p) => {
    await cik(p); await koy(p, JSON.stringify({ key: 'EVLAT2', uid: 'u5' })); await cikisSonrasiYenile(p);
    await bas(p, 'Başla'); await gorunur(p, /Davet kodunu yaz/); await yaz(p, 'Davet kodu', 'YOKYO'); await silindi(p); esit(await depo(p), null, 'eski kod silinmeli');
  }, s(TEK));
  if (!process.env.CIHAZ) for (const gecikme of [0, 6000]) akis("sahip: Google'dan sayfa yenilenerek dönünce kod sorulmadan kullanılır" + (gecikme ? ' (yavaş yanıt)' : ''), async (p) => {
    await kodYaz(p); await kodlaGirisAc(p); await p.evaluate(() => { sessionStorage.setItem('invite-flow', 'EVLAT2'); localStorage.setItem('demo-google', 'cocuksuz@ornek.test'); });
    if (gecikme) await p.addInitScript((ms) => { window.__kes = ['claim_clinic_invite@' + ms]; }, gecikme);
    await p.goto(p.url().split('?')[0] + '?google=1&code=demo-google-1'); await katildi(p);
    dogru(!/kullanılsın mı/.test(await metin(p)), 'sorulmamalı'); esit(await aile(p, 'u5'), 'demo-family', 'katıldı'); esit(await depo(p), null, 'kod silinmeli');
  }, s(TEK + ONAY));
  akis('sahip: bağlantı yokken uzman bağlantısı kurulumda silinmez', async (p) => {
    const bag = 'b'.repeat(32); await cik(p); await koy(p, JSON.stringify({ key: bag })); await cikisSonrasiYenile(p); await girisAc(p);
    await yaz(p, 'E-posta', 'bos@ornek.test'); await yaz(p, 'Şifre', SIFRE); await kes(p, ['claim_clinic_invite']); await bas(p, 'Giriş yap'); await gorunur(p, /Uzman daveti açılamadı/); dogru((await depo(p) || '').includes(bag), 'bağlantı durmalı'); await kes(p, null);
  }, s(`d.families.push({ id: 'aile-6', name: null });` + kisi('u6', 'bos@ornek.test', 'aile-6', 'Ben', false)));
};
