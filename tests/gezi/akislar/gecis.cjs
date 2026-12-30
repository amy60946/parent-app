// Geçişler: aynı iş başka hesap, giriş yöntemi ve hesap durumuyla (30 Aralık 2026: tek hesapla yapılan denemeler ikinci ebeveyn hatasını kaçırmıştı)
module.exports = ({ akis, git, bas, yaz, bekle, esit, dogru, gorunur, db, metin, dugmeler }) => {
  const SIFRE = 'Deneme1234', DEMO = 'demo@parentapp.app', DEMO_SIFRE = '12345678', TOKEN = 'abcd'.repeat(8);
  const UZMAN = `d.clinic_invites.push({ code: 'UZM4N9', token: '${TOKEN}', kind: 'family', clinic_id: d.clinics.at(-2).id, clinician_id: d.clinicians.at(-1).id, label: '', child_name: 'Can', child_age_group: 'A', created_at: new Date().toISOString(), expires_at: new Date(Date.now() + 48 * 3600e3).toISOString(), used_at: null, used_by: null, claimed_at: null, claimed_family: null, revoked_at: null });`;
  const KOD = `d.invite_codes.push({ code: 'EVLAT2', family_id: 'demo-family', kind: 'parent', child_id: null, created_by: 'demo-user', created_at: new Date().toISOString(), expires_at: new Date(Date.now() + 9e5).toISOString(), used_at: null });`;
  const kisi = (id, posta, fam, ad, bitti = true) => `d.users.push({ id: '${id}', email: '${posta}', password: '${SIFRE}', meta: {} }); d.profiles.push({ id: '${id}', family_id: '${fam}', nickname: '${ad}', name: '${ad}', avatar: 'erkek', created_at: new Date().toISOString(), setup_completed_at: ${bitti ? 'new Date().toISOString()' : 'null'} });`;
  const BABA = kisi('u-baba', 'baba@ornek.test', 'demo-family', 'Baba');
  const UC = `d.families.push({ id: 'aile-3', name: null });` + kisi('u3', 'uclu@ornek.test', 'aile-3', 'Ali') + `d.children.push({ ...d.children[0], id: 'c-3', family_id: 'aile-3', name: 'Mert', user_id: null });`;
  const YARIM = `d.families.push({ id: 'aile-4', name: null });` + kisi('u4', 'yarim@ornek.test', 'aile-4', 'Ben', false);
  const adlar = async (p) => (await dugmeler(p)).map((x) => x.ad || x.yazi);
  const cik = async (p) => { await git(p, 'Tabs', { screen: 'Aile' }); await bekle(p, 1000); await bas(p, 'Hesap', { ms: 900 }); await bas(p, 'Çıkış Yap', { ms: 700 }); await bas(p, 'Çıkış yap', { ms: 1200 }); };
  const onay = async (p) => { await p.getByRole('checkbox').locator('visible=true').last().click({ position: { x: 12, y: 11 }, force: true }); await bekle(p, 300); };
  const gir = async (p, posta, sifre = SIFRE) => { await yaz(p, 'E-posta', posta); await yaz(p, 'Şifre', sifre); await bas(p, 'Giriş yap', { ms: 2200 }); };
  // Çocuk oyuna bağlıysa her ebeveyn koşulları bir kez kendi onaylar
  const kosul = async (p) => { if (/Koşullarımızı onayla/.test(await metin(p))) { const k = p.getByRole('checkbox').locator('visible=true'); for (let i = 0; i < await k.count(); i++) await k.nth(i).click({ position: { x: 12, y: 11 }, force: true }); await bas(p, 'Devam et', { ms: 1500 }); } };
  const giris = async (p, posta, sifre) => { await bas(p, 'Hesabım var, giriş yap', { ms: 900 }); await gir(p, posta, sifre); await kosul(p); };
  const kodYaz = async (p, k) => { await bas(p, 'Başla', { ms: 700 }); await bas(p, 'Evet', { ms: 700 }); await yaz(p, 'Davet kodu', k); };
  const kayit = async (p, posta = 'yeni@ornek.test') => { await yaz(p, 'Adın', 'Deniz'); await yaz(p, 'E-posta', posta); await yaz(p, 'Şifre (en az 8 karakter)', SIFRE); await onay(p); await bas(p, 'Kayıt ol', { ms: 2400 }); };
  const google = async (p) => { await bas(p, 'Google ile devam et', { ms: 2000 }); await onay(p); await bas(p, (await adlar(p)).filter((x) => /^Hesabımı aç/.test(x)).at(-1), { ms: 2400 }); };
  const profil = async (p, posta) => { const d = await db(p); return d.profiles.find((x) => x.id === d.users.find((u) => u.email === posta)?.id); };
  const paylas = async (p) => { await onay(p); await bas(p, /^Onayla ve paylaş/, { ms: 1800 }); };
  const davetEkrani = async (p) => { await gorunur(p, /açık rıza/i, 'uzman davet ekranı'); dogru(!/açılamadı|kullanılamadı/.test(await metin(p)), 'uyarı çıkmamalı'); };

  for (const [ad, yol] of [['e-postayla kayıt', kayit], ['Google', google]]) akis(`gecis: uzman kodu, ${ad}, çocuk davetten eklenir`, async (p) => {
    await cik(p); await kodYaz(p, 'UZM4N9'); await bas(p, 'Devam', { ms: 900 }); await yol(p); await davetEkrani(p); await gorunur(p, /Can/, 'uzmanın önerdiği ad'); await paylas(p);
    const d = await db(p); const l = d.clinic_links.at(-1); const c = d.children.find((x) => x.id === l.child_id); esit(c?.name, 'Can', 'çocuk'); dogru(c.family_id !== 'demo-family', 'kendi ailesi');
    for (let i = 0; i < 3 && !/Aileni tanıyalım/.test(await metin(p)); i++) { const k = (await adlar(p)).filter((x) => /^(Devam|Tamam|Bitti|Kapat|Sonra yaparım|Şimdi değil|Sonra|İleri)$/.test(x)).at(-1); dogru(k, `davetten sonra düğme yok: ${(await adlar(p)).join(' · ')}`); await bas(p, k, { ms: 1000 }); }
    await gorunur(p, /Aileni tanıyalım/, 'sorular davetten sonra'); await bas(p, 'Sonra', { ms: 800 }); await gorunur(p, /Takma ad/, 'seni nasıl görsün');
  }, { veri: UZMAN });
  akis('gecis: uzman bağlantısı (/d/…), kayıtlı ebeveyn girer', async (p) => {
    await cik(p); await p.evaluate((t) => localStorage.setItem('pending-clinic-invite', t), TOKEN); await p.reload(); await bekle(p, 2000); await giris(p, DEMO, DEMO_SIFRE); await davetEkrani(p);
  }, { veri: UZMAN });
  akis('gecis: uzman kodu, kayıtlı ebeveyn girer', async (p) => {
    await cik(p); await kodYaz(p, 'UZM4N9'); await bas(p, 'Hesabım var, bu kodla giriş yap', { ms: 900 }); await gir(p, DEMO, DEMO_SIFRE); await davetEkrani(p);
  }, { veri: UZMAN });
  akis('gecis: eşin kodu, zaten o ailede', async (p) => {
    await cik(p); await kodYaz(p, 'EVLAT2'); await bas(p, 'Hesabım var, bu kodla giriş yap', { ms: 900 }); await gir(p, 'baba@ornek.test'); await bekle(p, 800); const m = await metin(p); dogru(!/Şimdiki ailenden çıkacaksın/.test(m), 'kendi ailesi için "çıkacaksın" denmemeli'); dogru(/Zaten bu ailedesin/.test(m), `açıklama yok: ${m.slice(-160)}`); esit((await profil(p, 'baba@ornek.test')).family_id, 'demo-family', 'aile');
  }, { veri: KOD + BABA });
  akis('gecis: eşin kodu, kurulumu yarım kalmış hesap', async (p) => {
    await cik(p); await kodYaz(p, 'EVLAT2'); await bas(p, 'Hesabım var, bu kodla giriş yap', { ms: 900 }); await gir(p, 'yarim@ornek.test'); await gorunur(p, /Aileye katıldın[\s\S]*Nazlı/, 'katıldı');
  }, { veri: KOD + YARIM });
  akis('gecis: ayrılan ebeveyn kodla geri döner', async (p) => {
    await git(p, 'LeaveFamily'); await bekle(p, 900); await bas(p, 'Aileden ayrıl', { ms: 2500 }); await gorunur(p, /Başlayalım/, 'kurulum');
    // Ayrılınca eski kodlar kapanır: öteki ebeveyn yeni kod üretmiş gibi
    await p.evaluate(() => { const k = 'pofi-onizleme-v14'; const d = JSON.parse(localStorage.getItem(k)); d.invite_codes.push({ code: 'DON222', family_id: 'demo-family', kind: 'parent', child_id: null, created_by: 'u-baba', created_at: new Date().toISOString(), expires_at: new Date(Date.now() + 9e5).toISOString(), used_at: null }); localStorage.setItem(k, JSON.stringify(d)); });
    await p.reload(); await bekle(p, 2200); await bas(p, 'Davet kodum var', { ms: 800 }); await yaz(p, 'Kod', 'DON222'); await bas(p, 'Devam', { ms: 2000 }); await gorunur(p, /Aileye katıldın[\s\S]*Nazlı/, 'geri döndü'); esit((await profil(p, DEMO)).family_id, 'demo-family', 'aile');
  }, { veri: BABA });
  akis('gecis: aynı telefonda başka hesap, öncekinden iz kalmaz', async (p) => {
    for (const s of ['Uzmanım', 'Gelişim', 'Maceralar', 'Bugün']) { await git(p, 'Tabs', { screen: s }); await bekle(p, 900); }
    await cik(p); await giris(p, 'uclu@ornek.test');
    for (const s of ['Bugün', 'Uzmanım', 'Maceralar', 'Gelişim', 'Aile']) { await git(p, 'Tabs', { screen: s }); await bekle(p, 1200); const m = await metin(p); dogru(!/Nazlı|Arven/.test(m), `${s}: önceki ailenin çocuğu görünüyor: ${m.match(/.{0,60}(Nazlı|Arven).{0,60}/s)?.[0]}`); }
    await git(p, 'Notifications'); await bekle(p, 1200); dogru(!/Nazlı|Arven/.test(await metin(p)), 'bildirimlerde önceki aile');
    await git(p, 'Stones'); await bekle(p, 1200); dogru(!/Nazlı|Arven/.test(await metin(p)), 'taşlarda önceki aile');
  }, { veri: UC });
  akis('gecis: ikinci ebeveyn uzmanı görür, paylaşımı durdurur', async (p) => {
    await cik(p); await giris(p, 'baba@ornek.test'); await git(p, 'Clinician', { linkId: 'demo-link' }); await bekle(p, 1500); const n = (await db(p)).clinic_links.filter((l) => l.status === 'active').length; dogru(n > 0, 'etkin paylaşım'); await bas(p, 'Uzmanı yönet', { ms: 900 }); const k = (await adlar(p)).filter((x) => /uzmanını kaldır/i.test(x)).at(-1); dogru(k, `durdurma düğmesi yok: ${(await adlar(p)).join(' · ')}`); await bas(p, k, { ms: 900 });
    const e = (await adlar(p)).filter((x) => /durdur|kaldır/i.test(x)).at(-1); await bas(p, e, { ms: 1500 }); dogru((await db(p)).clinic_links.filter((l) => l.status === 'active').length < n, `durmadı: ${(await adlar(p)).slice(-10).join(' · ')}`);
  }, { veri: BABA });
  akis('gecis: ikinci ebeveyn adımları onaylar, davet kodu üretir', async (p) => {
    await cik(p); await giris(p, 'baba@ornek.test'); await gorunur(p, /Merhaba, Baba/, 'kendi adı'); await git(p, 'Review'); await bekle(p, 1200); const k = (await adlar(p)).find((x) => /^Hepsini onayla/.test(x)); dogru(k, 'bekleyen adım yok'); await bas(p, k, { ms: 800 }); await bas(p, 'Hepsini onayla', { ms: 1500 }); if ((await adlar(p)).includes('Harika')) await bas(p, 'Harika', { ms: 700 }); dogru((await db(p)).completions.some((c) => c.reviewed_by === 'u-baba' && c.status === 'approved'), 'onaylayan baba yazılmalı');
    await git(p, 'Tabs', { screen: 'Aile' }); await bekle(p, 900); await bas(p, 'Ekle', { ms: 800 }); await bas(p, 'Ebeveyn', { ms: 600 }); await bas(p, 'Davet kodu üret', { ms: 1200 }); esit((await db(p)).invite_codes.at(-1).family_id, 'demo-family', 'kod ailenin');
  }, { veri: BABA });
  akis('gecis: ikinci ebeveyn hesabını siler, aile durur', async (p) => {
    await cik(p); await giris(p, 'baba@ornek.test'); await git(p, 'DeleteAccount'); await bekle(p, 1200); const m = await metin(p); dogru(/Yalnız senin hesabın silinir[\s\S]*öteki ebeveynde/.test(m), `ailenin durduğu yazmalı: ${m.slice(0, 300)}`); await yaz(p, /SİL/, 'SİL').catch(() => {}); const k = (await adlar(p)).filter((x) => /sil/i.test(x)).at(-1); await bas(p, k, { ms: 1200 });
    await yaz(p, 'Şifren', SIFRE); await bas(p, 'Hesabımı sil', { ms: 2000 }); const d = await db(p); dogru(!d.profiles.some((x) => x.id === 'u-baba'), `silinmedi: ${(await metin(p)).slice(-200)}`); dogru(d.children.some((c) => c.family_id === 'demo-family'), 'çocuklar durmalı'); dogru(d.profiles.some((x) => x.id === 'demo-user'), 'anne durmalı');
  }, { veri: BABA });
  akis('gecis: kod yazıldı, vazgeçip kodsuz kayıt', async (p) => {
    await cik(p); await kodYaz(p, 'EVLAT2'); await bas(p, 'Devam', { ms: 800 }); await bas(p, 'Geri', { ms: 600 }); await bas(p, 'Kodsuz devam et', { ms: 800 }); dogru(!/EVLAT2/.test((await metin(p)).replace(/\s/g, '')) || !/Hesabın açılınca kullanılacak/.test(await metin(p)), 'kod bandı kalmamalı'); await kayit(p); await gorunur(p, /Başlayalım/, 'kendi kurulumu'); dogru((await profil(p, 'yeni@ornek.test')).family_id !== 'demo-family', 'koda rağmen katılmamalı');
  }, { veri: KOD });
  akis('gecis: kurulumu bitmemiş kişi kapatıp açar', async (p) => {
    await cik(p); await giris(p, 'yarim@ornek.test'); await gorunur(p, /Başlayalım/, 'kurulum'); await p.reload(); await bekle(p, 2200); await gorunur(p, /Başlayalım/, 'yine kurulum');
  }, { veri: YARIM });
};
