// Kurulum ve tanışma soruları, profil ve çocuk düzenleme, bildirim listesi, rapor, çizelge
module.exports = ({ akis, yerel, git, bas, yaz, yazGonder, bekle, esit, dogru, gorunur, db, dugmeler, metin }) => {
  const adlar = async (p) => (await dugmeler(p)).map((x) => x.ad || x.yazi);
  // Soru akışını yürür: seçenekte ilkini işaretler, izin ekranında izin(ad) ile karar verir. bitti(adlar) doğru olunca durur.
  const yuru = async (p, bitti, izin, iz = []) => {
    for (let n = 0; n < 90; n++) {
      const l = await dugmeler(p), ad = l.map((x) => x.ad || x.yazi); if (bitti(ad)) return iz;
      const ilk = (re) => l.find((x) => !x.kapali && re.test(x.ad || x.yazi));
      const karar = ad.some((x) => /^Onayla/.test(x)) && ad.some((x) => /^Atla/.test(x));
      const secenek = l.find((x) => !x.kapali && !/^(Geri|Bu soruyu geç|İleri|Kapat|Bilgi:)/.test(x.ad || x.yazi)); const ileri = ilk(/^(İleri|Devam|Başlayalım|Başla|Kurdum)$/);
      const sonra = iz.includes('Kurdum') && ilk(/^Sonra yaparım$/); // cihaz kurulumu bir kez denenir
      const s = karar ? (izin ? ilk(/^Onayla/) : ilk(/^Atla/)) : sonra || ileri || secenek; dogru(s, `ilerlenemiyor: ${ad.join(' · ')}`);
      iz.push(karar ? `izin:${izin}` : s.ad || s.yazi); await bas(p, s.ad || s.yazi, { sira: 0, ms: 450 });
    }
    throw new Error(`soru akışı bitmedi: ${iz.slice(-5).join(' > ')}`);
  };
  module.exports.yuru = yuru;
  const bos = { veri: 'd.intake_answers = [];' }, izinli = { ...bos, yerel: { 'demo-intake-consent': '1' } };

  const YENI = { veri: "d.children = []; d.tasks = []; d.task_assignments = []; d.completions = []; d.intake_answers = []; d.clinic_links = []; Object.assign(d.profiles.find((x) => x.id === 'demo-user'), { setup_completed_at: null, nickname: '' });" };

  // Dokuz hassas yanıt (src/lib/intakeConsentRule.ts) yalnız izin varken yazılır
  const HASSAS = /^child_(therapists|organizing|effort_avoid|waiting|rules_argue|tantrums|feelings|worry|transitions)$/;
  const anaEkran = (a) => a.some((x) => /Bugün, ana sayfa|^Tamam$/.test(x));
  const SABAH = require('../../../src/data/routines.json').routines?.find((r) => r.id === 'morning').items.map((x) => x.time), kay = (s, dk) => { const [a, b] = s.split(':').map(Number), t = a * 60 + b + dk; return `${String(Math.floor(t / 60)).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`; };
  const cocuk = (d, ad) => d.children.find((c) => c.name === ad);

  akis('tanışma: sorular, izin verilir, sonra geri alınır', async (p) => {
    await git(p, 'Intake'); await bekle(p, 1200); await yuru(p, anaEkran, true); let d = await db(p); const say = (d) => d.intake_answers.filter((a) => HASSAS.test(a.question_key));
    esit(say(d).length, 18, 'iki çocuk için dokuz yanıt'); dogru(d.intake_answers.length > 24, `yalnız ${d.intake_answers.length} yanıt`); if ((await adlar(p)).includes('Tamam')) await bas(p, 'Tamam');
    await git(p, 'Tabs', { screen: 'Aile' }); await bekle(p, 1000); await bas(p, 'Hesap', { ms: 900 }); await bas(p, 'Kişisel öneri izni', { ms: 900 }); const k = (await adlar(p)).find((x) => /geri al|kaldır|kapat/i.test(x) && x !== 'Kapat'); dogru(k, (await adlar(p)).join(' · '));
    await bas(p, k, { sira: 0, ms: 900 }); const e = (await adlar(p)).filter((x) => /geri al|kaldır|sil/i.test(x)).at(-1); if (e && say(await db(p)).length === 18) await bas(p, e, { ms: 1200 }); d = await db(p); esit(say(d).length, 9, 'yalnız o çocuğun yanıtları silinir');
  }, izinli);
  akis('tanışma: izin verilmez, öteki sorular sürer', async (p) => {
    await git(p, 'Intake'); await bekle(p, 1200); await yuru(p, anaEkran, false); const d = await db(p); esit(d.intake_answers.filter((a) => HASSAS.test(a.question_key)).length, 0, 'hassas yanıt'); dogru(d.intake_answers.length > 8, `yalnız ${d.intake_answers.length} yanıt`);
  }, izinli);
  akis('kurulum: çocuğun adını düzelt', async (p) => {
    await git(p, 'Setup'); await bekle(p, 1200); await bas(p, 'Nazlı adını düzenle'); await yazGonder(p, /yeni ad/, 'Nazlıcan'); await bekle(p, 700); dogru(cocuk(await db(p), 'Nazlıcan'), 'klavyeden onay');
    await bas(p, 'Arven adını düzenle'); await yaz(p, /yeni ad/, 'Arvenim'); await bas(p, 'Devam', { ms: 900 }); dogru(cocuk(await db(p), 'Arvenim'), 'Devam yazılanı kaydetmeli');
  });
  akis('kurulum: yeni aile, baştan sona', async (p) => {
    await bekle(p, 1200); const var_ = (re) => (a) => a.some((x) => re.test(x)); await yuru(p, var_(/^Çocuğunu ekle$/), false); await bas(p, 'Çocuğunu ekle', { ms: 900 });
    await yaz(p, 'Çocuğunun adı', 'Deniz'); await bas(p, 'Kaydet', { ms: 1200 }); await yuru(p, var_(/adını düzenle$/), false); await bas(p, /^Devam/, { ms: 700 });
    for (let i = 0; i < 20 && !/Takma ad/.test(await metin(p)); i++) await bekle(p, 500); await yaz(p, 'Takma adın', 'Annesi'); await bas(p, "İleri", { ms: 900 }); await yuru(p, var_(/Bugün, ana sayfa|Rutin ekle|^Anladım$|^Tamam$|^Atla$/), false);
    const d = await db(p); esit(d.children.map((c) => [c.name, c.family_id]), [['Deniz', 'demo-family']], 'çocuk'); const u = d.profiles.find((x) => x.id === 'demo-user'); esit(u.nickname, 'Annesi', 'takma ad'); dogru(u.setup_completed_at, 'kurulum bitti kaydı'); dogru(d.intake_answers.length > 8, `yalnız ${d.intake_answers.length} yanıt`);
  }, YENI);
  akis('aile: profilini düzenle', async (p) => {
    await git(p, 'Tabs', { screen: 'Aile' }); await bekle(p, 1000); await bas(p, 'Profili düzenle', { ms: 700 }); await bas(p, 'Okti, Kaptan'); await yaz(p, 'Çocuğunun sana seslendiği ad', 'Annecik'); await bas(p, 'Kaydet', { ms: 1500 });
    const u = (await db(p)).profiles.find((x) => x.id === 'demo-user'); esit(u.nickname, 'Annecik', 'seslenilen ad'); esit(u.avatar, 'okti_baba_2', 'resim (Kaptan)');
  });
  akis('aile: çocuğun adı ve resmi', async (p) => {
    await git(p, 'Tabs', { screen: 'Aile' }); await bekle(p, 1000); await bas(p, 'Nazlı', { ms: 900 }); const once = cocuk(await db(p), 'Nazlı'); await bas(p, 'Nazlı profilini düzenle', { ms: 700 }); await bas(p, 'Pilot'); await yaz(p, 'İsim', 'Nazlım'); await bas(p, 'Kaydet', { ms: 1200 });
    const c = (await db(p)).children.find((x) => x.id === once.id); esit(c.name, 'Nazlım', 'ad'); dogru(c.avatar !== once.avatar, 'resim değişmedi');
  });
  akis('bildirim listesi: tümü okundu', async (p) => {
    await git(p, 'Notifications'); await bekle(p, 900); dogru((await db(p)).notifications.some((n) => !n.read_at), 'okunmamış yok'); await bas(p, 'Hepsini okundu yap', { ms: 1000 }); esit((await db(p)).notifications.filter((n) => n.user_id === 'demo-user' && !n.read_at).length, 0, 'okunmamış');
  });

  akis('bildirim listesi: basılı tutunca silinir', async (p) => {
    await git(p, 'Notifications'); await bekle(p, 900); const once = (await db(p)).notifications.length; await bas(p, /^Nazlı mesaj gönderdi ?Çıkartma/, { uzun: true, ms: 1000 }); esit((await db(p)).notifications.length, once - 1, 'bildirim sayısı');
  });
  akis('hazır rutin: bütün saatler 30 dakika kayar', async (p) => {
    const saatler = (d, once) => d.tasks.filter((t) => !once.has(t.id)).map((t) => t.reminder).sort(); const once = new Set((await db(p)).tasks.map((t) => t.id));
    await git(p, 'Routine', { id: 'morning' }); await bekle(p, 1000);
    await bas(p, 'Bütün saatleri 30 dakika ileri al'); await bas(p, 'Bütün saatleri 30 dakika ileri al'); await bas(p, 'Bütün saatleri 30 dakika geri al'); await bas(p, /^Rutini ekle/, { ms: 1500 });
    const l = saatler(await db(p), once); esit(l.length, 6, 'adım sayısı'); esit(l, SABAH.map((x) => kay(x, 30)), 'saatler');
  });
  // Cihazda parmakla denenir (köprü sürükleyemez)
  if (!process.env.CIHAZ) akis('rutinler: sürükleyip sırala', async (p) => {
    await git(p, 'Tabs', { screen: 'Maceralar' }); await bekle(p, 1500); const tut = p.locator('[aria-label^="Sırayı değiştirmek"]').locator('visible=true'); const sira = () => tut.evaluateAll((l) => l.map((e) => e.getAttribute('aria-label')));
    const once = await sira(); dogru(once.length > 3, 'adım yok'); const a = await tut.nth(1).boundingBox(), c = await tut.nth(3).boundingBox(); const x = a.x + 12, y = a.y + 12, son = y + (c.y - a.y) * 0.7;
    await p.mouse.move(x, y); await p.mouse.down(); await bekle(p, 400); for (let i = 1; i <= 12; i++) { await p.mouse.move(x, y + ((son - y) * i) / 12); await bekle(p, 40); } await bekle(p, 300); await p.mouse.up(); await bekle(p, 1200);
    const beklenen = [once[0], once[2], once[3], once[1], ...once.slice(4)]; esit(await sira(), beklenen, 'ekrandaki sıra'); const ad = beklenen.map((e) => e.replace(/^.*?: /, '')); const t = (await db(p)).tasks.filter((k) => ad.includes(k.title)).sort((k, l) => k.sort_order - l.sort_order).map((k) => k.title); esit(t, ad, 'kaydedilen sıra');
  });
  akis('şablon: kaydet, sonra kaldır', async (p) => {
    await git(p, 'CreateTask'); await bekle(p, 1200); const ad = 'Akşam yemeğini hazırlamaya yardım et'; const say = async () => (await db(p)).saved_templates.filter((x) => x.saved !== false).length; const once = await say();
    await bas(p, `Kaydet: ${ad}`, { ms: 900 }); esit(await say(), once + 1, 'kaydedildi'); const k = (await adlar(p)).find((x) => x.endsWith(ad) && x !== ad); await bas(p, k, { ms: 900 }); esit(await say(), once, 'kaldırıldı');
  });
  akis('uzman: önceki uzmanın kayıtlarını paylaş, durdur', async (p) => {
    const say = async () => ((await db(p)).clinic_link_history || []).filter((x) => x.link_id === 'demo-link').length; await oneri(p); esit(await say(), 0, 'başta paylaşılmaz'); await bas(p, 'Önceki uzmanın kayıtlarını paylaş', { ms: 700 }); esit(await say(), 0, 'onaydan önce'); await bas(p, 'Onaylıyorum', { ms: 1200 }); esit(await say(), 1, 'onaydan sonra');
    const k = (await adlar(p)).find((x) => /Önceki uzmanın kayıt/.test(x)); await bas(p, k, { ms: 700 }); const l = await adlar(p); const o = l.find((x) => /^(Durdur|Kaldır|Paylaşımı durdur|Kapat)$/.test(x)); if (await say()) await bas(p, o, { ms: 1100 }); esit(await say(), 0, 'durdurulunca');
  });

  /* ---------- uzmanın rutin önerileri ---------- */
  const oneri = async (p) => { await git(p, 'Clinician', { linkId: 'demo-link' }); await bekle(p, 1300); };
  const durum = (d, ad) => d.clinic_task_suggestions.filter((x) => x.title === ad).map((x) => x.status);
  akis('öneri: tek adımı ekle', async (p) => {
    await oneri(p); await bas(p, 'Rutinlere ekle', { ms: 1500 }); const d = await db(p); const t = d.tasks.filter((x) => x.title === 'Kıyafetini akşamdan hazırla'); esit(t.length, 1, 'adım sayısı');
    esit([t[0].reminder, t[0].repeat_kind, t[0].repeat_days, d.task_assignments.filter((a) => a.task_id === t[0].id).map((a) => [a.child_id, a.coins])], ['19:30', 'weekly', [1, 2, 3, 4, 5], [['c-nazli', 8]]], 'adımın içeriği');
    const s = d.clinic_task_suggestions.find((x) => x.title === 'Kıyafetini akşamdan hazırla'); esit([s.status, s.task_id], ['accepted', t[0].id], 'öneri');
  });
  akis('öneri: tek adımı isteme', async (p) => { await oneri(p); await bas(p, 'Şimdilik değil', { ms: 1200 }); const d = await db(p); esit(durum(d, 'Kıyafetini akşamdan hazırla'), ['declined'], 'öneri'); dogru(!d.tasks.some((x) => x.title === 'Kıyafetini akşamdan hazırla'), 'adım eklenmemeli'); });
  akis('öneri: rutinin hepsini ekle', async (p) => {
    await oneri(p); await bas(p, 'Hepsini ekle', { ms: 1700 }); const d = await db(p); const t = d.tasks.filter((x) => x.routine_title === 'Sabah rutini' && /yatağını topla|Dişlerini|Kahvaltını/.test(x.title) && x.reminder?.startsWith('07:'));
    esit(t.map((x) => x.reminder).sort(), ['07:00', '07:10', '07:20'], 'adımlar'); esit(['Uyan, yatağını topla', 'Dişlerini fırçala', 'Kahvaltını yap'].map((x) => durum(d, x)[0]), ['accepted', 'accepted', 'accepted'], 'öneriler');
    esit(d.clinic_task_suggestions.filter((x) => x.routine_group && x.status === 'accepted').every((x) => t.some((y) => y.id === x.task_id && y.title === x.title)), true, 'öneri doğru adıma bağlı');
  });
  akis('öneri: rutinden bir adımı çıkar, her gün yap', async (p) => {
    await oneri(p); await bas(p, 'Düzenle', { ms: 700 }); await bas(p, /Dişlerini fırçala/, { ms: 400 }); await bas(p, 'Her gün'); await bas(p, '2 adımı ekle', { ms: 1700 }); const d = await db(p);
    esit(['Uyan, yatağını topla', 'Dişlerini fırçala', 'Kahvaltını yap'].map((x) => durum(d, x)[0]), ['accepted', 'declined', 'accepted'], 'öneriler'); const t = d.tasks.filter((x) => d.clinic_task_suggestions.some((y) => y.task_id === x.id)); esit(t.map((x) => x.repeat_kind), ['daily', 'daily'], 'her gün');
  });
  akis('öneri: rutini isteme', async (p) => { await oneri(p); const once = (await db(p)).tasks.length; await bas(p, 'Şimdilik değil', { sira: 1, ms: 800 }); await bas(p, 'Şimdilik değil', { ms: 1200 }); const d = await db(p); esit(durum(d, 'Kahvaltını yap'), ['declined'], 'öneri'); esit(d.tasks.length, once, 'adım sayısı'); });
  akis('öneri: değişikliği uygula', async (p) => {
    await oneri(p); const s = (await db(p)).clinic_task_suggestions.find((x) => x.kind === 'change' && x.status === 'pending'); await bas(p, 'Uygula', { ms: 1500 }); const d = await db(p); const t = d.tasks.find((x) => x.id === s.target_task_id);
    esit([t.reminder, t.repeat_kind, t.repeat_days], [s.reminder, s.repeat_kind, s.repeat_days], 'adım'); esit(d.clinic_task_suggestions.find((x) => x.id === s.id).status, 'accepted', 'öneri');
  });
  akis('öneri: değişikliği isteme', async (p) => { await oneri(p); const o = await db(p); const s = o.clinic_task_suggestions.find((x) => x.kind === 'change' && x.status === 'pending'); await bas(p, 'Şimdilik değil', { sira: 0, ms: 1200 }); const d = await db(p); esit(d.tasks.find((x) => x.id === s.target_task_id), o.tasks.find((x) => x.id === s.target_task_id), 'adım aynı'); esit(d.clinic_task_suggestions.find((x) => x.id === s.id).status, 'declined', 'öneri'); });
  akis('öneri: bağlantı yokken eklenmez, öneri bekler', async (p) => {
    await oneri(p); await p.evaluate(() => { window.__kes = ['family_tasks_save', 'tasks:insert']; }); await bas(p, 'Rutinlere ekle', { ms: 1500 }); let d = await db(p); esit(durum(d, 'Kıyafetini akşamdan hazırla'), ['pending'], 'öneri beklemeli'); await gorunur(p, /Kaydedilemedi/, 'uyarı');
    await p.evaluate(() => { window.__kes = null; }); await bas(p, 'Tamam', { ms: 900 }); await bas(p, 'Rutinlere ekle', { ms: 1500 }); d = await db(p); esit([durum(d, 'Kıyafetini akşamdan hazırla'), d.tasks.filter((x) => x.title === 'Kıyafetini akşamdan hazırla').length], [['accepted'], 1], 'ikinci deneme');
  });
  akis('uzman: değişiklik önerisini geri çek', async (p) => {
    await oneri(p); await bas(p, 'İptal / değiştir', { sira: 0, ms: 900 }); const g = p.getByLabel('Gün seç').locator('visible=true').last(), s = p.getByLabel('Saat').locator('visible=true').last();
    await g.fill(yerel(5)).catch(() => {}); await s.fill('16:00').catch(() => {}); await yaz(p, /Kısa not/, 'Gezi var'); await bas(p, /^Öneriyi uzmanıma gönder/, { ms: 1100 }); if ((await adlar(p)).includes('Tamam')) await bas(p, 'Tamam');
    const x = (await db(p)).session_requests.at(-1); esit(x.status, 'pending', 'istek'); await bas(p, 'Öneriyi geri al', { ms: 1200 }); const y = (await db(p)).session_requests.find((r) => r.id === x.id); dogru(!y || y.status !== 'pending', 'istek geri çekilmedi');
  });
  akis('uzman: davranış kaydında çocuk kendiliğinden seçilmez', async (p) => {
    await git(p, 'Abc', { new: true }); await bekle(p, 1000); const once = (await db(p)).abc_events.length; esit((await dugmeler(p)).filter((x) => /^(Nazlı|Arven)$/.test(x.ad || x.yazi)).length, 2, 'çocuk seçenekleri'); await bas(p, /^Kaydet/, { ms: 900 });
    await gorunur(p, /Hangi çocuk/, 'çocuk sorusu'); esit((await db(p)).abc_events.length, once, 'kayıt');
  });
  // Kişisel öneriler (lib/recommend.ts): bayrak yokken bölüm ve ek istek yok; açıkken en çok üç adım, seçilen adım listedeki gibi eklenir
  akis('öneri: yanıtlardan adım önerisi', async (p) => {
    const kur = (flags) => p.evaluate((flags) => {
      const k = Object.keys(localStorage).find((x) => { try { return !!JSON.parse(localStorage.getItem(x)).profiles; } catch { return false; } });
      const d = JSON.parse(localStorage.getItem(k)); const c = d.children.find((x) => x.family_id === 'demo-family');
      const a = (q, v) => ({ id: q, user_id: d.sessions.parent.user.id, family_id: 'demo-family', child_id: c.id, question_key: q, answer: v, version: 'v1', updated_at: new Date().toISOString() });
      d.intake_answers = [a('child_goals', ['bedtime']), a('child_worry', ['every_day'])]; localStorage.setItem(k, JSON.stringify(d));
      localStorage.setItem('demo-client-config', JSON.stringify({ app: {}, flags })); return c.name;
    }, flags);
    const ac = async (flags) => { const ad = await kur(flags); await p.reload(); await bekle(p, 2500); await git(p, 'CreateTask'); await bekle(p, 1500); return ad; };
    const nefes = async () => (await dugmeler(p)).some((x) => /derin nefes.*İçi sıkıldığında/.test(x.ad || ''));
    const cocuk = await ac({}); dogru(!(await dugmeler(p)).some((x) => /Hedefin: rahat bir uyku saati/.test(x.ad || '')), 'bayrak yokken öneri görünmemeli');
    await ac({ personal_steps: true }); await gorunur(p, new RegExp(`${cocuk} için öneriler`), 'öneri başlığı'); dogru(!(await nefes()), 'izin ve bayrak yokken sıklık yanıtı etkilememeli');
    await ac({ personal_steps: true, intake_recommendations: true }); dogru(await nefes(), 'sıklık yanıtından öneri');
    const once = (await db(p)).tasks.length; await bas(p, /Yatmadan 20 dakika.*Hedefin/, { ms: 600 }); await bas(p, /Devam · 1 adım/, { ms: 1200 }); await bas(p, /Adımı ekle|Ekle/, { ms: 1500 });
    esit((await db(p)).tasks.length, once + 1, 'eklenen adım');
  });
};
