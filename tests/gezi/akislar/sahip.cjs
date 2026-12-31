// Davet kodunun sahibi ve yarıda kalan katılma (30 Aralık 2026, bağımsız inceleme bulguları): kod yanlış hesapta kullanılmaz,
// okunamayan veri "çocuk yok" sayılmaz, eski ailenin verisi ekranda kalmaz, istek sürerken ekrandan çıkılmaz.
module.exports = ({ akis, git, bas, yaz, bekle, esit, dogru, gorunur, db, metin, dugmeler }) => {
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
  const karsilama = (p, adim) => process.env.CIHAZ
    ? gorunur(p, /Hesabım var, giriş yap/, adim)
    : p.getByText('Başla', { exact: true }).first().waitFor({ state: 'visible', timeout: 10000 }).catch((e) => { throw new Error(adim + ': ' + e.message); });
  const cik = async (p) => { await git(p, 'Tabs', { screen: 'Aile' }); await bekle(p, 1000); await bas(p, 'Hesap', { ms: 900 }); await bas(p, 'Çıkış Yap', { ms: 700 }); await bas(p, 'Çıkış yap', { ms: 0 }); await karsilama(p, 'çıkış sonrası karşılama'); };
  const kodYaz = async (p) => { await cik(p); await bas(p, 'Başla', { ms: 700 }); await bas(p, 'Evet', { ms: 700 }); await yaz(p, 'Davet kodu', 'EVLAT2'); };
  const gir = async (p, posta) => { await yaz(p, 'E-posta', posta); await yaz(p, 'Şifre', SIFRE); await bas(p, 'Giriş yap', { ms: 2200 }); };
  const kodlaGir = async (p, posta) => { await kodYaz(p); await bas(p, 'Hesabım var, bu kodla giriş yap', { ms: 900 }); await gorunur(p, /Davet kodun EVLAT2\. Giriş yapınca/, 'kod girişte görünür'); await gir(p, posta); };
  const yenile = async (p) => { await p.reload(); await bekle(p, 2500); };
  const aile = async (p, id) => (await db(p)).profiles.find((x) => x.id === id).family_id;
  const kes = (p, v) => p.evaluate((x) => { window.__kes = x; }, v);
  const depo = (p) => p.evaluate((k) => localStorage.getItem(k), BEKLEYEN);
  const koy = (p, v) => p.evaluate(([k, v]) => localStorage.setItem(k, v), [BEKLEYEN, v]);
  const birak = async (p) => { await kodYaz(p); await bas(p, 'Devam', { ms: 900 }); await p.reload(); await karsilama(p, 'yenileme sonrası karşılama'); }; // kodu yazdı, girişi bırakıp uygulamayı kapattı

  for (const [sec, son] of [['Kullanma', 'aile-5'], ['Kodu kullan', 'demo-family']]) akis(`sahip: bırakılan kod başka girişte sorulur, ${sec}`, async (p) => {
    await birak(p); await bas(p, 'Hesabım var, giriş yap', { ms: 900 }); dogru(!/Davet kodun/.test(await metin(p)), 'bırakılan kod süren giriş sayılmamalı'); await gir(p, 'cocuksuz@ornek.test');
    await gorunur(p, /Davet kodu kullanılsın mı\?[\s\S]*EVLAT2[\s\S]*cocuksuz@ornek\.test/, 'kod ve hesap sorulur'); esit(await aile(p, 'u5'), 'aile-5', 'sorulmadan geçmemeli');
    await bas(p, sec, { ms: 1800 }); esit(await aile(p, 'u5'), son, 'seçime göre aile'); esit(await depo(p), null, 'kod silinmeli');
    if (sec === 'Kullanma') { await yenile(p); dogru(!/kullanılsın mı/.test(await metin(p)), 'yeniden sorulmamalı'); }
  }, s(TEK));
  akis('sahip: bırakılan kod Başla deyince kod ekranında görünür', async (p) => {
    await birak(p); await bas(p, 'Başla', { ms: 900 }); esit(await p.getByLabel('Davet kodu').locator('visible=true').last().inputValue(), 'EVLAT2', 'kod kutuda');
    await bas(p, 'Kodsuz devam et', { ms: 900 }); await gorunur(p, /Kayıt ol/, 'kayıt'); esit(await depo(p), null, 'kod silinmeli');
  }, s(TEK));
  akis('sahip: geri dönülünce kod sonraki girişe geçmez', async (p) => {
    await kodYaz(p); await bas(p, 'Hesabım var, bu kodla giriş yap', { ms: 900 }); await git(p, 'Welcome'); await bekle(p, 700);
    await bas(p, 'Hesabım var, giriş yap', { ms: 900 }); await gir(p, 'cocuksuz@ornek.test'); await gorunur(p, /kullanılsın mı\?/, 'sorulur'); esit(await aile(p, 'u5'), 'aile-5', 'aile');
  }, s(TEK));
  akis('sahip: çocuklar okunamazsa aile sorulmadan değişmez', async (p) => {
    await kodYaz(p); await bas(p, 'Hesabım var, bu kodla giriş yap', { ms: 900 }); await kes(p, ['children:select']); await gir(p, 'uclu@ornek.test');
    await gorunur(p, /Davet kodun kullanılamadı[\s\S]*[İi]nternet/, 'bağlantı uyarısı'); esit(await aile(p, 'u3'), 'aile-3', 'aile değişmemeli');
    await kes(p, null); await yenile(p); await gorunur(p, /Şimdiki ailenden çıkacaksın/, 'bağlantı gelince sorulur'); await bas(p, 'Vazgeç', { ms: 1200 }); esit(await aile(p, 'u3'), 'aile-3', 'vazgeçti');
  }, s(ES));
  akis('sahip: aile değişince okuma hatasında eski ailenin verisi kalmaz', async (p) => {
    await kodlaGir(p, 'uclu@ornek.test'); await gorunur(p, /Şimdiki ailenden çıkacaksın/, 'sorulur'); await kes(p, ['children:select', 'tasks:select']); await bas(p, 'Aileye geç', { ms: 1500 });
    esit(await aile(p, 'u3'), 'demo-family', 'geçti'); await bekle(p, 4000); dogru(!/Mert|Eski ailenin adımı/.test(await metin(p)), 'eski aile görünmemeli');
    await kes(p, null); await bekle(p, 5500); if (/Aileye katıldın/.test(await metin(p))) await bas(p, 'Tamam', { ms: 900 });
    if (/Koşullarımızı onayla/.test(await metin(p))) return; // yeni çocuk oyuna bağlı: koşullar geldi, demek ki okundu
    await gorunur(p, /Nazlı/, 'yeni aile kendiliğinden gelir');
  }, s(ES));
  akis('sahip: katıldıktan hemen sonra kapanırsa kod "kullanıldı" demez', async (p) => {
    await kodlaGir(p, 'cocuksuz@ornek.test'); esit(await aile(p, 'u5'), 'demo-family', 'katıldı');
    await koy(p, JSON.stringify({ key: 'EVLAT2', uid: 'u5' })); await yenile(p); await bekle(p, 1500);
    dogru(!/kullanılamadı|daha önce kullanıldı/.test(await metin(p)), 'uyarı çıkmamalı'); esit(await depo(p), null, 'kod silinmeli');
  }, s(TEK));
  akis('sahip: çocuğu olan yarım kurulumda kod önce sorulur', async (p) => {
    await kodlaGir(p, 'yarim@ornek.test'); await gorunur(p, /Şimdiki ailenden çıkacaksın/, 'sorulur'); await bas(p, 'Aileye geç', { ms: 2000 });
    await gorunur(p, /Aileye katıldın[\s\S]*Nazlı/, 'doğrudan aile'); esit(await aile(p, 'u4'), 'demo-family', 'aile');
  }, s(YARIM));
  akis('sahip: çocuğu olan yarım kurulumda vazgeçerse kaldığı yer', async (p) => {
    await kodlaGir(p, 'yarim@ornek.test'); await bas(p, 'Vazgeç', { ms: 1500 }); await gorunur(p, /Efe/, 'çocukları'); esit(await aile(p, 'u4'), 'aile-4', 'aile');
  }, s(YARIM));
  akis('sahip: katılınca oyunun koşulları hemen sorulur', async (p) => {
    await kodlaGir(p, 'cocuksuz@ornek.test'); await bekle(p, 1500); if (/Aileye katıldın/.test(await metin(p))) await bas(p, 'Tamam', { ms: 1500 });
    await gorunur(p, /Koşullarımızı onayla[\s\S]*adına[\s\S]*kabul ediyorum/, 'öne gelmeyi beklemeden');
  }, s(TEK + ONAY));
  akis('sahip: kod gönderilirken ekrandan çıkılmaz', async (p) => {
    await cik(p); await bas(p, 'Hesabım var, giriş yap', { ms: 900 }); await gir(p, 'bos@ornek.test'); await bas(p, 'Davet kodum var', { ms: 900 }); await yaz(p, 'Kod', 'EVLAT2');
    await kes(p, ['join_family@3000']); await bas(p, 'Devam', { ms: 500 }); const l = await dugmeler(p);
    dogru(!l.some((x) => (x.ad || x.yazi) === 'Geri'), 'geri olmamalı'); dogru(l.filter((x) => /Kodsuz devam/.test(x.ad || x.yazi)).every((x) => x.kapali), 'kodsuz devam kapalı olmalı');
    await kes(p, null); await gorunur(p, /./); await bekle(p, 4000); await gorunur(p, /Aileye katıldın[\s\S]*Nazlı/, 'katıldı');
  }, s(`d.families.push({ id: 'aile-6', name: null });` + kisi('u6', 'bos@ornek.test', 'aile-6', 'Ben', false)));
  // İkinci inceleme (30 Aralık 2026)
  akis('sahip: iptal edilen Google girişinden sonra başka hesap sorulmadan katılmaz', async (p) => {
    await cik(p); await koy(p, JSON.stringify({ key: 'EVLAT2' })); await yenile(p);
    await bas(p, 'Hesabım var, giriş yap', { ms: 900 }); await gir(p, 'cocuksuz@ornek.test');
    await gorunur(p, /Davet kodu kullanılsın mı\?[\s\S]*cocuksuz@ornek\.test/, 'sorulur'); esit(await aile(p, 'u5'), 'aile-5', 'sorulmadan geçmemeli');
  }, s(TEK));
  akis('sahip: öteki cihazda aile değiştiyse eski aileye bakılıp geçilmez', async (p) => {
    await cik(p); await bas(p, 'Hesabım var, giriş yap', { ms: 900 }); await gir(p, 'cocuksuz@ornek.test');
    await git(p, 'Tabs', { screen: 'Aile' }); await bekle(p, 900); await bas(p, 'Hesap', { ms: 900 }); await bas(p, /^Kod gir/, { ms: 900 }); await yaz(p, 'Kod', 'EVLAT2');
    const d = await db(p); d.profiles.find((x) => x.id === 'u5').family_id = 'aile-3'; await p.evaluate(([k, v]) => localStorage.setItem(k, v), ['pofi-onizleme-v14', JSON.stringify(d)]);
    await bas(p, 'Devam', { ms: 2500 }); await gorunur(p, /Şimdiki ailenden çıkacaksın/, 'şimdiki ailesi için sorulur'); esit(await aile(p, 'u5'), 'aile-3', 'sorulmadan geçmemeli');
  }, s(TEK + ES));
  for (const [ad, once] of [['', ONAY], [', kendi koşul ekranı açıkken', '']]) akis(`sahip: çocuklar geç okunursa oyunun koşulları yine sorulur${ad}`, async (p) => {
    await kodYaz(p); await bas(p, 'Hesabım var, bu kodla giriş yap', { ms: 900 }); await yaz(p, 'E-posta', 'cocuksuz@ornek.test'); await yaz(p, 'Şifre', SIFRE);
    await kes(p, ['join_family@2500']); await bas(p, 'Giriş yap', { ms: 1800 }); await kes(p, ['children:select']); await bekle(p, 7000);
    dogru(!/adına/.test(await metin(p)), 'çocuklar henüz okunmadı'); if (/Aileye katıldın/.test(await metin(p))) await bas(p, 'Tamam', { ms: 900 });
    await kes(p, null); await bekle(p, 9000);
    if (!once) { await p.getByRole('checkbox').first().click(); await bas(p, /^(Onayla|Kabul et|Devam)/, { ms: 2500 }); }
    await gorunur(p, /Koşullarımızı onayla[\s\S]*adına[\s\S]*kabul ediyorum/, 'okununca sorulur');
  }, s(TEK + once));
  akis('sahip: katılma sürerken gelen uzman bağlantısı silinmez', async (p) => {
    const yeni = 'a'.repeat(32);
    await kodYaz(p); await bas(p, 'Hesabım var, bu kodla giriş yap', { ms: 900 }); await yaz(p, 'E-posta', 'cocuksuz@ornek.test'); await yaz(p, 'Şifre', SIFRE);
    await kes(p, ['join_family@3000']); await bas(p, 'Giriş yap', { ms: 1800 }); await koy(p, yeni); await kes(p, null); await bekle(p, 4000);
    esit(await aile(p, 'u5'), 'demo-family', 'katıldı'); esit(await depo(p), yeni, 'yeni bağlantı durmalı');
  }, s(TEK));
  akis('sahip: kayıttan dönülüp Google ile başka hesap seçilirse sorulur', async (p) => {
    await kodYaz(p); await bas(p, 'Hesabım var, bu kodla giriş yap', { ms: 900 }); await koy(p, JSON.stringify({ key: 'EVLAT2', uid: 'ilk' }));
    await p.evaluate(() => localStorage.setItem('demo-google', 'cocuksuz@ornek.test')); await bas(p, 'Google ile devam et', { ms: 2500 });
    await gorunur(p, /Davet kodu kullanılsın mı\?[\s\S]*cocuksuz@ornek\.test/, 'sorulur'); esit(await aile(p, 'u5'), 'aile-5', 'sorulmadan geçmemeli');
  }, s(TEK));
  for (const [ad, katil] of [['katılırken', true], ['vazgeçilirken', false]]) akis(`sahip: kurulumda ${ad} gelen uzman bağlantısı silinmez`, async (p) => {
    const yeni = 'b'.repeat(32);
    await cik(p); await bas(p, 'Hesabım var, giriş yap', { ms: 900 }); await gir(p, 'bos@ornek.test'); await bas(p, 'Davet kodum var', { ms: 900 });
    if (katil) { await yaz(p, 'Kod', 'EVLAT2'); await kes(p, ['join_family@3000']); await bas(p, 'Devam', { ms: 500 }); await koy(p, yeni); await kes(p, null); await bekle(p, 4000); await gorunur(p, /Aileye katıldın/, 'katıldı'); }
    else { await koy(p, yeni); await bas(p, /^Kodsuz devam/, { ms: 900 }); }
    esit(await depo(p), yeni, 'yeni bağlantı durmalı');
  }, s(`d.families.push({ id: 'aile-6', name: null });` + kisi('u6', 'bos@ornek.test', 'aile-6', 'Ben', false)));
  akis('sahip: başka sekmede yazılan kod bu girişte sorulmadan kullanılmaz', async (p) => {
    await kodYaz(p); await bas(p, 'Hesabım var, bu kodla giriş yap', { ms: 900 }); await koy(p, JSON.stringify({ key: 'BASKA3' })); await gir(p, 'cocuksuz@ornek.test');
    await gorunur(p, /Davet kodu kullanılsın mı\?[\s\S]*BASKA3[\s\S]*cocuksuz@ornek\.test/, 'hangi kod olduğu sorulur'); await bas(p, 'Kullanma', { ms: 1200 }); esit(await aile(p, 'u5'), 'aile-5', 'aile'); esit(await depo(p), null, 'kod silinmeli');
  }, s(TEK));
  akis('sahip: kurulumda vazgeçilen kod sonraki açılışta yeniden sorulmaz', async (p) => {
    await kodYaz(p); await bas(p, 'Hesabım var, bu kodla giriş yap', { ms: 900 }); await yaz(p, 'E-posta', 'yarim@ornek.test'); await yaz(p, 'Şifre', SIFRE); await kes(p, ['claim_clinic_invite']); await bas(p, 'Giriş yap', { ms: 2500 });
    await gorunur(p, /İnternet|bağlan/i, 'ağ hatası kod ekranında'); await kes(p, null); await bas(p, 'Devam', { ms: 1500 }); await bas(p, 'Vazgeç', { ms: 1000 }); esit(await depo(p), null, 'kod silinmeli'); esit(await aile(p, 'u4'), 'aile-4', 'aile');
    await yenile(p); dogru(!/Şimdiki ailenden çıkacaksın/.test(await metin(p)), 'yeniden sorulmamalı');
  }, s(YARIM));
  akis('sahip: kurulumda kod düzeltilmeye başlanınca eski kod silinir', async (p) => {
    await kodYaz(p); await bas(p, 'Hesabım var, bu kodla giriş yap', { ms: 900 }); await yaz(p, 'E-posta', 'bos@ornek.test'); await yaz(p, 'Şifre', SIFRE); await kes(p, ['claim_clinic_invite']); await bas(p, 'Giriş yap', { ms: 2500 });
    await kes(p, null); await yaz(p, 'Kod', 'YOKYO'); await bekle(p, 400); esit(await depo(p), null, 'eski kod silinmeli'); await yenile(p); esit(await aile(p, 'u6'), 'aile-6', 'eski kodla katılmamalı');
  }, s(`d.families.push({ id: 'aile-6', name: null });` + kisi('u6', 'bos@ornek.test', 'aile-6', 'Ben', false)));
  akis('sahip: onay açıkken hesap değişirse aile değişmez', async (p) => {
    await kodlaGir(p, 'uclu@ornek.test'); await gorunur(p, /Şimdiki ailenden çıkacaksın/, 'soru');
    const d = await db(p); d.sessions.parent = { user: { id: 'u5', email: 'cocuksuz@ornek.test' }, access_token: 'demo' }; await p.evaluate(([k, v]) => localStorage.setItem(k, v), ['pofi-onizleme-v14', JSON.stringify(d)]);
    await bas(p, 'Aileye geç', { ms: 2000 }); esit(await aile(p, 'u5'), 'aile-5', 'yeni hesap'); esit(await aile(p, 'u3'), 'aile-3', 'eski hesap');
  }, s(TEK + ES));
  akis('sahip: Kod gir ekranında başka kod yazılınca bekleyen kod silinir', async (p) => {
    await kodYaz(p); await bas(p, 'Hesabım var, bu kodla giriş yap', { ms: 900 }); await yaz(p, 'E-posta', 'cocuksuz@ornek.test'); await yaz(p, 'Şifre', SIFRE); await kes(p, ['claim_clinic_invite']); await bas(p, 'Giriş yap', { ms: 2500 }); await bas(p, 'Tamam', { ms: 700 }); await kes(p, null);
    await git(p, 'Tabs', { screen: 'Aile' }); await bekle(p, 900); await bas(p, 'Hesap', { ms: 900 }); await bas(p, /^Kod gir/, { ms: 900 }); await yaz(p, 'Kod', 'YOKYOK'); await bas(p, 'Devam', { ms: 1500 }); esit(await depo(p), null, 'eski kod silinmeli');
    await yenile(p); esit(await aile(p, 'u5'), 'aile-5', 'eski kodla katılmamalı');
  }, s(TEK + ONAY));
  akis('sahip: onay bekleyen kayıtta kod düzeltilmeye başlanınca eski kod silinir', async (p) => {
    await cik(p); await koy(p, JSON.stringify({ key: 'EVLAT2', uid: 'u5' })); await yenile(p);
    await bas(p, 'Başla', { ms: 900 }); await yaz(p, 'Davet kodu', 'YOKYO'); await bekle(p, 400); esit(await depo(p), null, 'eski kod silinmeli');
  }, s(TEK));
  if (!process.env.CIHAZ) akis("sahip: Google'dan sayfa yenilenerek dönünce kod sorulmadan kullanılır", async (p) => {
    await kodYaz(p); await bas(p, 'Hesabım var, bu kodla giriş yap', { ms: 900 }); await p.evaluate(() => { sessionStorage.setItem('invite-flow', 'EVLAT2'); localStorage.setItem('demo-google', 'cocuksuz@ornek.test'); });
    await p.goto(p.url().split('?')[0] + '?google=1&code=demo-google-1'); await bekle(p, 4500);
    dogru(!/kullanılsın mı/.test(await metin(p)), 'sorulmamalı'); esit(await aile(p, 'u5'), 'demo-family', 'katıldı'); esit(await depo(p), null, 'kod silinmeli');
  }, s(TEK + ONAY));
  akis('sahip: bağlantı yokken uzman bağlantısı kurulumda silinmez', async (p) => {
    const bag = 'b'.repeat(32); await cik(p); await koy(p, JSON.stringify({ key: bag })); await yenile(p); await bas(p, 'Hesabım var, giriş yap', { ms: 900 });
    await yaz(p, 'E-posta', 'bos@ornek.test'); await yaz(p, 'Şifre', SIFRE); await kes(p, ['claim_clinic_invite']); await bas(p, 'Giriş yap', { ms: 2500 }); dogru((await depo(p) || '').includes(bag), 'bağlantı durmalı'); await kes(p, null);
  }, s(`d.families.push({ id: 'aile-6', name: null });` + kisi('u6', 'bos@ornek.test', 'aile-6', 'Ben', false)));
};
