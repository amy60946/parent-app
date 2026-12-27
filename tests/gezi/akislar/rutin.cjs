// Rutinler: ekleme, düzenleme, silme, onay, geri alma, reddetme
module.exports = ({ akis, git, bas, yaz, bekle, esit, dogru, gorunur, db, yerel, dugmeler }) => {
  const adim = async (p, ad) => (await db(p)).tasks.filter((t) => t.title === ad);
  const taslar = async (p, cocuk) => (await db(p)).sun_stone_ledger.filter((x) => x.child_id === cocuk).reduce((a, x) => a + x.amount, 0);

  akis('rutin: hazır rutin ekle', async (p) => {
    const once = (await db(p)).tasks.length; await git(p, 'CreateTask'); await bekle(p); await bas(p, 'Hazır rutin: Sabah rutini', { sira: 0 });
    await bas(p, 'Arven'); await bas(p, 'Hafta içi'); await bas(p, /^Rutini ekle/, { ms: 900 });
    const d = await db(p); const yeni = d.tasks.slice(once); esit(yeni.length, 6, 'eklenen adım');
    esit([...new Set(yeni.map((t) => `${t.recurring} ${t.repeat_kind} ${t.repeat_days}`))], ['true weekly 1,2,3,4,5'], 'tekrar günleri');
    dogru(yeni.every((t) => /^\d\d:\d\d/.test(t.reminder)), 'saatler yazılmadı'); esit([...yeni.map((t) => t.reminder)].sort(), yeni.map((t) => t.reminder), 'saat sırası');
    const at = d.task_assignments.filter((a) => yeni.some((t) => t.id === a.task_id)); esit([...new Set(at.map((a) => a.child_id))].length, 1, 'yalnız seçili çocuk');
  });
  akis('rutin: yeni adım, düzenle, sil', async (p) => {
    await git(p, 'CreateTask'); await bekle(p); await bas(p, /Yeni bir adım oluştur/); await yaz(p, 'Örn. Çantanı hazırla', 'Balıkları besle'); await yaz(p, 'Çocuğuna kısa bir ipucu yaz', 'Bir tutam yem');
    await bas(p, 'Tekrarlayan'); await bas(p, 'Akşam'); await yaz(p, 'Nazlı için inci', '7'); await bas(p, 'Adımı ekle', { ms: 1200 });
    let [t] = await adim(p, 'Balıkları besle'); dogru(t, 'adım kaydedilmedi'); esit([t.recurring, t.repeat_kind, t.day_part, t.description, t.start_date], [true, 'daily', 'evening', 'Bir tutam yem', yerel()], 'kayıt');
    esit((await db(p)).task_assignments.filter((a) => a.task_id === t.id).map((a) => a.coins).sort(), [5, 7], 'çocuklara göre inci');
    await gorunur(p, /Balıkları besle/, 'yeni adım'); await bas(p, /^Balıkları besle/); if ((await dugmeler(p)).some((x) => x.ad === 'Adımı düzenle')) await bas(p, 'Adımı düzenle');
    await yaz(p, 'Örn. Çantanı hazırla', 'Balıkları doyur'); await bas(p, 'Kaydet', { ms: 1200 });
    esit((await adim(p, 'Balıkları besle')).length, 0, 'eski ad'); [t] = await adim(p, 'Balıkları doyur'); dogru(t, 'düzenleme kaydedilmedi');
    await git(p, 'TaskDetails', { taskId: t.id }); await bekle(p); await bas(p, /^Adımı sil/, { ms: 700 }); if ((await dugmeler(p)).some((x) => x.ad === 'Sil')) await bas(p, 'Sil', { ms: 900 });
    const son = await adim(p, 'Balıkları doyur'); dogru(!son.length || son[0].deleted_at || son[0].archived_at, 'adım silinmedi'); dogru(!(await p.evaluate(() => document.body.innerText)).includes('Balıkları doyur'), 'silinen adım ekranda');
  });
  // Bekleyen iki adım daha: bugün, iki çocukta
  const bekleyen = `const T = d.tasks.filter((t) => t.recurring).slice(0, 3); const iso = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Istanbul' }).format(new Date());
    d.completions = d.completions.filter((c) => c.date !== iso); T.forEach((t, i) => { const a = d.task_assignments.find((x) => x.task_id === t.id); d.completions.push({ id: 'bek-' + i, family_id: 'demo-family', task_id: t.id, child_id: a.child_id, date: iso, status: 'pending', coins: a.coins, completed_at: new Date().toISOString(), created_at: new Date().toISOString() }); });`;
  akis('onay: hızlı onay, geri al, hepsini onayla', async (p) => {
    await git(p, 'Review'); await bekle(p, 900); const bek = async () => (await db(p)).completions.filter((c) => c.status === 'pending'); const n = (await bek()).length; dogru(n >= 2, `deneme verisinde ${n} bekleyen var`);
    const ilk = (await bek()).map((c) => c.id); await bas(p, 'Hızlı onayla', { sira: 0, ms: 1300 }); await gorunur(p, /İlk onayın tamam/); await bas(p, 'Harika', { ms: 700 }); let kalan = await bek(); esit(kalan.length, n - 1, 'bir onay'); const id = ilk.find((x) => !kalan.some((k) => k.id === x));
    const c = (await db(p)).completions.find((x) => x.id === id); const tas = await taslar(p, c.child_id); await bas(p, /Geri al/, { sira: 0, ms: 1200 }); esit((await bek()).length, n, 'geri alınca'); dogru((await taslar(p, c.child_id)) <= tas, 'geri alınca taş artmamalı');
    await bas(p, /^Hepsini onayla/, { ms: 700 }); await bas(p, 'Hepsini onayla', { ms: 1800 }); esit((await bek()).length, 0, 'hepsi onaylanınca bekleyen');
  }, { veri: bekleyen });
  akis('onay: reddet, tekrar dene, notla onayla', async (p) => {
    const say = async (s) => (await db(p)).completions.filter((c) => c.status === s).length; await git(p, 'Review'); await bekle(p, 900);
    const satir = () => bas(p, /: incele/, { sira: 0, ms: 900 }); dogru((await say('pending')) >= 3, 'üç bekleyen gerekir');
    await satir(); await bas(p, 'Reddet', { ms: 1200 }); esit([await say('rejected'), await say('pending')], [1, 2], 'reddet');
    await git(p, 'Review'); await bekle(p); await satir(); await yaz(p, 'Örn. Yatağı da toplarsan tamam', 'Bir daha dene'); await bas(p, 'Tekrar dene', { ms: 1200 });
    esit((await db(p)).completions.filter((c) => c.status === 'retry').map((c) => c.parent_note), ['Bir daha dene'], 'tekrar dene ve notu');
    await git(p, 'Review'); await bekle(p); await satir(); await bas(p, 'Onayla', { ms: 1200 }); esit(await say('approved') >= 1, true, 'onay');
  }, { veri: bekleyen });
};
