// Dayanıklılık: bağlantı kopması, öteki ebeveynin aynı anda yaptığı değişiklik, çok kayıt, yarıda kalan işlem (27 Aralık 2026 incelemesi)
module.exports = ({ akis, git, bas, yaz, bekle, esit, dogru, gorunur, db, yerel, metin, dugmeler, cagrilar }) => {
  const { DEPO } = require('../ortak.cjs'); const kes = (p, v) => p.evaluate((v) => { window.__kes = v; }, v);
  const baskasi = (p, src) => p.evaluate(([k, src]) => { const d = JSON.parse(localStorage.getItem(k)); new Function('d', src)(d); localStorage.setItem(k, JSON.stringify(d)); }, [DEPO, src]);
  const adlar = async (p) => (await dugmeler(p)).map((x) => x.ad || x.yazi);
  const var_ = async (p, re) => (await adlar(p)).some((x) => re.test(x));
  const varsa = async (p, re) => { if (await var_(p, re)) await bas(p, re); };
  const oduller = async (p) => { await git(p, 'Rewards'); await bekle(p, 1100); await varsa(p, /^Atla$/); await bekle(p, 300); };
  const uzmanim = async (p) => { await git(p, 'Tabs', { screen: 'Uzmanım' }); await bekle(p, 1500); };

  // ---- ödüller ve Güneş Taşı
  akis('saglam: "Tümü" 200 hareketten fazlasını da toplar', async (p) => {
    const d = await db(p); const kazanilan = d.sun_stone_ledger.filter((x) => x.child_id === 'c-arven' && x.amount > 0).reduce((a, x) => a + x.amount, 0); dogru(kazanilan > 1200, `deneme verisi az: ${kazanilan}`);
    await git(p, 'Stones', { childId: 'c-arven' }); await bekle(p, 1500); await bas(p, 'Tümü', { ms: 900 }); await gorunur(p, new RegExp(`\\+${kazanilan}(?!\\d)`), 'kazanılan toplam');
  }, { veri: `for (let i = 0; i < 1300; i++) d.sun_stone_ledger.push({ id: 9000 + i, family_id: 'demo-family', child_id: 'c-arven', amount: 1, reason: 'task', ref: 'x' + i, note: null, created_at: new Date(Date.now() - 100 * 864e5 - i * 6e4).toISOString() });` });
  akis('saglam: okunamayan geçmiş "hareket yok" demez, Tekrar dene çalışır', async (p) => {
    await kes(p, ['sun_stone_ledger:select']); await git(p, 'Stones', { childId: 'c-nazli' }); await bekle(p, 1200); await gorunur(p, /geçmişi yüklenemedi/, 'uyarı'); dogru(!/Bu dönemde hareket yok/.test(await metin(p)), '"hareket yok" yazmamalı');
    await kes(p, null); await bas(p, 'Tekrar dene', { ms: 1200 }); dogru(!/geçmişi yüklenemedi/.test(await metin(p)), 'uyarı kalkmalı');
  });
  akis('saglam: okunamayan bakiye sıfır görünmez', async (p) => {
    await kes(p, ['sun_stones_spendable']); await oduller(p); await gorunur(p, /–/, 'bakiye çizgisi'); dogru(await var_(p, /^Nazlı: okunamadı/), 'bakiye düğmesinin adı'); await gorunur(p, /tam yüklenemedi/, 'yenileme uyarısı');
    await kes(p, null); await bas(p, /tam yüklenemedi/, { ms: 1200 }); dogru(await var_(p, /^Nazlı: \d+ Güneş Taşı/), 'bakiye gelmeli');
  });
  akis('saglam: öteki ebeveyn ödülü değiştirince yeniden sorar', async (p) => {
    const say = async () => (await db(p)).reward_requests.length; const once = await say(); await oduller(p); await bas(p, 'Parkta 30 dakika: Nazlı için ver'); await varsa(p, /^Anladım/);
    await baskasi(p, `d.rewards.find((r) => r.id === 'r-park').title = 'Parkta 60 dakika';`); await bas(p, 'Ödül ver', { ms: 1500 }); esit(await say(), once, 'eski ödül verilmemeli'); await gorunur(p, /Parkta 60 dakika/, 'yeni ad');
    await varsa(p, /^Tamam$/); await bas(p, 'Ödül ver', { ms: 1500 }); esit(await say(), once + 1, 'yeniden onaylayınca bir kez');
  });
  akis('saglam: bağlantı yokken ödül formu açık kalır', async (p) => {
    const say = async () => (await db(p)).rewards.filter((r) => r.title === 'Müze gezisi').length; await oduller(p); await bas(p, /^Yeni ödül/); await varsa(p, /^Anladım/); await bekle(p, 600); await yaz(p, 'Ödül adı', 'Müze gezisi'); await bas(p, /^10 Güneş Taşı/);
    await kes(p, ['rewards:insert']); await bas(p, 'Kaydet', { ms: 1500 }); esit(await say(), 0, 'yazılmamalı'); await varsa(p, /^Tamam$/); await kes(p, null);
    dogru(await var_(p, /^Kaydet$/), 'form açık kalmalı'); await bas(p, 'Kaydet', { ms: 1500 }); esit(await say(), 1, `bir kez eklenmeli: ${(await metin(p)).slice(-300)}`);
  });
  akis('saglam: kayıtlı ödülün türü değişir', async (p) => {
    await oduller(p); await bas(p, /^Film gecesi(?!.*için ver)/); await bekle(p, 700); await bas(p, 'Harçlık', { ms: 400 }); await bas(p, 'Kaydet', { ms: 1500 });
    let r = (await db(p)).rewards.find((x) => x.id === 'r-film'); esit([r.kind, r.unit], ['exchange', 'money'], 'tür'); await bas(p, /^Film gecesi(?!.*için ver)/); await bekle(p, 700); await bas(p, 'Tek seferlik', { ms: 400 }); await bas(p, 'Kaydet', { ms: 1500 });
    r = (await db(p)).rewards.find((x) => x.id === 'r-film'); esit([r.kind, r.unit], ['item', null], 'tür geri');
  });
  akis('saglam: hediyenin fiyatı değişince gönderilmez, yeni fiyat söylenir', async (p) => {
    const say = async () => (await db(p)).parent_stone_ledger.length; const once = await say(); await git(p, 'GiftShop'); await bekle(p, 1200); const ad = (await adlar(p)).find((x) => /2 Güneş Taşı/.test(x)); dogru(ad, `eşya yok: ${(await adlar(p)).slice(0, 12).join(' · ')}`);
    await bas(p, ad, { sira: 0 }); await baskasi(p, 'd.gift_items.forEach((i) => { i.stones += 1; });'); await bas(p, /gönder/i, { ms: 1200 }); esit(await say(), once, 'taş düşmemeli'); await gorunur(p, /Fiyat değişti|artık 3 Güneş Taşı/, 'uyarı');
  });

  // ---- uzman
  akis('saglam: çocuk değişince olay taslağı sıfırlanır', async (p) => {
    await git(p, 'Incident'); await bekle(p, 1200); await bas(p, 'Nazlı'); await bas(p, /^Kardeşine vurma/, { ms: 500 }); await bas(p, 'İleri', { ms: 700 }); await yaz(p, /Kaç kez oldu/, '7'); await bas(p, /^Geri/, { ms: 600 });
    await bas(p, 'Arven', { ms: 600 }); await bas(p, /^Sofradan kalkma/, { ms: 500 }); await bas(p, 'İleri', { ms: 700 });
    esit(await p.getByLabel(/Kaç kez oldu/).locator('visible=true').last().inputValue(), '', 'Nazlı için yazılan sayı Arven\'e taşınmamalı');
  }, { veri: `const l = d.clinic_links.find((x) => x.id === 'demo-link'); d.clinic_links.push({ ...l, id: 'demo-link-a', child_id: 'c-arven' }); const b = d.clinic_target_behaviors.find((x) => x.log_type === 'frequency'); d.clinic_target_behaviors.push({ ...b, id: 'b-arven', link_id: 'demo-link-a', title: 'Sofradan kalkma' });` });
  akis('saglam: beşten çok randevu düğmeyle açılır', async (p) => {
    await uzmanim(p); await varsa(p, /^Randevuları göster/); await bekle(p, 500); const once = (await metin(p)).match(/İptal \/ değiştir|Geleceğiz/g)?.length ?? 0; await bas(p, /randevu daha göster/, { ms: 700 });
    const sonra = (await metin(p)).match(/İptal \/ değiştir|Geleceğiz/g)?.length ?? 0; dogru(sonra > once, `yeni randevu görünmedi (${once} → ${sonra})`); dogru(!(await var_(p, /randevu daha göster/)), 'hepsi açıldıysa düğme kalkmalı');
  }, { veri: `const s = d.clinic_sessions.find((x) => x.status === 'planned'); for (let i = 1; i <= 6; i++) d.clinic_sessions.push({ ...s, id: 'cok-' + i, starts_at: new Date(Date.now() + (20 + i) * 864e5).toISOString() });` });
  akis('saglam: süresi dolan randevu teklifi görünmez', async (p) => { await uzmanim(p); dogru(!/Uygun olan(ı)? seç|teklif/i.test((await adlar(p)).join(' · ')) || !(await var_(p, /^Bu saat uygun/)), 'süresi dolan teklif yanıtlanabiliyor'); }, { veri: `d.clinic_sessions.filter((x) => x.status === 'offered').forEach((x) => { x.offer_expires_at = new Date(Date.now() - 6e4).toISOString(); });` });
  akis('saglam: paket eklendi ama karar gitmedi: yalnız yeniden iletilir', async (p) => {
    await uzmanim(p); const say = async () => (await db(p)).tasks.length; const once = await say(); await kes(p, ['clinic_task_suggestions:update']); await bas(p, 'Hepsini ekle', { ms: 1600 }); const eklenen = (await say()) - once; dogru(eklenen > 1, `adım eklenmedi (${eklenen})`);
    await varsa(p, /^Tamam$/); dogru(await var_(p, /^Yeniden ilet$/), 'Yeniden ilet düğmesi'); await kes(p, null); await bas(p, 'Yeniden ilet', { ms: 1600 }); const d = await db(p); esit(d.tasks.length, once + eklenen, 'adım yinelenmemeli');
    const paket = d.clinic_task_suggestions.filter((x) => x.routine_group); esit([...new Set(paket.filter((x) => x.task_id).map((x) => x.status))], ['accepted'], 'karar'); esit(paket.filter((x) => x.task_id).length, eklenen, 'adımla öneri eşleşmeli');
  });
  akis('saglam: paylaşım okunamayınca "uzmanın yok" denmez', async (p) => {
    await kes(p, true); await uzmanim(p); await bekle(p, 600); const once = await metin(p); await kes(p, null); if (await var_(p, /^Tekrar dene$/)) { dogru(/yüklenemedi/.test(once), 'açıklama'); await bas(p, 'Tekrar dene', { ms: 1500 }); } await gorunur(p, /Randevu/, 'uzman bilgisi gelmeli');
  });
  akis('saglam: davranış kaydı düğmeyle silinir', async (p) => {
    const say = async () => (await db(p)).abc_events.length; const once = await say(); await git(p, 'Abc', { childId: 'c-nazli' }); await bekle(p, 1200); await bas(p, /^Kaydı sil: /, { sira: 0, ms: 600 }); await varsa(p, /^Sil$/); await bekle(p, 1000); dogru((await say()) < once, 'kayıt silinmedi');
  });

  // ---- aile, bildirim, hesap
  akis('saglam: süresi dolmuş duraklatma sınır değişikliğini engellemez', async (p) => {
    await git(p, 'Tabs', { screen: 'Aile' }); await bekle(p, 900); await bas(p, 'Nazlı', { ms: 900 }); await bas(p, 'Az', { ms: 1200 }); const r = (await db(p)).child_push_settings.find((x) => x.child_id === 'c-nazli'); esit([r.reminder_cap, r.reminders_paused_until ?? null], [1, null], 'sınır ve duraklatma');
  }, { veri: `const r = d.child_push_settings.find((x) => x.child_id === 'c-nazli'); r.enabled = true; r.reminder_cap = 2; r.reminders_paused_until = '2026-01-05';` });
  akis('saglam: okundu yazılamazsa bildirim yeniden okunmamış olur', async (p) => {
    await git(p, 'Notifications'); await bekle(p, 900); const say = async () => (await db(p)).notifications.filter((n) => n.user_id === 'demo-user' && !n.read_at).length; const once = await say(); dogru(once > 0, 'okunmamış yok');
    await kes(p, ['mark_notifications_read']); await bas(p, 'Hepsini okundu yap', { ms: 1200 }); esit(await say(), once, 'sunucuda okunmamış kalmalı'); await varsa(p, /^Tamam$/); await kes(p, null); await bas(p, 'Hepsini okundu yap', { ms: 1200 }); esit(await say(), 0, 'yeniden denenebilmeli');
  });
  akis('saglam: aile bilgisi okunamadan hesap silinemez', async (p) => {
    await kes(p, true); await git(p, 'DeleteAccount'); await bekle(p, 1200); const l = await dugmeler(p); const sil = l.filter((x) => /sil/i.test(x.ad || x.yazi) && !/Tekrar/.test(x.ad || x.yazi)); dogru(sil.every((x) => x.kapali), `silme düğmesi açık: ${sil.map((x) => x.ad || x.yazi)}`); await kes(p, null);
  });
  akis('saglam: Gelişim onay bekleyen adımı söyler', async (p) => { const n = (await db(p)).completions.filter((c) => c.status === 'pending' && c.child_id === 'c-nazli' && c.date === yerel()).length; dogru(n > 0, 'bekleyen yok'); await git(p, 'Tabs', { screen: 'Gelişim' }); await bekle(p, 1000); await varsa(p, /^Nazlı/); await gorunur(p, /adım onayını bekliyor/, 'not'); });

  // ---- yeniden deneme ve iki ebeveyn (27 Aralık 2026, ikinci inceleme)
  akis('saglam: yanıtı kaybolan rutin yeniden eklenince çoğalmaz', async (p) => {
    const say = async () => (await db(p)).tasks.length; const once = await say(); await git(p, 'Routine', { id: 'morning' }); await bekle(p, 1200); await kes(p, ['~family_tasks_save']); await bas(p, /^Rutini ekle/, { ms: 1500 });
    const yazilan = (await say()) - once; dogru(yazilan > 1, `sunucuya yazılmadı (${yazilan})`); await varsa(p, /^Tamam$/); await kes(p, null); await bas(p, /^Rutini ekle/, { ms: 1600 }); esit((await say()) - once, yazilan, 'adım sayısı');
  });
  akis('saglam: öteki ebeveynin kabul ettiği paket ikinci kez eklenmez', async (p) => {
    await uzmanim(p); const say = async () => (await db(p)).tasks.length; const once = await say(); await baskasi(p, `d.clinic_task_suggestions.forEach((x) => { if (x.status === 'pending') x.status = 'accepted'; });`);
    await bas(p, 'Hepsini ekle', { ms: 1600 }); esit(await say(), once, 'adım sayısı'); dogru(!(await var_(p, /^Hepsini ekle$/)), 'yanıtlanmış paket kalkmalı');
  });
  akis('saglam: fiyat okunamazsa hediye gitmez', async (p) => {
    const say = async () => (await db(p)).parent_stone_ledger.length; const once = await say(); await git(p, 'GiftShop'); await bekle(p, 1200); await bas(p, (await adlar(p)).find((x) => /2 Güneş Taşı/.test(x)), { sira: 0 }); await kes(p, ['gift_items:select']); await bas(p, /gönder/i, { ms: 1200 }); esit(await say(), once, 'taş düşmemeli');
  }, { yerel: { 'demo-eski-sunucu': '1' } });
  akis('saglam: yanıtı kaybolan hediye yeniden gönderilince çoğalmaz', async (p) => {
    const say = async () => { const d = await db(p); return [d.parent_stone_ledger.length, (d.child_gifts ?? []).length]; }; const [t, h] = await say(); await git(p, 'GiftShop'); await bekle(p, 1200); const ad = (await adlar(p)).find((x) => /2 Güneş Taşı/.test(x)); await bas(p, ad, { sira: 0 });
    await kes(p, ['~send_gift']); await bas(p, /gönder/i, { ms: 1200 }); esit(await say(), [t + 1, h + 1], 'sunucu ilk isteği işledi'); await kes(p, null); const tamam = (await adlar(p)).find((x) => /^Tamam$/.test(x)); if (tamam) await bas(p, tamam, { ms: 500 });
    await bas(p, /gönder/i, { ms: 1500 }); esit(await say(), [t + 1, h + 1], 'ikinci hediye ve ikinci taş düşmesi olmamalı'); await gorunur(p, /posta kutusunda olacak/, 'gönderildi bilgisi');
  });
  // Aynı kimlikle yineleme (retryId.ts): sunucu yaptı, yanıt kayboldu; kişi yeniden deneyince taş ikinci kez düşmez
  const nazli = async (p) => { const d = await db(p); return [d.sun_stone_ledger.filter((x) => x.child_id === 'c-nazli').reduce((a, x) => a + x.amount, 0), d.reward_requests.length]; };
  akis('saglam: yanıtı kaybolan ödül yeniden verilince taş bir kez düşer', async (p) => {
    const ver = async () => { await bas(p, 'Parkta 30 dakika: Nazlı için ver'); await varsa(p, /^Anladım/); await bas(p, 'Ödül ver', { ms: 2600 }); };
    const [t, n] = await nazli(p); await oduller(p); await kes(p, ['~give_reward']); await ver(); esit(await nazli(p), [t - 5, n + 1], 'sunucu ilk isteği işledi'); await gorunur(p, /Ödül verilemedi/, 'uyarı');
    await kes(p, null); await varsa(p, /^Tamam$/); await bekle(p, 500); await ver(); esit(await nazli(p), [t - 5, n + 1], 'ikinci ödül olmamalı'); dogru(!/Ödül verilemedi/.test(await metin(p)), 'ikinci deneme başarılı');
    await bekle(p, 600); await ver(); esit(await nazli(p), [t - 10, n + 2], 'sonraki ödül yeni iş');
  });
  akis('saglam: yanıtı kaybolan taş düşürme yeniden denenince bir kez düşer', async (p) => {
    const dus = async () => { await bas(p, /^Nazlı: -?\d+ Güneş Taşı/, { sira: 0, ms: 900 }); await bas(p, 'Güneş Taşı düşür'); await varsa(p, /^Anladım/); await bas(p, '3 Güneş Taşı', { sira: 0 }); await bas(p, '3 Güneş Taşı düşür', { ms: 2800 }); };
    const [t] = await nazli(p); await oduller(p); await kes(p, ['~deduct_sun_stones']); await dus(); esit((await nazli(p))[0], t - 3, 'sunucu ilk isteği işledi'); await gorunur(p, /düşürülemedi/, 'uyarı');
    await kes(p, null); await varsa(p, /^Tamam$/); await bekle(p, 500); await dus(); esit((await nazli(p))[0], t - 3, 'taş ikinci kez düşmemeli');
  });
  akis('saglam: geç gelen ödül yanıtı yeni açılan formu kapatmaz', async (p) => {
    await oduller(p); await bas(p, /^Film gecesi(?!.*için ver)/); await bekle(p, 700); await yaz(p, 'Ödül adı', 'Film akşamı'); await kes(p, ['rewards:update@3500']); await bas(p, 'Kaydet', { ms: 400 }); await bas(p, 'Vazgeç', { ms: 900 });
    await bas(p, /^Parkta 30 dakika(?!.*için ver)/, { ms: 700 }); await yaz(p, 'Ödül adı', 'Parkta bir saat'); await bekle(p, 3500); dogru(await var_(p, /^Kaydet$/), 'ikinci form kapandı'); await kes(p, null); await bas(p, 'Kaydet', { ms: 1500 });
    const d = await db(p); esit([d.rewards.find((r) => r.id === 'r-film').title, d.rewards.find((r) => r.id === 'r-park').title], ['Film akşamı', 'Parkta bir saat'], 'iki kayıt da yazılmalı');
  });
  akis('saglam: Gelişimdeki onay bağlantısı yalnız o çocuğu açar', async (p) => {
    await git(p, 'Tabs', { screen: 'Gelişim' }); await bekle(p, 1000); await varsa(p, /^Nazlı$/); await bas(p, /adım onayını bekliyor/, { ms: 1200 }); const l = await dugmeler(p); dogru(l.some((x) => /^Nazlı/.test(x.ad || x.yazi) && x.secili !== false), 'süzgeç'); dogru(!l.some((x) => /^Onayla.*Arven|Arven.*onayla/i.test(x.ad || '')), 'Arven listede olmamalı');
  });
  // 28 Aralık 2026: işaret geri alınınca sohbet aynı isteği yeniden yolluyor, ekran "Maximum update depth" ile çöküyordu
  akis('saglam: bağlantı yokken açılan sohbet okundu isteğini yinelemez', async (p) => {
    await git(p, 'Notifications'); await bekle(p, 900); await kes(p, true); await bas(p, /mesaj gönderdi/, { ms: 3500 });
    const n = (await cagrilar(p)).filter((x) => x.ad === 'mark_notifications_read').length; dogru(n >= 1 && n <= 4, `istek sayısı ${n}`); await gorunur(p, /Nazlı/, 'sohbet açık kalmalı'); await kes(p, null);
  });
  // 28 Aralık 2026: sütunun dışındaki boşluktan sayfa kaymıyordu; sekme ya da adım değişince sayfa eski yerinde açılıyordu
  const kayan = (p) => p.evaluate(() => Math.max(0, ...[...document.querySelectorAll('div')].filter((x) => x.checkVisibility() && x.scrollHeight > x.clientHeight + 20 && /auto|scroll/.test(getComputedStyle(x).overflowY)).map((x) => x.scrollTop)));
  if (!process.env.CIHAZ) akis('saglam: geniş ekranda kenar boşluğundan sayfa kayar', async (p) => {
    await p.setViewportSize({ width: 1194, height: 620 });
    for (const [e, q] of [['Tabs', { screen: 'Aile' }], ['Tabs', { screen: 'Gelişim' }], ['Abc'], ['CreateTask'], ['Rewards']]) {
      await git(p, e, q); await bekle(p, 1200); const once = await kayan(p);
      await p.mouse.move(60, 420); await p.mouse.wheel(0, 300); await bekle(p, 500); dogru(await kayan(p) > once, `${e} ${q?.screen ?? ''} kenardan kaymıyor`);
      await p.mouse.wheel(0, -900); await bekle(p, 200);
    }
  });
  if (!process.env.CIHAZ) akis('saglam: KVKK sekmesi değişince sayfa baştan başlar', async (p) => {
    await p.setViewportSize({ width: 390, height: 430 });
    await baskasi(p, `const u = d.sessions.parent.user.id, t = new Date().toISOString(); for (let i = 0; i < 12; i++) d.kvkk_requests.push({ id: 'kaydir-' + i, user_id: u, app: 'parent', kind: 'access', detail: '', child_id: null, status: 'received', received_at: t, due_at: t, answered_at: null });`);
    await git(p, 'Kvkk'); await bekle(p, 1200); await p.mouse.move(200, 330); await p.mouse.wheel(0, 400); await bekle(p, 400);
    dogru(await kayan(p) > 100, 'form kaymadı'); await bas(p, /^Başvurularım$/); await bekle(p, 500); esit(await kayan(p), 0, 'yeni sekmenin yeri');
  });
};
