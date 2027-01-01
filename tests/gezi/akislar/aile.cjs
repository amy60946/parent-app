// Aile: çocuk ekleme ve düzenleme, cihaz bağlantısı, çocuğa bildirim, ebeveyn daveti, aile kodu, bildirim ayarları
module.exports = ({ akis, git, bas, yaz, bekle, esit, dogru, gorunur, db, yerel, dugmeler }) => {
  const aile = async (p, sekme) => { await git(p, 'Tabs', { screen: 'Aile' }); await bekle(p, 1000); if (sekme) await bas(p, sekme, { ms: 900 }); };
  const adlar = async (p) => (await dugmeler(p)).map((x) => x.ad || x.yazi);
  const bildirim = async (p, id = 'c-nazli') => (await db(p)).child_push_settings.find((x) => x.child_id === id);

  akis('aile: çocuk ekle', async (p) => {
    const once = (await db(p)).children.length; await aile(p, 'Ekle'); await yaz(p, 'Çocuğunun adı', 'Defne'); await bas(p, 'Kız'); await bas(p, '9–12'); await bas(p, 'Çocuğu ekle', { ms: 1500 });
    const c = (await db(p)).children; esit(c.length, once + 1, 'çocuk sayısı'); const y = c.find((x) => x.name === 'Defne'); dogru(y, 'Defne yok'); esit([y.gender, y.age_band], ['kız', 'B'], 'cinsiyet ve yaş grubu');
  });
  akis('aile: adsız çocuk eklenmez', async (p) => {
    const once = (await db(p)).children.length; await aile(p, 'Ekle'); const d = (await dugmeler(p)).find((x) => (x.ad || x.yazi) === 'Çocuğu ekle'); if (!d.kapali) await bas(p, 'Çocuğu ekle', { ms: 900 }); esit((await db(p)).children.length, once, 'çocuk sayısı');
  });
  akis('aile: aynı adla ikinci çocuk', async (p) => {
    const once = (await db(p)).children.length; await aile(p, 'Ekle'); await yaz(p, 'Çocuğunun adı', 'Nazlı'); await bas(p, 'Çocuğu ekle', { ms: 1300 }); const n = (await db(p)).children.length;
    dogru(n === once || n === once + 1, 'tek kayıt'); if (n === once) await gorunur(p, /Nazlı/, 'açıklama');
  });
  akis('aile: oyundaki yaş grubu', async (p) => { await aile(p, 'Nazlı'); await bas(p, '9–12', { ms: 900 }); esit((await db(p)).children.find((c) => c.id === 'c-nazli').age_band, 'B', 'yaş grubu'); });
  akis('aile: çocuğa bildirim, sessiz saat, hatırlatma', async (p) => {
    await aile(p, 'Nazlı'); const once = (await bildirim(p)).enabled; await bas(p, 'Çocuğa bildirim', { ms: 900 }); esit((await bildirim(p)).enabled, !once, 'anahtar'); await bas(p, 'Çocuğa bildirim', { ms: 900 }); esit((await bildirim(p)).enabled, once, 'anahtar geri');
    if (!once) await bas(p, 'Çocuğa bildirim', { ms: 900 }); const okul = (await bildirim(p)).school_quiet; await bas(p, 'Okul saatlerinde gönderme', { ms: 900 }); esit((await bildirim(p)).school_quiet, !okul, 'okul saatleri');
    await bas(p, 'Az', { ms: 900 }); esit((await bildirim(p)).reminder_cap, 1, 'az'); await bas(p, 'Daha çok', { ms: 900 }); esit((await bildirim(p)).reminder_cap, 3, 'daha çok');
    await bas(p, 'Hatırlatmaları duraklat', { ms: 900 }); const d = (await bildirim(p)).paused_until ?? (await bildirim(p)).reminders_paused_until; esit(String(d).slice(0, 10), yerel(7), 'yedi gün duraklat');
  });
  akis('aile: cihaz bağlantısını kaldır, yeniden kod al', async (p) => {
    await aile(p, 'Nazlı'); await bas(p, 'Cihaz bağlantısını kaldır', { ms: 800 }); await bas(p, 'Vazgeç', { ms: 700 }); dogru((await db(p)).children.find((c) => c.id === 'c-nazli').user_id, 'Vazgeç bağlantıyı silmemeli');
    await bas(p, 'Cihaz bağlantısını kaldır', { ms: 800 }); await bas(p, 'Kaldır', { ms: 1200 }); esit((await db(p)).children.find((c) => c.id === 'c-nazli').user_id, null, 'bağlantı');
    const l = await adlar(p); const k = l.find((x) => /[Kk]od/.test(x) && !/Bilgi/.test(x)); dogru(k, `kod düğmesi yok: ${l.slice(-20).join(' · ')}`); await bas(p, k, { ms: 1200 });
    const i = (await db(p)).invite_codes.filter((x) => x.kind === 'child' && x.child_id === 'c-nazli').at(-1); dogru(i && /^[A-Z0-9]{6}$/.test(i.code), 'giriş kodu'); dogru(i.expires_at > new Date().toISOString(), 'süre'); await gorunur(p, new RegExp(i.code.split('').join('\\s*')), 'kod');
  });
  akis('aile: ebeveyn davet kodu', async (p) => {
    await aile(p, 'Ekle'); await bas(p, 'Ebeveyn', { ms: 600 }); await bas(p, 'Davet kodu üret', { ms: 1200 }); const i = (await db(p)).invite_codes.filter((x) => x.kind === 'parent').at(-1); dogru(i, 'kod yok'); await gorunur(p, new RegExp(i.code.split('').join('\\s*')), 'kod');
  });
  const ikinci = `const f = 'aile-2'; d.families.push({ id: f, name: 'Aile 2', created_at: new Date().toISOString() }); d.profiles.push({ id: 'ebeveyn-2', family_id: f, name: 'Baba', role: 'parent' }); d.invite_codes.push({ code: 'BABA22', kind: 'parent', family_id: f, child_id: null, created_by: 'ebeveyn-2', created_at: new Date().toISOString(), expires_at: new Date(Date.now() + 864e5).toISOString(), used_at: null, used_by: null });`;
  const kodGir = async (p, k) => { await aile(p, 'Hesap'); await bas(p, 'Kod gir', { ms: 800 }); await yaz(p, 'Kod', k); await bas(p, 'Devam', { ms: 1400 }); };
  akis('aile: eşin koduyla aileye katıl', async (p) => { // eski ailesinde başka ebeveyn var
    await kodGir(p, 'BABA22'); await bas(p, 'Aileye geç', { ms: 1500 }); esit((await db(p)).profiles.find((x) => x.id === 'demo-user').family_id, 'aile-2', 'yeni aile');
  }, { veri: ikinci + `d.profiles.push({ id: 'es-1', family_id: 'demo-family', name: 'Dede', role: 'parent' });` });
  akis('aile: kaydı olan tek ebeveyn başka aileye geçemez, verisi durur', async (p) => {
    const once = await db(p); await kodGir(p, 'BABA22'); const d = await db(p); esit(d.profiles.find((x) => x.id === 'demo-user').family_id, 'demo-family', 'aile değişmemeli');
    esit([d.children.length, d.tasks.length], [once.children.length, once.tasks.length], 'çocuk ve adımlar'); await gorunur(p, /Önce onları sil/, 'sunucunun açıklaması'); dogru(!/ayrılınsın mı/.test(p.sonPencere || ''), 'silme sözü veren soru çıkmamalı');
  }, { veri: ikinci });
  akis('aile: yanlış aile kodu', async (p) => {
    await aile(p, 'Hesap'); await bas(p, 'Kod gir', { ms: 800 }); await yaz(p, 'Kod', 'YOKYOK'); await bas(p, 'Devam', { ms: 1000 }); if ((await adlar(p)).includes('Katıl')) await bas(p, 'Katıl', { ms: 1200 }); esit((await db(p)).profiles.find((x) => x.id === 'demo-user').family_id, 'demo-family', 'aile değişmemeli'); await gorunur(p, /geçersiz|bulunamadı|yanlış|eşleşmedi|süresi/i, 'hata metni');
  });
  akis('aile: bildirim ayarları', async (p) => {
    const oku = async () => JSON.parse(await p.evaluate(() => localStorage.getItem('demo-notification-prefs') || '{}')); await git(p, 'NotificationSettings'); await bekle(p, 1000);
    await bas(p, /^Rutinler: Günde tek bildirim/, { ms: 700 }); await bas(p, /^Tek adımlar: Kapalı/, { ms: 700 }); await bas(p, 'Hatırlatmalar ve ipuçları', { ms: 700 }); const s = await oku(); esit([s.routine_mode, s.step_mode, s.tips], ['day', 'off', false], 'kaydedilen ayar');
    const ozet = (await dugmeler(p)).find((x) => x.ad === 'Günün özeti'); dogru(ozet?.kapali, 'günde tek bildirim seçiliyken Günün özeti kilitli olmalı');
    await git(p, 'Tabs', { screen: 'Bugün' }); await git(p, 'NotificationSettings'); await bekle(p, 900); const sec = await p.evaluate(() => [...document.querySelectorAll('[role=radio][aria-checked=true]')].filter((e) => e.offsetParent !== null).map((e) => e.getAttribute('aria-label').slice(0, 30))); dogru(sec.some((x) => /^Rutinler: Günde tek/.test(x)) && sec.some((x) => /^Tek adımlar: Kapalı/.test(x)), `yeniden açınca seçim ${sec.join(' · ')}`);
  });
};
