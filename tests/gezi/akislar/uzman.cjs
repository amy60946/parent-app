// Uzman tarafı: davet ve izin, randevu, davranış olayı, davranış kaydı, rapor, paylaşımı durdurma
module.exports = ({ akis, git, bas, yaz, bekle, esit, dogru, gorunur, db, yerel, dugmeler, metin }) => {
  const davet = `d.clinic_invites.push({ code: 'UZM4N8', token: 'abcd'.repeat(8), kind: 'family', clinic_id: d.clinics.at(-2).id, clinician_id: d.clinicians.at(-1).id, label: '', child_name: 'Arven', child_age_group: 'K', created_at: new Date().toISOString(), expires_at: new Date(Date.now() + 48 * 3600e3).toISOString(), used_at: null, used_by: null, claimed_at: null, claimed_family: null, revoked_at: null });`;
  const uzmanim = async (p) => { await git(p, 'Tabs', { screen: 'Uzmanım' }); await bekle(p, 1500); };
  const etkin = async (p) => (await db(p)).clinic_links.filter((l) => l.status === 'active').length;
  const kod = async (p, k) => { await uzmanim(p); await bas(p, 'Yeni uzman bağla', { ms: 900 }); await yaz(p, 'Uzman kodu', k); if ((await dugmeler(p)).some((x) => (x.ad || x.yazi) === 'Devam')) await bas(p, 'Devam'); await bekle(p, 1600); };

  akis('uzman: davet kodu, izin kutusu, paylaşım', async (p) => {
    const once = await etkin(p); await kod(p, 'UZM4N8'); await gorunur(p, /açık rıza/i, 'izin cümlesi');
    const onay = (await dugmeler(p)).find((x) => /^Onayla ve paylaş/.test(x.ad || x.yazi)); dogru(onay, 'Onayla ve paylaş yok'); if (!onay.kapali) await bas(p, /^Onayla ve paylaş/); esit(await etkin(p), once, 'kutu işaretsizken paylaşım başlamamalı');
    if ((await dugmeler(p)).some((x) => x.ad === 'Tamam')) await bas(p, 'Tamam');
    await p.getByRole('checkbox').locator('visible=true').last().click({ position: { x: 12, y: 11 }, force: true }); await bekle(p); await bas(p, /^Onayla ve paylaş/, { ms: 1500 }); const d = await db(p); const l = d.clinic_links.at(-1);
    esit(await etkin(p), once + 1, 'etkin paylaşım'); esit(l.child_id, 'c-arven', 'adı eşleşen çocuk seçili gelmeli'); dogru(l.consent_at && l.consent_by, 'izin kaydı');
  }, { veri: davet });
  akis('uzman: davet reddi', async (p) => {
    const once = await etkin(p); await kod(p, 'UZM4N8'); await bas(p, 'Bu davet bana ait değil', { ms: 900 }); const l = (await dugmeler(p)).map((x) => x.ad || x.yazi); const g = l.find((x) => /^(Reddet|Evet|Daveti)/.test(x)); if (g) await bas(p, g, { ms: 900 });
    esit(await etkin(p), once, 'paylaşım'); dogru((await db(p)).clinic_invites.at(-1).revoked_at || (await db(p)).clinic_invites.at(-1).declined_at, `davet kapanmadı ${JSON.stringify((await db(p)).clinic_invites.at(-1))}`);
  }, { veri: davet });
  akis('uzman: yanlış kod açıklar', async (p) => { await kod(p, 'YANL1S'); await gorunur(p, /bulunamadı|Kodu kontrol et/, 'hata cümlesi'); });
  akis('uzman: randevu yanıtı', async (p) => {
    const say = async () => (await db(p)).clinic_sessions.filter((s) => s.family_response === 'ok').length; const once = await say(); await uzmanim(p); await bas(p, 'Geleceğiz', { ms: 900 }); esit(await say(), once + 1, 'gelecek denen randevu');
  });
  akis('uzman: randevu saat önerisini kabul', async (p) => {
    const say = async () => (await db(p)).clinic_sessions.filter((s) => s.status === 'planned' || s.status === 'scheduled').length; const once = JSON.stringify((await db(p)).clinic_sessions); await uzmanim(p); await bas(p, 'Kabul et', { ms: 1000 }); const l = (await dugmeler(p)).map((x) => x.ad || x.yazi); const g = l.find((x) => /^(Kabul et|Onayla|Evet)$/.test(x)); if (g) await bas(p, g, { ms: 900 });
    dogru(JSON.stringify((await db(p)).clinic_sessions) !== once, `randevu değişmedi (${await say()})`);
  });
  akis('uzman: randevu değiştirme isteği', async (p) => {
    const once = JSON.stringify((await db(p)).clinic_sessions); await uzmanim(p); await bas(p, 'İptal / değiştir', { sira: 0, ms: 900 }); const g = p.getByLabel('Gün seç').locator('visible=true').last(), s = p.getByLabel('Saat').locator('visible=true').last();
    await g.fill(yerel(5)).catch(() => {}); await s.fill('16:00').catch(() => {}); await yaz(p, /Kısa not/, 'O gün gezi var'); await bas(p, /^Öneriyi uzmanıma gönder/, { ms: 1100 });
    const d = await db(p); const x = d.session_requests.at(-1); dogru(/gezi var/.test(x.note), 'istek kaydedilmedi'); esit([x.status, x.options[0]?.date], ['pending', yerel(5)], 'istek'); esit(JSON.stringify(d.clinic_sessions), once, 'uzman yanıtlamadan randevu değişmemeli');
  });
  akis('uzman: randevu iptali', async (p) => {
    const say = async () => (await db(p)).clinic_sessions.filter((s) => /cancel/.test(s.status)).length; const once = await say(); await uzmanim(p); await bas(p, 'İptal / değiştir', { sira: 0, ms: 900 }); await bas(p, /^Randevuyu iptal et/, { ms: 700 }); // seçim
    await bas(p, /^Randevuyu iptal et$/, { ms: 900 }); esit(await say(), once, 'onaylanmadan iptal olmamalı'); // ana düğme -> onay penceresi
    await bas(p, /^(Randevuyu iptal et|İptal et)$/, { ms: 1200 }); esit(await say(), once + 1, 'iptal edilen'); esit((await db(p)).clinic_sessions.find((s) => /cancel/.test(s.status) && s.cancelled_by === 'family')?.cancelled_by, 'family', 'kim iptal etti');
  });
  // Bir davranışa iki kayıt türü (28 Aralık 2026): b-iki sayı + süre, b-uc sayı + önce/sonra + süre
  const IKI = `const b = d.clinic_target_behaviors.find((x) => x.log_type === 'frequency' && x.link_id === 'demo-link'); d.clinic_target_behaviors.push({ ...b, id: 'b-iki', title: 'Kapı çarpma', log_type: 'frequency', log_types: ['frequency', 'duration'], strategies: ['Mola ver'] }, { ...b, id: 'b-uc', title: 'Eşya fırlatma', log_type: 'frequency', log_types: ['frequency', 'abc', 'duration'], strategies: ['Mola ver'] });`;
  const kes = (p, v) => p.evaluate((x) => { window.__kes = x; }, v);
  const degis = (p, src) => p.evaluate(([k, s]) => { const d = JSON.parse(localStorage.getItem(k)); new Function('d', s)(d); localStorage.setItem(k, JSON.stringify(d)); }, [require('../ortak.cjs').DEPO, src]);
  const olay = async (p, ad) => { await git(p, 'Incident'); await bekle(p, 1200); await bas(p, new RegExp(`^${ad}`), { ms: 600 }); await bas(p, 'İleri', { ms: 700 }); };
  const bitir = async (p) => { await bas(p, 'İleri', { ms: 700 }); await bas(p, 'Hiçbiri'); await bas(p, /^4: İyi/); await bas(p, 'Gönder', { ms: 1500 }); };
  akis('olay: iki kayıt türü sorulur, kaydedilir, geçmişte görünür', async (p) => {
    await olay(p, 'Kapı çarpma'); await yaz(p, /Kaç kez oldu/, '3'); await gorunur(p, /Her biri yaklaşık kaç dakika sürdü/, 'süre sorusu tek olay için');
    await yaz(p, /Her biri/, '15'); await bitir(p); await gorunur(p, /teşekkürler/, 'teşekkür');
    const x = (await db(p)).behavior_incidents.at(-1); esit([x.behavior_id, x.count, x.duration_min], ['b-iki', 3, 15], 'sayı ve süre birlikte');
    await bas(p, 'Başka bir olay bildir', { ms: 900 }); await bas(p, 'Bildirilen olaylar', { ms: 1200 }); await gorunur(p, /3 kez, 15 dakika/, 'geçmiş satırı');
    dogru(/Kapı çarpma/.test(await metin(p)), 'geçmişte davranışın adı');
  }, { veri: IKI });
  akis('olay: üç kayıt türü ve sınır dışı sayılar', async (p) => {
    await olay(p, 'Eşya fırlatma'); await yaz(p, /Kaç kez oldu/, '1001'); await gorunur(p, /1 ile 1000 arasında/, 'sayı uyarısı'); await yaz(p, /Kaç kez oldu/, '1');
    await yaz(p, /Ne kadar sürdü/, '1500'); await gorunur(p, /En çok 1440 dakika/, 'süre uyarısı'); await yaz(p, /Ne kadar sürdü/, '20');
    await yaz(p, /Bu olaydan önce/, 'Oyun bitti'); await yaz(p, /Bu olaydan sonra/, 'Sakinleşti'); await bitir(p); await gorunur(p, /teşekkürler/, 'teşekkür');
    const x = (await db(p)).behavior_incidents.at(-1); esit([x.count, x.duration_min, x.antecedent, x.consequence], [1, 20, 'Oyun bitti', 'Sakinleşti'], 'üç türün alanları');
  }, { veri: IKI });
  akis('olay: uzman form açıkken türü değiştirince form takılmaz', async (p) => {
    await olay(p, 'Kapı çarpma'); await yaz(p, /Kaç kez oldu/, '2'); await yaz(p, /Her biri/, '5');
    await degis(p, `d.clinic_target_behaviors.find((x) => x.id === 'b-iki').log_types = ['frequency', 'abc', 'duration'];`);
    await bitir(p); await gorunur(p, /istediği bilgileri değiştirmiş/, 'açıklama'); await bekle(p, 600);
    await yaz(p, /Bu olaydan önce/, 'Kardeşi geldi'); await yaz(p, /Bu olaydan sonra/, 'Konuştuk'); await bas(p, 'İleri', { ms: 700 }); await bas(p, 'Gönder', { ms: 1500 }); await gorunur(p, /teşekkürler/, 'teşekkür');
    const x = (await db(p)).behavior_incidents.at(-1); esit([x.count, x.duration_min, x.antecedent], [2, 5, 'Kardeşi geldi'], 'yazılanlar korunur, yeni alan eklenir');
  }, { veri: IKI });
  akis('olay: uzman form açıkken davranışı kaldırınca listeye dönülür', async (p) => {
    const once = (await db(p)).behavior_incidents.length; await olay(p, 'Kapı çarpma'); await yaz(p, /Kaç kez oldu/, '2'); await yaz(p, /Her biri/, '5');
    await degis(p, `d.clinic_target_behaviors.find((x) => x.id === 'b-iki').archived = true;`);
    await bitir(p); await gorunur(p, /listeden kaldırmış/, 'açıklama'); await gorunur(p, /Hangi davranış oldu/, 'liste'); esit((await db(p)).behavior_incidents.length, once, 'kayıt oluşmaz');
  }, { veri: IKI });
  akis('olay: yanıtı kaybolan gönderim ikinci kez kaydedilmez', async (p) => {
    const once = (await db(p)).behavior_incidents.length; await olay(p, 'Kapı çarpma'); await yaz(p, /Kaç kez oldu/, '2'); await yaz(p, /Her biri/, '5');
    await kes(p, ['~family_incident_report']); await bitir(p); await bas(p, /^Tamam$/); esit((await db(p)).behavior_incidents.length, once + 1, 'sunucu yazdı');
    await kes(p, null); await bas(p, 'Gönder', { ms: 1500 }); await gorunur(p, /teşekkürler/, 'teşekkür'); esit((await db(p)).behavior_incidents.length, once + 1, 'ikinci kayıt yok');
  }, { veri: IKI });
  akis('olay: Bugün kartında noktaya dokununca ne bildirildiği görünür', async (p) => {
    await git(p, 'Tabs', { screen: 'Ben' }); await bekle(p, 1500); await bas(p, /^Bugün: olay bildirildi/, { ms: 1500 }); await gorunur(p, /Son 7 günde bildirilen olaylar/, 'başlık'); await gorunur(p, /4 kez, 10 dakika/, 'satır');
  }, { veri: `${IKI} const o = d.behavior_incidents[0]; const s = new Date(); s.setMinutes(s.getMinutes() - 1); d.behavior_incidents.push({ ...o, id: 'o-iki', link_id: 'demo-link', behavior_id: 'b-iki', behavior_title: 'Kapı çarpma', occurred_at: s.toISOString(), count: 4, duration_min: 10, antecedent: '', consequence: '', antecedent_choice: null, consequence_choice: null });` });
  akis('uzman: davranış olayı bildir', async (p) => {
    const once = (await db(p)).behavior_incidents.length; await git(p, 'Incident'); await bekle(p, 1200); await bas(p, /^Kardeşine vurma/, { ms: 700 }); await bas(p, 'İleri', { ms: 700 });
    const alan = async (ad, v) => { const k = p.getByLabel(ad).or(p.getByPlaceholder(ad)).locator('visible=true').last(); await k.fill(v); await bekle(p, 300); };
    await alan('Gün seç', yerel(-1)); await alan('Saat', '18:30'); await alan(/Kaç kez oldu/, '2'); await bas(p, 'İleri', { ms: 700 });
    await bas(p, 'Hiçbiri'); await bas(p, /^4: İyi/); await bas(p, 'Gönder', { ms: 1300 });
    const d = await db(p); esit(d.behavior_incidents.length, once + 1, 'olay sayısı'); const x = d.behavior_incidents.at(-1);
    esit(d.clinic_target_behaviors.find((y) => y.id === x.behavior_id)?.title, 'Kardeşine vurma', 'seçilen davranış');
    esit([new Date(x.occurred_at).toLocaleString('sv-SE', { timeZone: 'Europe/Istanbul' }).slice(0, 16), x.count, x.response], [`${yerel(-1)} 18:30`, 2, 4], 'gün, saat, sayı, tepki');
  });
  akis('uzman: bugün olmadı işareti', async (p) => {
    const once = (await db(p)).behavior_none_days.length; await git(p, 'Tabs', { screen: 'Bugün' }); await bekle(p, 1000); await bas(p, /^Bugün: kayıt yok/, { sira: 0, ms: 900 }); esit((await db(p)).behavior_none_days.length, once + 1, 'işaret'); const y = (await db(p)).behavior_none_days.at(-1); esit(y.day, yerel(), 'gün');
    await bas(p, /^Bugün: olmadı/, { sira: 0, ms: 900 }); esit((await db(p)).behavior_none_days.length, once, 'işaret geri alınmalı');
  });
  akis('uzman: davranış kaydı ekle', async (p) => {
    const once = (await db(p)).abc_events.length; await git(p, 'Abc', { childId: 'c-nazli' }); await bekle(p, 900); if ((await dugmeler(p)).some((x) => (x.ad || x.yazi) === 'Davranış kaydı ekle')) await bas(p, 'Davranış kaydı ekle', { ms: 900 });
    const alan = p.locator('textarea').locator('visible=true'); for (let k = 0; k < await alan.count(); k++) await alan.nth(k).fill(`Deneme ${k + 1}`); await bas(p, 'Dün').catch(() => {}); await bas(p, 'Şiddet 4'); await bas(p, /^Kaydet/, { ms: 1200 });
    const d = await db(p); dogru(d.abc_events.length > once, 'kayıt yok'); const x = d.abc_events.at(-1); esit([x.intensity, new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Istanbul' }).format(new Date(x.occurred_at))], [4, yerel(-1)], 'şiddet ve gün');
  });
  akis('uzman: başka çocuğu da paylaş', async (p) => {
    const once = await etkin(p); await uzmanim(p); await bas(p, 'Arven çocuğunu da paylaş', { ms: 1500 }); await p.getByRole('checkbox').locator('visible=true').last().click({ position: { x: 12, y: 11 }, force: true }); await bekle(p); await bas(p, /^Onayla ve paylaş/, { ms: 1500 }); esit(await etkin(p), once + 1, 'etkin paylaşım');
  });
  akis('uzman: paylaşımı durdur', async (p) => {
    const once = await etkin(p); await uzmanim(p); await bas(p, 'Uzmanı yönet', { ms: 900 }); await bas(p, 'Nazlı çocuğunu uzmandan ayır', { ms: 900 }); const g = (await dugmeler(p)).map((x) => x.ad || x.yazi).filter((x) => /^(Ayır|Paylaşımı durdur|Durdur|Evet)/.test(x)).at(-1); dogru(g, 'onay penceresi'); await bas(p, g, { ms: 1200 });
    esit(await etkin(p), once - 1, 'etkin paylaşım'); dogru((await db(p)).clinic_links.some((l) => l.child_id === 'c-nazli' && l.status === 'revoked' && l.revoked_at), 'durdurma kaydı');
  });
  // Uzmanı kaldırma: iki çocuğun paylaşımı birlikte biter; eski sunucuda tek tek
  const kaldir = async (p) => {
    await uzmanim(p); await bas(p, 'Arven çocuğunu da paylaş', { ms: 1500 }); await p.getByRole('checkbox').locator('visible=true').last().click({ position: { x: 12, y: 11 }, force: true }); await bekle(p); await bas(p, /^Onayla ve paylaş/, { ms: 1500 });
    const varMi = async (re) => (await dugmeler(p)).some((x) => re.test(x.ad || x.yazi)); if (await varMi(/^Tamam$/)) await bas(p, 'Tamam', { ms: 700 });
    await uzmanim(p); const n = (await db(p)).clinic_links.filter((l) => l.status === 'active').length; dogru(n >= 2, `en az iki paylaşım gerekli, ${n}`);
    await bas(p, 'Uzmanı yönet', { ms: 900 }); await bas(p, /uzmanını kaldır$/, { ms: 900 }); await bas(p, 'Uzmanı kaldır', { ms: 1600 });
    const d = await db(p); esit(d.clinic_links.filter((l) => l.status === 'active' && l.family_id === d.clinic_links[0].family_id).length, 0, 'etkin paylaşım kalmamalı');
  };
  akis('uzman: uzmanı kaldırınca bütün çocukların paylaşımı biter', kaldir);
  akis('uzman: uzmanı kaldırma eski sunucuda da biter', kaldir, { yerel: { 'demo-eski-sunucu': '1' } });
};
