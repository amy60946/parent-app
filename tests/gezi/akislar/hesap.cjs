// Hesap: giriş, kayıt, şifre, KVKK başvurusu, yasal güncelleme, izinler, hesap silme
module.exports = ({ akis, git, bas, yaz, yazGonder, bekle, esit, dogru, gorunur, db, metin, dugmeler }) => {
  const POSTA = 'demo@parentapp.app', SIFRE = '12345678';
  const aile = async (p, sekme) => { await git(p, 'Tabs', { screen: 'Aile' }); await bekle(p, 1000); await bas(p, sekme, { ms: 900 }); };
  const adlar = async (p) => (await dugmeler(p)).map((x) => x.ad || x.yazi);
  const cik = async (p) => { await aile(p, 'Hesap'); await bas(p, 'Çıkış Yap', { ms: 700 }); await bas(p, 'Çıkış yap', { ms: 1200 }); };
  const oturum = async (p) => (await db(p)).sessions.parent?.user?.email ?? null;
  const girisEkrani = async (p) => { await cik(p); await bas(p, 'Hesabım var, giriş yap', { ms: 900 }); };
  const gir = async (p, posta, sifre) => { await yaz(p, 'E-posta', posta); await yaz(p, 'Şifre', sifre); await bas(p, 'Giriş yap', { ms: 1500 }); };
  const kayitEkrani = async (p) => { await cik(p); await bas(p, 'Başla', { ms: 700 }); await bas(p, 'Hayır', { ms: 900 }); };

  akis('hesap: çıkış ve yeniden giriş', async (p) => {
    await cik(p); esit(await oturum(p), null, 'oturum'); await bas(p, 'Hesabım var, giriş yap', { ms: 900 }); await gir(p, POSTA, SIFRE); esit(await oturum(p), POSTA, 'oturum'); await gorunur(p, /Merhaba, Anne/, 'ana ekran'); await gorunur(p, /Nazlı/, 'aynı aile');
  });
  akis('hesap: yarım kurulumda başka hesapla giriş', async (p) => {
    await gorunur(p, /Ailene özel planı hazırlayalım/, 'kurulum'); await gorunur(p, /demo@parentapp\.app/, 'açık hesap');
    await bas(p, 'Başka hesapla giriş yap', { ms: 700 }); esit(await oturum(p), POSTA, 'onay öncesi oturum');
    await bas(p, 'Çıkış yap', { ms: 1200 }); esit(await oturum(p), null, 'oturum'); await gorunur(p, /Hesabım var, giriş yap/, 'karşılama');
    await bas(p, 'Hesabım var, giriş yap', { ms: 900 }); await gorunur(p, /Google ile devam et/, 'giriş ekranı');
  }, { veri: "d.children = []; d.tasks = []; d.task_assignments = []; d.completions = []; d.intake_answers = []; d.clinic_links = []; Object.assign(d.profiles.find((x) => x.id === 'demo-user'), { setup_completed_at: null, nickname: '' });" });
  akis('hesap: klavyedeki return ile giriş', async (p) => { await girisEkrani(p); await yaz(p, 'E-posta', POSTA); await yazGonder(p, 'Şifre', SIFRE); await bekle(p, 1500); esit(await oturum(p), POSTA, 'oturum'); });
  akis('hesap: klavyedeki return ile kayıt', async (p) => {
    await kayitEkrani(p); await yaz(p, 'Adın', 'Deniz'); await yaz(p, 'E-posta', 'klavye@ornek.test'); await p.getByRole('checkbox').locator('visible=true').last().click({ position: { x: 12, y: 11 }, force: true }); await bekle(p, 300);
    await yaz(p, 'Şifre (en az 8 karakter)', 'Deneme123'); await yazGonder(p, 'Şifre (en az 8 karakter)', 'Deneme1234'); await bekle(p, 1800); esit((await db(p)).users.find((x) => x.email === 'klavye@ornek.test')?.password, 'Deneme1234', 'şifre eksiksiz');
  });
  akis('hesap: klavyedeki return ile şifre değiştir', async (p) => {
    await git(p, 'PasswordChange'); await bekle(p, 900); await yaz(p, 'Mevcut şifre', SIFRE); await yaz(p, 'Yeni şifre (en az 8 karakter)', 'YeniSifre1'); await yazGonder(p, 'Yeni şifre (tekrar)', 'YeniSifre1'); await bekle(p, 1200);
    esit((await db(p)).users.find((u) => u.email === POSTA).password, 'YeniSifre1', 'yeni şifre');
  });
  akis('hesap: çıkıştan vazgeç', async (p) => { await aile(p, 'Hesap'); await bas(p, 'Çıkış Yap', { ms: 700 }); await bas(p, 'Vazgeç', { ms: 700 }); esit(await oturum(p), POSTA, 'oturum'); });
  akis('hesap: yanlış şifre', async (p) => { await girisEkrani(p); await gir(p, POSTA, 'yanlisyanlis'); esit(await oturum(p), null, 'oturum'); await gorunur(p, /şifre.*(hatalı|yanlış)|(hatalı|yanlış).*şifre|eşleşm/i, 'hata metni'); await bas(p, 'Tamam', { ms: 600 }); await gir(p, POSTA, SIFRE); esit(await oturum(p), POSTA, 'doğru şifreyle giriş'); });
  akis('hesap: şifremi unuttum', async (p) => { await girisEkrani(p); await bas(p, 'Şifremi unuttum', { ms: 900 }); await yaz(p, 'E-posta', POSTA); await bas(p, 'Bağlantı gönder', { ms: 1200 }); await gorunur(p, /gönder(il)?di|kontrol et|gelen kutu/i, 'gönderildi bilgisi'); });
  akis('hesap: kayıt', async (p) => {
    await kayitEkrani(p); await yaz(p, 'Adın', 'Deniz'); await yaz(p, 'E-posta', 'yeni@ornek.test'); await yaz(p, 'Şifre (en az 8 karakter)', 'Deneme1234');
    const d = (await dugmeler(p)).find((x) => (x.ad || x.yazi) === 'Kayıt ol'); if (!d.kapali) { await bas(p, 'Kayıt ol', { ms: 1000 }); } esit(await oturum(p), null, 'koşullar onaylanmadan kayıt olmamalı');
    await p.getByRole('checkbox').locator('visible=true').last().click({ position: { x: 12, y: 11 }, force: true }); await bekle(p, 300); await bas(p, 'Kayıt ol', { ms: 1800 }); esit(await oturum(p), 'yeni@ornek.test', 'oturum');
    const v = await db(p); const u = v.users.find((x) => x.email === 'yeni@ornek.test'); const pr = v.profiles.find((x) => x.id === u.id); esit(pr.name, 'Deniz', 'ad'); dogru(pr.family_id && pr.family_id !== 'demo-family', 'kendi ailesi'); dogru(v.legal_acceptances.some((a) => a.user_id === u.id), 'koşulların onay kaydı');
  });
  akis('hesap: kayıtlı e-postayla kayıt', async (p) => {
    await kayitEkrani(p); await yaz(p, 'Adın', 'Deniz'); await yaz(p, 'E-posta', POSTA); await yaz(p, 'Şifre (en az 8 karakter)', 'Deneme1234'); await p.getByRole('checkbox').locator('visible=true').last().click({ position: { x: 12, y: 11 }, force: true }); await bekle(p, 300); await bas(p, 'Kayıt ol', { ms: 1500 });
    esit(await oturum(p), null, 'oturum'); await gorunur(p, /kayıtlı|zaten|hesap var/i, 'hata metni');
  });
  akis('hesap: kısa şifre ve bozuk e-posta', async (p) => {
    await kayitEkrani(p); const once = (await db(p)).users.length; await yaz(p, 'Adın', 'Deniz'); await yaz(p, 'E-posta', 'bozuk'); await yaz(p, 'Şifre (en az 8 karakter)', '123'); await p.getByRole('checkbox').locator('visible=true').last().click({ position: { x: 12, y: 11 }, force: true }); await bekle(p, 300);
    if (!(await dugmeler(p)).find((x) => (x.ad || x.yazi) === 'Kayıt ol').kapali) await bas(p, 'Kayıt ol', { ms: 1200 }); esit((await db(p)).users.length, once, 'hesap açılmamalı');
  });
  akis('hesap: Google ile yeni kişi', async (p) => {
    await girisEkrani(p); await bas(p, 'Google ile devam et', { ms: 2000 }); await gorunur(p, /Kaydını tamamla/, 'kaydı tamamla ekranı'); const u = (await db(p)).users.find((x) => x.google); dogru(!(await db(p)).profiles.some((x) => x.id === u.id), 'onaydan önce profil olmamalı');
    await p.getByRole('checkbox').locator('visible=true').last().click({ position: { x: 12, y: 11 }, force: true }); await bekle(p, 300); const k = (await adlar(p)).filter((x) => /^Hesabımı aç/.test(x)).at(-1); dogru(k, `düğme yok: ${(await adlar(p)).join(' · ')}`); await bas(p, k, { ms: 1800 }); dogru((await db(p)).profiles.some((x) => x.id === u.id), 'profil');
  });
  if (!process.env.CIHAZ) akis('hesap: onay kutusu ekran okuyucu, boşluk ve Enter ile', async (p) => {
    await kayitEkrani(p); const k = p.getByRole('checkbox').locator('visible=true').last(), h = () => k.getAttribute('aria-checked'), iz = [await h()]; await k.evaluate((e) => e.click()); await bekle(p, 200); iz.push(await h()); await k.focus();
    for (const t of ['Space', 'Enter', 'Space']) { await p.keyboard.press(t); await bekle(p, 200); iz.push(await h()); } esit(iz, ['false', 'true', 'false', 'true', 'false'], 'kutu');
  });
  if (/iphone|ipad/.test(process.env.CIHAZ ?? '')) akis('hesap: Apple ile yeni kişi', async (p) => {
    await girisEkrani(p); await bas(p, 'Apple ile devam et', { ms: 2000 }); await gorunur(p, /Kaydını tamamla/, 'kaydı tamamla ekranı'); const u = (await db(p)).users.find((x) => /appleid/.test(x.email)); esit(await p.getByPlaceholder(/^Adın/).count(), 0, 'Apple adı verdi, yeniden sorulmaz');
    await p.getByRole('checkbox').locator('visible=true').last().click({ position: { x: 12, y: 11 }, force: true }); await bekle(p, 300); const k = (await adlar(p)).filter((x) => /^Hesabımı aç/.test(x)).at(-1); await bas(p, k, { ms: 1800 }); esit((await db(p)).profiles.find((x) => x.id === u.id)?.name, 'Deniz Yılmaz', 'Apple’ın verdiği ad');
  });
  if (/iphone|ipad/.test(process.env.CIHAZ ?? '')) akis('hesap: Apple ile yeni kişi, ad ve e-posta gizli', async (p) => {
    await girisEkrani(p); await p.evaluate(() => localStorage.setItem('demo-apple', 'adsiz')); await bas(p, 'Apple ile devam et', { ms: 2000 }); await gorunur(p, /Son bir adım kaldı/, 'gizli adres gösterilmez'); const u = (await db(p)).users.find((x) => /private\.icloud/.test(x.email));
    esit(await p.getByPlaceholder('Adın (isteğe bağlı)').count(), 1, 'ad isteğe bağlı'); await p.getByRole('checkbox').locator('visible=true').last().click({ position: { x: 12, y: 11 }, force: true }); await bekle(p, 300); await bas(p, (await adlar(p)).filter((x) => /^Hesabımı aç/.test(x)).at(-1), { ms: 1800 });
    esit((await db(p)).profiles.find((x) => x.id === u.id)?.name, 'Ebeveyn', 'adsız kayıt açılır');
  });
  akis('hesap: Google kaydından vazgeç', async (p) => {
    await girisEkrani(p); await bas(p, 'Google ile devam et', { ms: 2000 }); const u = (await db(p)).users.find((x) => x.google); const k = (await adlar(p)).find((x) => /^Vazgeç/.test(x)); await bas(p, k, { ms: 1200 }); const l = (await adlar(p)).filter((x) => /^(Evet|Kaydı sil|Sil|Vazgeç ve çık|Çık)/.test(x)).at(-1); if (l) await bas(p, l, { ms: 1200 });
    esit(await oturum(p), null, 'oturum'); dogru(!(await db(p)).users.some((x) => x.id === u.id), 'yarım kayıt silinmeli');
  });
  akis('hesap: uzman hesabıyla Google', async (p) => { await p.evaluate(() => localStorage.setItem('demo-google', 'uzman')); await girisEkrani(p); await bas(p, 'Google ile devam et', { ms: 2000 }); await gorunur(p, /uzman/i, 'uzman hesabı açıklaması'); dogru(!/Merhaba/.test(await p.evaluate(() => document.body.innerText)), 'uygulamaya girmemeli'); });
  akis('hesap: şifre değiştir', async (p) => {
    await git(p, 'PasswordChange'); await bekle(p, 900); const doldur = async (a, b, c) => { await yaz(p, 'Mevcut şifre', a); await yaz(p, 'Yeni şifre (en az 8 karakter)', b); await yaz(p, 'Yeni şifre (tekrar)', c); if (!(await dugmeler(p)).find((x) => x.ad === 'Şifreyi değiştir' || x.yazi === 'Şifreyi değiştir').kapali) await bas(p, 'Şifreyi değiştir', { ms: 1200 }); };
    const sifre = async () => (await db(p)).users.find((u) => u.email === POSTA).password; await doldur('yanlis123', 'YeniSifre1', 'YeniSifre1'); esit(await sifre(), SIFRE, 'yanlış mevcut şifre'); await doldur(SIFRE, 'YeniSifre1', 'BaskaSifre1'); esit(await sifre(), SIFRE, 'tekrar uymuyor'); await doldur(SIFRE, SIFRE, SIFRE); esit(await sifre(), SIFRE, 'aynı şifre');
    await doldur(SIFRE, 'YeniSifre1', 'YeniSifre1'); esit(await sifre(), 'YeniSifre1', 'yeni şifre'); await gorunur(p, /değişti|değiştirildi|yenilendi/i, 'bilgi');
  });
  akis('hesap: KVKK başvurusu', async (p) => {
    await git(p, 'Kvkk'); await bekle(p, 900); const once = (await db(p)).kvkk_requests.length; await bas(p, 'Nazlı'); await bas(p, /Verilerimin bir kopyasını almak/); await yaz(p, /Talebini kısaca yaz/, 'Deneme başvurusu'); await bas(p, 'Başvuruyu gönder', { ms: 1300 });
    const l = (await db(p)).kvkk_requests; esit(l.length, once + 1, 'başvuru'); const r = l.at(-1); dogru(/Deneme başvurusu/.test(JSON.stringify(r)) && /c-nazli/.test(JSON.stringify(r)), JSON.stringify(r)); if ((await adlar(p)).includes('Tamam')) await bas(p, 'Tamam', { ms: 700 }); await bas(p, 'Başvurularım', { ms: 900 }); await gorunur(p, new RegExp(r.id.slice(0, 8), 'i'), 'başvuru listede');
  });
  akis('hesap: yasal metin güncellendi', async (p) => {
    await gorunur(p, /Koşullarımızı onayla|güncelle/i, 'onay ekranı'); const once = (await db(p)).legal_acceptances.length; for (let i = 0; i < 4; i++) { const kutu = p.getByRole('checkbox').locator('visible=true'); for (let k = 0; k < await kutu.count(); k++) if ((await kutu.nth(k).getAttribute('aria-checked')) !== 'true') await kutu.nth(k).click(); const k = (await adlar(p)).filter((x) => /^(Kabul ediyorum|Onayla|Devam)/.test(x)).at(-1); if (!k) break; await bas(p, k, { ms: 1500 }); }
    dogru((await db(p)).legal_acceptances.length > once, 'onay kaydı'); await gorunur(p, /Merhaba/, 'ana ekran');
  }, { veri: `d.legal_acceptances = d.legal_acceptances.filter((a) => a.user_id !== 'demo-user')` });
  akis('hesap: destek önerisi ayarı', async (p) => {
    await p.evaluate(() => localStorage.setItem('demo-support', '1')); await aile(p, 'Hesap'); const l = await adlar(p); const k = l.find((x) => /[Öö]neri/.test(x)); if (!k) return; await bas(p, k, { ms: 900 });
  });
  akis('hesap: tanıtım izni', async (p) => {
    await p.evaluate(() => localStorage.setItem('demo-marketing', '1')); await git(p, 'NotificationSettings'); await bekle(p, 1200); const oku = () => p.evaluate(() => localStorage.getItem('demo-marketing-consent')); const s = p.getByRole('switch').locator('visible=true').last(); esit(await s.isChecked(), false, 'kapalı başlamalı'); await s.click(); await bekle(p, 1000); const a = await oku(); dogru(a && a !== 'null', 'izin kaydı'); await s.click(); await bekle(p, 1000); dogru((await oku()) !== a, 'geri alma kaydı');
  });
  // Aileden ayrılma: ikinci ebeveyn yokken yol yok; varken yalnız kendi üyeliği biter, çocuklar ve kayıtlar ailede kalır
  akis('hesap: tek ebeveyn aileden ayrılamaz', async (p) => {
    await aile(p, 'Hesap'); await bas(p, 'Hesabı yönet', { ms: 900 }); dogru(!(await adlar(p)).includes('Aileden ayrıl'), 'tek ebeveynde düğme olmamalı');
    await git(p, 'LeaveFamily'); await bekle(p, 900); await gorunur(p, /tek ebeveyn sensin/, 'tek ebeveyn açıklaması');
  });
  // Ayrılınca boş sekmeler değil, kurulum açılır (28 Aralık 2026 güvenlik incelemesi 4-11)
  const kurulum = async (p) => { await gorunur(p, /özel planı hazırlayalım/, 'ayrılınca kurulum açılmalı'); dogru(!(await adlar(p)).some((x) => /^(Bugün|Rutinler|Gelişim)$/.test(x)), 'sekmeler görünmemeli'); };
  const ES = { veri: `d.profiles.push({ ...d.profiles.find((x) => x.family_id === 'demo-family'), id: 'demo-es', name: 'Can', nickname: 'Can' });` };
  const ayril = async (p, ms) => { await git(p, 'LeaveFamily'); await bekle(p, 900); await bas(p, 'Aileden ayrıl', { ms }); };
  const kes = (p, v) => p.evaluate((v) => { window.__kes = v; }, v);
  akis('hesap: iki ebeveynden biri aileden ayrılır', async (p) => {
    const once = await db(p);
    await aile(p, 'Hesap'); await bas(p, 'Hesabı yönet', { ms: 900 }); await bas(p, 'Aileden ayrıl', { ms: 1200 }); await bas(p, 'Vazgeç', { ms: 900 });
    esit((await db(p)).profiles.filter((x) => x.family_id === 'demo-family').length, 2, 'vazgeçince ayrılmaz');
    await git(p, 'LeaveFamily'); await bekle(p, 900); await bas(p, 'Aileden ayrıl', { ms: 2500 });
    const d = await db(p); esit(d.profiles.filter((x) => x.family_id === 'demo-family').map((x) => x.id).join(), 'demo-es', 'ailede kalan');
    esit(d.children.filter((c) => c.family_id === 'demo-family').length, once.children.filter((c) => c.family_id === 'demo-family').length, 'çocuklar ailede kalır');
    dogru(!d.invite_codes.some((c) => c.family_id === 'demo-family' && !c.used_at && c.kind === 'parent'), 'açık davet kodu kalmamalı'); esit(await oturum(p), POSTA, 'oturum açık kalır');
    await kurulum(p);
  }, ES);
  akis('hesap: ayrılma yanıtı kaybolur, üyelik okunur', async (p) => {
    await kes(p, ['~family_leave']); await ayril(p, 2500); await gorunur(p, /Aileden ayrıldın/, 'ayrıldığı söylenmeli'); await kes(p, null); await bas(p, 'Tamam', { ms: 900 }); await kurulum(p);
  }, ES);
  akis('hesap: ayrılma sonucu okunamaz, ayrılamadın denmez', async (p) => {
    await git(p, 'LeaveFamily'); await bekle(p, 1200); await kes(p, ['~family_leave', 'profiles:select']); await bas(p, 'Aileden ayrıl', { ms: 6000 }); await gorunur(p, /Sonuç okunamadı/, 'belirsiz sonuç'); dogru(!/ayrılamadın/.test(await metin(p)), 'ayrılamadın denmemeli');
    await kes(p, null); await bas(p, 'Tamam', { ms: 6000 }); await kurulum(p);
  }, ES);
  akis('hesap: ayrılma isteği hiç gitmez, aile durur', async (p) => {
    await kes(p, ['family_leave']); await ayril(p, 5000); await gorunur(p, /ayrılamadın/, 'uyarı'); await kes(p, null); await bas(p, 'Tamam', { ms: 900 });
    esit((await db(p)).profiles.filter((x) => x.family_id === 'demo-family').length, 2, 'aile durur'); await bas(p, 'Aileden ayrıl', { ms: 2500 }); await gorunur(p, /Aileden ayrıldın/, 'ikinci deneme'); await bas(p, 'Tamam', { ms: 900 }); await kurulum(p);
  }, ES);
  akis('hesap: uzman paylaşımı okunmadan ayrılma düğmesi çıkmaz', async (p) => {
    await kes(p, ['clinic_links:select']); await git(p, 'LeaveFamily'); await bekle(p, 1500); const once = await adlar(p);
    if (!once.includes('Aileden ayrıl')) await gorunur(p, /şu an okuyamadık/, 'neden');
    await kes(p, null); if (!once.includes('Aileden ayrıl')) await bas(p, 'Tekrar dene', { ms: 1500 });
    await gorunur(p, /Uzman paylaşımı sürer/, 'paylaşım bilgisi'); dogru((await adlar(p)).includes('Aileden ayrıl'), 'düğme gelmeli');
  }, ES);
  akis('hesap: doğrulama başka cihazda açıldıysa ayrılma kod ister', async (p) => {
    await git(p, 'LeaveFamily'); await bekle(p, 1200);
    await p.evaluate((k) => { const d = JSON.parse(localStorage.getItem(k)); d.users.find((x) => x.id === d.sessions.parent.user.id).totp = [{ id: 'baska', factor_type: 'totp', status: 'verified' }]; localStorage.setItem(k, JSON.stringify(d)); }, require('../ortak.cjs').DEPO);
    await bas(p, 'Aileden ayrıl', { ms: 1500 }); await gorunur(p, /Doğrulama kodu gerekli/, 'uyarı'); await bas(p, 'Tamam', { ms: 700 });
    await yaz(p, '6 haneli doğrulama kodu', '123456'); await bas(p, 'Devam et', { ms: 1500 }); esit((await db(p)).profiles.filter((x) => x.family_id === 'demo-family').length, 2, 'kod girilmeden ayrılmaz');
    dogru(!(await adlar(p)).includes('Devam et'), 'kod ekranı kapanmalı');
  }, { ...ES, yerel: { 'demo-mfa': '1' } });
  // Cihazdaki oturum okunamazsa açılış ekranında kalınmaz (29 Aralık 2026)
  akis('hesap: oturum ilk okumada hata verir, ikincide açılır', async (p) => {
    await bekle(p, 1500); dogru((await adlar(p)).some((x) => /^Rutinler/.test(x)), 'uygulama açılmalı');
  }, { yerel: { 'demo-oturum-hata': '1' } });
  akis('hesap: oturum hiç okunamaz, giriş ekranı ve tekrar dene', async (p) => {
    const hata = (p, v) => p.evaluate((v) => { localStorage.setItem('demo-oturum-hata', v); }, v);
    await bekle(p, 1500); await bas(p, 'Hesabım var, giriş yap', { ms: 900 }); await gir(p, POSTA, SIFRE);
    await gorunur(p, /Bağlantı kurulamadı/, 'güvenlik durumu okunamadı'); await bas(p, 'Tekrar dene', { ms: 900 }); await gorunur(p, /Bağlantı kurulamadı/, 'hâlâ okunamıyor');
    await hata(p, '0'); await bas(p, 'Tekrar dene', { ms: 1800 }); dogru((await adlar(p)).some((x) => /^Rutinler/.test(x)), 'uygulama açılmalı');
  }, { yerel: { 'demo-oturum-hata': 'hep' } });
  // Bir saatten uzun kapalı kalan uygulama internetsiz açılırsa giriş ekranı değil, bağlantı beklenen ekran
  const agla = (p, v) => p.evaluate((v) => { localStorage.setItem('demo-oturum-ag', v || ''); }, v);
  akis('hesap: internetsiz açılış, giriş istenmez, tekrar dene', async (p) => {
    await bekle(p, 900); await gorunur(p, /Şu an bağlanılamıyor/, 'bekleme ekranı'); dogru(!(await adlar(p)).includes('Hesabım var, giriş yap'), 'giriş ekranı açılmamalı');
    await bas(p, 'Tekrar dene', { ms: 900 }); await gorunur(p, /Şu an bağlanılamıyor/, 'bağlantı hâlâ yok');
    await agla(p, null); await bas(p, 'Tekrar dene', { ms: 1800 }); dogru((await adlar(p)).some((x) => /^Rutinler/.test(x)), 'uygulama açılmalı');
  }, { yerel: { 'demo-oturum-ag': 'yok' } });
  akis('hesap: açılışta yanıt gecikir, bağlantı gelince kendiliğinden açılır', async (p) => {
    await bekle(p, 9000); await gorunur(p, /Şu an bağlanılamıyor/, 'bekleme ekranı');
    await agla(p, null); await bekle(p, 2500); dogru((await adlar(p)).some((x) => /^Rutinler/.test(x)), 'uygulama kendiliğinden açılmalı');
  }, { yerel: { 'demo-oturum-ag': 'yavas' } });
  akis('hesap: açılışta geç gelen yanıt, çıkıştan sonra hesabı geri açmaz', async (p) => {
    await bekle(p, 300); await gorunur(p, /Şu an bağlanılamıyor/, 'bekleme ekranı'); await agla(p, null); await bas(p, 'Tekrar dene', { ms: 1800 });
    dogru((await adlar(p)).some((x) => /^Rutinler/.test(x)), 'uygulama açılmalı'); await cik(p);
    await bekle(p, 20000); dogru((await adlar(p)).includes('Hesabım var, giriş yap'), `giriş ekranı kalmalı: ${(await adlar(p)).slice(0, 6).join(' · ')}`);
  }, { yerel: { 'demo-oturum-ag': 'gec' } });
  // İki adımlı doğrulama (ortak uzman-guvenligi.md §1). Önizlemede geçerli kod 123456. Kodsuz oturumda hiçbir aile verisi istenmez.
  const mfaAc = async (p) => {
    await aile(p, 'Hesap'); await bas(p, 'İki adımlı doğrulama', { ms: 900 }); await bas(p, 'Aç', { ms: 900 });
    await yaz(p, '6 haneli doğrulama kodu', '111111'); await bas(p, 'Doğrula', { ms: 700 }); await gorunur(p, /Kod doğru değil/, 'yanlış kod');
    await yaz(p, '6 haneli doğrulama kodu', '123456'); await bas(p, 'Doğrula', { ms: 900 }); await gorunur(p, /Telefonunu kaybedersen/, 'açık hâl');
  };
  const kodsuz = (p) => p.evaluate(() => window.__kodsuzOkuma ?? []);
  akis('hesap: iki adımlı doğrulama açık değilken satır yok', async (p) => { await aile(p, 'Hesap'); dogru(!(await adlar(p)).some((x) => /İki adımlı/.test(x)), 'satır görünmemeli'); });
  akis('hesap: iki adımlı doğrulama aç, girişte kod, kapat', async (p) => {
    await mfaAc(p);
    await bas(p, 'Geri', { ms: 700 }); await girisEkrani(p); await gir(p, POSTA, SIFRE); await gorunur(p, /Doğrulama kodu/, 'kod ekranı'); esit((await kodsuz(p)).length, 0, `kodsuz istek: ${await kodsuz(p)}`);
    await yaz(p, '6 haneli doğrulama kodu', '222222'); await bas(p, 'Devam et', { ms: 700 }); await gorunur(p, /Kod doğru değil/, 'yanlış kod');
    await yaz(p, '6 haneli doğrulama kodu', '123456'); await bas(p, 'Devam et', { ms: 1800 }); await gorunur(p, /Merhaba, Anne/, 'ana ekran'); esit((await kodsuz(p)).length, 0, 'kodsuz istek');
    await aile(p, 'Hesap'); await bas(p, 'İki adımlı doğrulama', { ms: 900 }); await bas(p, 'Kapat', { ms: 700 }); await gorunur(p, /İki adımlı doğrulama kapansın mı/, 'onay'); await bas(p, 'Kapat', { ms: 1000 }); await gorunur(p, /Açarsan yeni bir cihazda/, 'kapalı hâl');
    await bas(p, 'Geri', { ms: 700 }); await girisEkrani(p); await gir(p, POSTA, SIFRE); await gorunur(p, /Merhaba, Anne/, 'kodsuz giriş');
  }, { yerel: { 'demo-mfa': '1' } });
  akis('hesap: doğrulama uygulamasına erişemeyen desteğe yönlenir', async (p) => {
    await mfaAc(p); await bas(p, 'Geri', { ms: 700 }); await girisEkrani(p); await gir(p, POSTA, SIFRE); await bas(p, 'Doğrulama uygulamama erişemiyorum', { ms: 700 });
    await gorunur(p, /destek@leikki\.com\.tr adresine kayıtlı e-postandan yaz/, 'destek adresi'); dogru((await adlar(p)).includes('E-posta yaz'), 'e-posta düğmesi'); esit((await kodsuz(p)).length, 0, 'kodsuz istek');
    await bas(p, 'Geri', { ms: 700 }); await yaz(p, '6 haneli doğrulama kodu', '123456'); await bas(p, 'Devam et', { ms: 1800 }); await gorunur(p, /Merhaba, Anne/, 'ana ekran');
  }, { yerel: { 'demo-mfa': '1' } });
  akis('hesap: iki adımlı doğrulamayla şifre değiştir ve hesap sil', async (p) => {
    await mfaAc(p);
    await git(p, 'PasswordChange'); await bekle(p, 900); await yaz(p, 'Mevcut şifre', SIFRE); await yaz(p, 'Yeni şifre (en az 8 karakter)', 'YeniSifre1'); await yazGonder(p, 'Yeni şifre (tekrar)', 'YeniSifre1'); await bekle(p, 1200);
    esit((await db(p)).users.find((u) => u.email === POSTA).password, 'YeniSifre1', 'yeni şifre'); await bas(p, 'Tamam', { ms: 700 });
    await git(p, 'DeleteAccount'); await bekle(p, 1200); await yaz(p, 'Onay için SİL yaz', 'SİL'); await bas(p, 'Hesabımı kalıcı olarak sil', { ms: 900 }); await yaz(p, 'Şifren', 'YeniSifre1'); await bas(p, 'Hesabımı sil', { ms: 1200 });
    dogru((await db(p)).users.some((u) => u.email === POSTA), 'kod girilmeden silinmemeli'); await gorunur(p, /doğrulama kodunu gir/, 'aynı pencerede kod');
    await yaz(p, '6 haneli doğrulama kodu', '123456'); await bas(p, 'Hesabımı sil', { ms: 1800 }); dogru(!(await db(p)).users.some((u) => u.email === POSTA), 'hesap silinmeli');
  }, { yerel: { 'demo-mfa': '1' } });
  if (!process.env.CIHAZ) akis('hesap: iki adımlı doğrulamayla şifre yenileme bağlantısı', async (p) => {
    await mfaAc(p); await p.evaluate(() => { location.href = location.href.split('?')[0] + '?token_hash=abcdef1234567890abcdef1234567890&type=recovery'; }); await bekle(p, 2500);
    await bas(p, 'Devam et', { ms: 900 }); await gorunur(p, /Hesap değişsin mi/, 'hesap değişimi sorusu'); await bas(p, 'Devam et', { ms: 1200 }); await gorunur(p, /Doğrulama uygulamandaki 6 haneli kodu yaz/, 'önce kod'); esit((await kodsuz(p)).length, 0, `kodsuz istek: ${await kodsuz(p)}`);
    await yaz(p, '6 haneli doğrulama kodu', '123456'); await bas(p, 'Devam et', { ms: 1200 }); await gorunur(p, /Yeni şifre belirle/, 'yeni şifre ekranı'); await yaz(p, 'Yeni şifre (en az 8 karakter)', 'YeniSifre1'); await yaz(p, 'Yeni şifre (tekrar)', 'YeniSifre1'); await bas(p, 'Şifreyi kaydet', { ms: 1500 });
    esit((await db(p)).users.find((u) => u.email === POSTA).password, 'YeniSifre1', 'yeni şifre');
  }, { yerel: { 'demo-mfa': '1' } });
  akis('hesap: hesabı sil', async (p) => {
    await git(p, 'DeleteAccount'); await bekle(p, 900); const kapali = async () => (await dugmeler(p)).find((x) => /Hesabımı kalıcı olarak sil/.test(x.ad || x.yazi)).kapali; dogru(await kapali(), 'SİL yazmadan düğme kapalı olmalı'); await yaz(p, /SİL/, 'sıl'); dogru(await kapali(), 'yanlış yazıda kapalı'); await yaz(p, /SİL/, 'sil'); dogru(!(await kapali()), 'sil yazınca açık');
    await bas(p, /Hesabımı kalıcı olarak sil/, { ms: 1000 }); await gorunur(p, /şifre/i, 'şifre sorusu'); const alan = p.locator('input[type=password]').locator('visible=true').last(); await alan.fill('yanlis123'); await bas(p, 'Hesabımı sil', { ms: 1200 }); dogru((await db(p)).users.some((u) => u.email === POSTA), 'yanlış şifreyle silinmemeli'); if ((await adlar(p)).includes('Tamam')) await bas(p, 'Tamam', { ms: 600 }); await alan.fill(SIFRE); await bas(p, 'Hesabımı sil', { ms: 1800 });
    const d = await db(p); dogru(!d.users.some((u) => u.email === POSTA), 'hesap durmamalı'); dogru(!d.families.some((f) => f.id === 'demo-family'), 'aile silinmeli'); esit(d.children.filter((c) => c.family_id === 'demo-family').length, 0, 'çocuklar'); await bekle(p, 800); dogru((await adlar(p)).some((x) => /Başla|Tamam|giriş yap/.test(x)), `karşılama ekranı: ${(await adlar(p)).join(' · ')}`);
  });
};
