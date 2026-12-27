// Kurulum ve tanışma soruları, profil ve çocuk düzenleme, bildirim listesi, rapor, çizelge
module.exports = ({ akis, yerel, git, bas, yaz, yazGonder, bekle, esit, dogru, gorunur, db, dugmeler, metin }) => {
  const adlar = async (p) => (await dugmeler(p)).map((x) => x.ad || x.yazi);
  // Soru akışını yürür: seçenekte ilkini işaretler, izin ekranında izin(ad) ile karar verir. bitti(adlar) doğru olunca durur.
  const yuru = async (p, bitti, izin, iz = []) => {
    for (let n = 0; n < 90; n++) {
      const l = await dugmeler(p), ad = l.map((x) => x.ad || x.yazi); if (bitti(ad)) return iz;
      const ilk = (re) => l.find((x) => !x.kapali && re.test(x.ad || x.yazi));
      const karar = ad.some((x) => /^Onayla/.test(x)) && ad.some((x) => /^Atla/.test(x));
      const secenek = l.find((x) => !x.kapali && !/^(Geri|Bu soruyu geç|İleri|Kapat|Bilgi:)/.test(x.ad || x.yazi)); const ileri = ilk(/^(İleri|Devam|Başlayalım|Başla)$/);
      const s = karar ? (izin ? ilk(/^Onayla/) : ilk(/^Atla/)) : ileri || secenek; dogru(s, `ilerlenemiyor: ${ad.join(' · ')}`);
      iz.push(karar ? `izin:${izin}` : s.ad || s.yazi); await bas(p, s.ad || s.yazi, { sira: 0, ms: 450 });
    }
    throw new Error(`soru akışı bitmedi: ${iz.slice(-5).join(' > ')}`);
  };
  module.exports.yuru = yuru;
  const bos = { veri: 'd.intake_answers = [];' }, izinli = { ...bos, yerel: { 'demo-intake-consent': '1' } };

  // Dokuz hassas yanıt (src/lib/intakeConsentRule.ts) yalnız izin varken yazılır
  const HASSAS = /^child_(therapists|organizing|effort_avoid|waiting|rules_argue|tantrums|feelings|worry|transitions)$/;
  const anaEkran = (a) => a.some((x) => /Bugün, ana sayfa|^Tamam$/.test(x));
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
  akis('aile: profilini düzenle', async (p) => {
    await git(p, 'Tabs', { screen: 'Aile' }); await bekle(p, 1000); await bas(p, 'Profili düzenle', { ms: 700 }); await bas(p, 'Okti, Kaptan'); await yaz(p, 'Çocuğunun sana seslendiği ad', 'Annecik'); await bas(p, 'Kaydet', { ms: 1500 });
    const u = (await db(p)).profiles.find((x) => x.id === 'demo-user'); esit(u.nickname, 'Annecik', 'seslenilen ad'); esit(u.avatar, 'okti_baba_2', 'resim (Kaptan)');
  });
  akis('aile: çocuğun adı ve resmi', async (p) => {
    await git(p, 'Tabs', { screen: 'Aile' }); await bekle(p, 1000); await bas(p, 'Nazlı', { ms: 900 }); const once = cocuk(await db(p), 'Nazlı'); await bas(p, 'Nazlı profilini düzenle', { ms: 700 }); await bas(p, 'Pilot'); await yaz(p, 'İsim', 'Nazlım'); await bas(p, 'Kaydet', { ms: 1200 });
    const c = (await db(p)).children.find((x) => x.id === once.id); esit(c.name, 'Nazlım', 'ad'); dogru(c.avatar !== once.avatar, 'resim değişmedi');
  });
  akis('bildirim listesi: tümü okundu', async (p) => {
    await git(p, 'Notifications'); await bekle(p, 900); dogru((await db(p)).notifications.some((n) => !n.read_at), 'okunmamış yok'); await bas(p, 'Tümü okundu', { ms: 1000 }); esit((await db(p)).notifications.filter((n) => n.user_id === 'demo-user' && !n.read_at).length, 0, 'okunmamış');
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
};
