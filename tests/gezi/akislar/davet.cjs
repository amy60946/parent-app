// Davet kodu: girişten önce yazılan kod, ikinci ebeveynin aileye katılması (Oguz, 30 Aralık 2026), kodun kullanılamadığı durumlar
module.exports = ({ akis, git, bas, yaz, bekle, esit, dogru, gorunur, db, metin, dugmeler }) => {
  const SIFRE = 'Deneme1234', YENI = 'es@ornek.test';
  const kod = (code, fam, sure = 15, ek = '') => `d.invite_codes.push({ code: '${code}', family_id: '${fam}', kind: 'parent', child_id: null, created_by: 'demo-user', created_at: new Date().toISOString(), expires_at: new Date(Date.now() + ${sure} * 60000).toISOString(), used_at: null ${ek} });`;
  const VERI = kod('EVLAT2', 'demo-family') + kod('BITTI2', 'demo-family', -1) + kod('KULLN2', 'demo-family', 15, ', used_at: new Date().toISOString()')
    + `d.families.push({ id: 'aile-bos', name: null }); d.profiles.push({ id: 'bos-anne', family_id: 'aile-bos', nickname: 'Anne', name: 'Bos', avatar: 'kadın', setup_completed_at: new Date().toISOString() });` + kod('BOSAL2', 'aile-bos')
    + `d.families.push({ id: 'aile-3', name: null }); d.users.push({ id: 'u3', email: 'uclu@ornek.test', password: '${SIFRE}', meta: {} });
       d.profiles.push({ id: 'u3', family_id: 'aile-3', nickname: 'Baba', name: 'Ali', avatar: 'erkek', setup_completed_at: new Date().toISOString() }); d.children.push({ ...d.children[0], id: 'c-3', family_id: 'aile-3', name: 'Mert', user_id: null });`;
  const ESLI = VERI + `d.profiles.push({ id: 'es-3', family_id: 'aile-3', nickname: 'Anne', name: 'Es', avatar: 'kadın' });`;
  const s = { veri: VERI };
  const adlar = async (p) => (await dugmeler(p)).map((x) => x.ad || x.yazi);
  const cik = async (p) => { await git(p, 'Tabs', { screen: 'Aile' }); await bekle(p, 1000); await bas(p, 'Hesap', { ms: 900 }); await bas(p, 'Çıkış Yap', { ms: 700 }); await bas(p, 'Çıkış yap', { ms: 1200 }); };
  const kodYaz = async (p, k) => { await cik(p); await bas(p, 'Başla', { ms: 700 }); await bas(p, 'Evet', { ms: 700 }); await yaz(p, 'Davet kodu', k); };
  const onay = async (p) => { await p.getByRole('checkbox').locator('visible=true').last().click({ position: { x: 12, y: 11 }, force: true }); await bekle(p, 300); };
  const kayit = async (p) => { await yaz(p, 'Adın', 'Deniz'); await yaz(p, 'E-posta', YENI); await yaz(p, 'Şifre (en az 8 karakter)', SIFRE); await onay(p); await bas(p, 'Kayıt ol', { ms: 2200 }); };
  const kodla = async (p, k) => { await kodYaz(p, k); await bas(p, 'Devam', { ms: 900 }); };
  const giris = async (p, k) => { await kodYaz(p, k); await bas(p, 'Hesabım var, bu kodla giriş yap', { ms: 900 }); await yaz(p, 'E-posta', 'uclu@ornek.test'); await yaz(p, 'Şifre', SIFRE); await bas(p, 'Giriş yap', { ms: 2200 }); };
  const ben = async (p, posta = YENI) => { const d = await db(p); const u = d.users.find((x) => x.email === posta); return d.profiles.find((x) => x.id === u?.id); };
  const soruYok = async (p) => { const m = await metin(p); dogru(!/Başlayalım|Çocuğunu ekle|Uzman daveti/.test(m), `soru ya da uzman yazısı çıktı: ${m.slice(-200)}`); };
  const bitir = async (p) => { await yaz(p, 'Takma adın', 'Baba'); await bas(p, "Leikki'yi aç", { ms: 1800 });
    // Çocuk oyuna bağlıysa oyunun koşullarını her veli kendi adına onaylar (hukuk/50); katılan ebeveyn de bir kez görür
    if (/Koşullarımızı onayla/.test(await metin(p))) { await onay(p); await bas(p, 'Devam et', { ms: 1500 }); } };

  akis('davet: kodla kayıt, doğrudan aileye', async (p) => {
    const n = (await db(p)).families.length; await kodla(p, 'EVLAT2'); await gorunur(p, /Davet kodun EVLAT2/, 'kod kayıtta görünür'); await kayit(p);
    await gorunur(p, /Aileye katıldın[\s\S]*Nazlı/, 'aile ve çocuklar'); await soruYok(p); const pr = await ben(p); esit(pr.family_id, 'demo-family', 'aile');
    const d = await db(p); esit(d.families.length, n, 'fazladan aile kalmamalı'); dogru(d.legal_acceptances.some((a) => a.user_id === pr.id), 'koşul onayı');
    await bitir(p); await gorunur(p, /Merhaba, Baba/, 'ana ekran'); await gorunur(p, /Nazlı/, 'çocuk'); dogru((await ben(p)).setup_completed_at, 'kurulum bitti');
  }, s);
  akis('davet: kodla Google', async (p) => {
    await kodla(p, 'EVLAT2'); await bas(p, 'Google ile devam et', { ms: 2000 }); await onay(p); await bas(p, (await adlar(p)).filter((x) => /^Hesabımı aç/.test(x)).at(-1), { ms: 2200 });
    await gorunur(p, /Aileye katıldın[\s\S]*Nazlı/, 'aile ve çocuklar'); await soruYok(p); await bitir(p); await gorunur(p, /Merhaba, Baba/, 'ana ekran');
  }, s);
  if (/iphone|ipad/.test(process.env.CIHAZ ?? '')) akis('davet: kodla Apple', async (p) => {
    await kodla(p, 'EVLAT2'); await bas(p, 'Apple ile devam et', { ms: 2000 }); await onay(p); await bas(p, (await adlar(p)).filter((x) => /^Hesabımı aç/.test(x)).at(-1), { ms: 2200 });
    await gorunur(p, /Aileye katıldın[\s\S]*Nazlı/, 'aile ve çocuklar'); await soruYok(p); await bitir(p); await gorunur(p, /Merhaba, /, 'ana ekran');
  }, s);
  akis('davet: katıldıktan sonra uygulama kapanırsa aynı yerden', async (p) => {
    await kodla(p, 'EVLAT2'); await kayit(p); await gorunur(p, /Aileye katıldın/, 'katıldı'); await p.reload(); await bekle(p, 2500); await gorunur(p, /Aileye katıldın[\s\S]*Nazlı/, 'aynı ekran'); await bitir(p); await gorunur(p, /Merhaba, Baba/, 'ana ekran');
  }, s);
  akis('davet: çocuksuz aileye', async (p) => {
    await kodla(p, 'BOSAL2'); await kayit(p); await gorunur(p, /Aileye katıldın[\s\S]*Çocuk eklemek istersen/, 'boş aile yazısı'); await soruYok(p); await bitir(p); esit((await ben(p)).family_id, 'aile-bos', 'aile'); await git(p, 'Tabs', { screen: 'Aile' }); await bekle(p, 900); dogru((await adlar(p)).some((x) => /Ekle|Çocuk ekle/.test(x)), 'çocuk ekleme yolu');
  }, s);
  for (const [k, re] of [['BITTI2', /süresi doldu/], ['KULLN2', /daha önce kullanıldı/], ['YOKYOK', /Kod bulunamadı/]]) akis(`davet: kullanılamayan kod ${k}, yeni kodla sürer`, async (p) => {
    await kodla(p, k); await kayit(p); await gorunur(p, /Davet kodun kullanılamadı/, 'başlık'); await gorunur(p, re, 'neden'); await soruYok(p);
    await yaz(p, 'Kod', 'EVLAT2'); await bas(p, 'Devam', { ms: 1800 }); await gorunur(p, /Aileye katıldın[\s\S]*Nazlı/, 'yeni kodla katıldı');
  }, s);
  akis('davet: kullanılamayan kod, kodsuz devam', async (p) => {
    await kodla(p, 'YOKYOK'); await kayit(p); await bas(p, 'Kodsuz devam et', { ms: 900 }); await gorunur(p, /Başlayalım/, 'kendi ailesinin kurulumu'); await bas(p, 'Davet kodum var', { ms: 800 }); await yaz(p, 'Kod', 'EVLAT2'); await bas(p, 'Devam', { ms: 1800 }); await gorunur(p, /Aileye katıldın/, 'sonradan katıldı');
  }, s);
  akis('davet: çocuğu olan tek ebeveyn girişte reddedilir, verisi durur', async (p) => {
    await giris(p, 'EVLAT2'); await gorunur(p, /kayıtlı çocuk/, 'açıklama'); await bas(p, 'Tamam', { ms: 600 }); const d = await db(p); esit((await ben(p, 'uclu@ornek.test')).family_id, 'aile-3', 'aile'); dogru(d.children.some((c) => c.id === 'c-3'), 'çocuk'); dogru(!d.invite_codes.find((x) => x.code === 'EVLAT2').used_at, 'kod harcanmamalı');
    await p.reload(); await bekle(p, 2500); dogru(!/kayıtlı çocuk/.test(await metin(p)), 'uyarı her açılışta yinelenmemeli');
  }, s);
  akis('davet: başka ailesi olan sorulmadan geçirilmez', async (p) => {
    await giris(p, 'EVLAT2'); await gorunur(p, /Şimdiki ailenden çıkacaksın/, 'soru'); await bas(p, 'Vazgeç', { ms: 900 }); esit((await ben(p, 'uclu@ornek.test')).family_id, 'aile-3', 'vazgeçince aile');
    await git(p, 'Tabs', { screen: 'Aile' }); await bekle(p, 900); await bas(p, 'Hesap', { ms: 900 }); await bas(p, /^Kod gir/, { ms: 900 }); await yaz(p, 'Kod', 'EVLAT2'); await bas(p, 'Devam', { ms: 1000 }); await bas(p, 'Aileye geç', { ms: 1800 }); esit((await ben(p, 'uclu@ornek.test')).family_id, 'demo-family', 'onaylayınca aile');
  }, { veri: ESLI });
};
