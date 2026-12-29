// Ödüller, Güneş Taşı, hediye dükkânı, sohbet
module.exports = ({ akis, git, bas, yaz, bekle, esit, dogru, gorunur, db, metin, dugmeler }) => {
  const tas = async (p, cocuk) => (await db(p)).sun_stone_ledger.filter((x) => x.child_id === cocuk).reduce((a, x) => a + x.amount, 0);
  const benim = async (p) => (await db(p)).parent_stone_ledger.reduce((a, x) => a + x.amount, 0);
  const varsa = async (p, ad) => { if ((await dugmeler(p)).some((x) => (ad instanceof RegExp ? ad.test(x.ad) || ad.test(x.yazi) : x.ad === ad || x.yazi === ad))) await bas(p, ad); };
  const ac = async (p) => { await git(p, 'Rewards'); await bekle(p, 900); await varsa(p, 'Atla'); await bekle(p, 300); };

  akis('odul: ödülü çocuğa ver', async (p) => {
    await ac(p); const once = await tas(p, 'c-nazli'); await bas(p, 'Parkta 30 dakika: Nazlı için ver'); await varsa(p, /^Anladım/); await bas(p, 'Ödül ver'); await bekle(p, 700);
    esit(await tas(p, 'c-nazli'), once - 5, 'Nazlı’nın taşı'); dogru((await db(p)).reward_requests.some((r) => r.child_id === 'c-nazli' && /Parkta/.test(r.title || '') && r.status !== 'pending'), 'verilen ödül kaydı');
  });
  akis('odul: isteği onayla', async (p) => {
    const r = (await db(p)).reward_requests.find((x) => x.status === 'pending' && x.child_id === 'c-nazli'); await ac(p); await bas(p, 'Onayla'); await varsa(p, /^Anladım/); await varsa(p, /^(Ver|Onayla)$/); await bekle(p, 700);
    const s = (await db(p)).reward_requests.find((x) => x.id === r.id); dogru(s.status !== 'pending' && s.status !== 'declined', `istek durumu ${s.status}`);
  });
  akis('odul: isteği nazikçe reddet', async (p) => {
    const r = (await db(p)).reward_requests.find((x) => x.status === 'pending' && x.child_id === 'c-nazli'); const once = await tas(p, 'c-nazli'); await ac(p); await bas(p, 'Şimdi olmaz'); await varsa(p, /^Anladım/); await bekle(p);
    const l = (await dugmeler(p)).map((x) => x.ad || x.yazi); const g = l.find((x) => /^(Gönder|Şimdi olmaz)/.test(x)); if (g) await bas(p, g, { ms: 800 });
    const s = (await db(p)).reward_requests.find((x) => x.id === r.id); dogru(/declin|reject/.test(s.status), `istek durumu ${s.status}; ekranda ${l.slice(0, 14).join(' · ')}`); dogru(await tas(p, 'c-nazli') >= once, 'taş azalmamalı');
  });
  akis('odul: yeni ödül, düzenle, sil', async (p) => {
    await ac(p); await bas(p, 'Yeni ödül'); await varsa(p, /^Anladım/); await yaz(p, 'Ödülün adı: dondurma, park…', 'Deneme gezisi'); await bas(p, '5 Güneş Taşı', { sira: 0 });
    await bas(p, 'Kaydet', { ms: 900 }); let r = (await db(p)).rewards.find((x) => x.title === 'Deneme gezisi'); dogru(r, 'ödül kaydı yok');
    await bas(p, /^Deneme gezisi, /); await yaz(p, 'Ödülün adı: dondurma, park…', 'Deneme gezisi 2'); await bas(p, 'Kaydet', { ms: 900 }); r = (await db(p)).rewards.find((x) => x.id === r.id); esit(r.title, 'Deneme gezisi 2', 'yeni ad');
    await bas(p, /^Deneme gezisi 2, /); await bas(p, /[Ss]il$/); await bas(p, 'Sil', { ms: 900 }); r = (await db(p)).rewards.find((x) => x.id === r.id); dogru(!r || r.active === false || r.archived_at || r.deleted_at, `ödül duruyor ${JSON.stringify(r)}`);
  });
  akis('odul: Güneş Taşı düşür', async (p) => {
    await ac(p); const once = await tas(p, 'c-nazli'); await bas(p, /^Nazlı: \d+ Güneş Taşı/, { sira: 0, ms: 900 }); await bas(p, 'Güneş Taşı düşür'); await varsa(p, /^Anladım/); await yaz(p, 'Ya da kendi cümlen', 'Deneme nedeni').catch(() => {});
    await bas(p, '3 Güneş Taşı', { sira: 0 }); await bas(p, '3 Güneş Taşı düşür', { ms: 900 }); esit(await tas(p, 'c-nazli'), once - 3, 'Nazlı’nın taşı');
    dogru(/Deneme nedeni/.test(JSON.stringify((await db(p)).sun_stone_ledger.at(-1))), 'neden kaydı');
  });
  akis('odul: çocuğa oyunda hediye', async (p) => {
    const once = await benim(p), n = (await db(p)).child_gifts.length; await git(p, 'GiftShop'); await bekle(p, 900); await bas(p, /^Şapka \(kasket\)/); await yaz(p, /kısa bir not/, 'Aferin sana'); await bas(p, /^Hediye gönder/, { ms: 900 });
    const d = await db(p); esit(d.child_gifts.length, n + 1, 'hediye sayısı'); esit(d.child_gifts.at(-1).note, 'Aferin sana', 'not'); esit(await benim(p), once - 2, 'benim taşım');
  });
  akis('odul: taş yetmeyince hediye gitmez', async (p) => {
    const n = (await db(p)).child_gifts.length; await git(p, 'GiftShop'); await bekle(p, 900); const l = await dugmeler(p); const x = l.find((y) => /^Akvaryum/.test(y.ad)); if (!x.kapali) await bas(p, /^Akvaryum/);
    const g = (await dugmeler(p)).find((y) => /^Hediye gönder/.test(y.ad || y.yazi)); if (g && !g.kapali) await bas(p, /^Hediye gönder/, { ms: 800 }); esit((await db(p)).child_gifts.length, n, 'hediye sayısı'); await gorunur(p, /yetmiyor|yetersiz|eksik|yeterli/i, 'neden gitmediği');
  });
  akis('odul: sohbette yazı ve çıkartma', async (p) => {
    const n = (await db(p)).messages.length; await git(p, 'Chat', { childId: 'c-nazli' }); await bekle(p, 900); await yaz(p, 'Mesaj yaz', 'Deneme mesajı 👋'); await bas(p, /^Gönder/, { ms: 700 });
    let d = await db(p); esit(d.messages.length, n + 1, 'mesaj sayısı'); esit(d.messages.at(-1).body ?? d.messages.at(-1).text, 'Deneme mesajı 👋', 'mesaj'); await gorunur(p, /Deneme mesajı/);
    await bas(p, 'Çıkartma'); const c = (await dugmeler(p)).map((x) => x.ad || x.yazi); const i = c.indexOf('Çıkartma'); await bas(p, c[i + 1] && !/Sesli|Mesaj/.test(c[i + 1]) ? c[i + 1] : c.find((x) => /çıkartma/i.test(x) && x !== 'Çıkartma') || 'Harikasın', { ms: 700, sira: 0 }); d = await db(p); esit(d.messages.length, n + 2, `çıkartma (${c.slice(0, 14).join(' · ')})`);
  });
  // Açılamayan ses kaydı (bağlantı yok, dosya silinmiş): düğme sessiz kalmaz, yeniden denenir. Çalan kısım yalnız tarayıcıda (telefon veri adresi çalmaz)
  const YOK = 'http://127.0.0.1:9/yok.m4a', WAV = (() => { const n = 8000, b = Buffer.alloc(44 + n, 128); b.write('RIFF', 0); b.writeUInt32LE(36 + n, 4); b.write('WAVEfmt ', 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22); b.writeUInt32LE(8000, 24); b.writeUInt32LE(8000, 28); b.writeUInt16LE(1, 32); b.writeUInt16LE(8, 34); b.write('data', 36); b.writeUInt32LE(n, 40); return `data:audio/wav;base64,${b.toString('base64')}`; })();
  const sesDene = async (p) => {
    const varMi = async (ad) => (await dugmeler(p)).some((x) => x.ad === ad); const dosya = (p, u) => p.evaluate(([k, u]) => { const d = JSON.parse(localStorage.getItem(k)); d.blobs['deneme/ses.m4a'] = u; localStorage.setItem(k, JSON.stringify(d)); }, [require('../ortak.cjs').DEPO, u]);
    await bekle(p, 2500); await gorunur(p, /Ses açılamadı/, 'açılamadı bilgisi'); dogru(!(await varMi('Oynat')), 'çalınamayan kayıtta oynat düğmesi olmamalı');
    await bas(p, 'Sesi yeniden dene', { ms: 2500 }); await gorunur(p, /Ses açılamadı/, 'yine açılamadı');
    if (process.env.CIHAZ) return;
    await dosya(p, WAV); await bas(p, 'Sesi yeniden dene', { ms: 1500 }); dogru(await varMi('Oynat'), 'oynat düğmesi gelmeli'); dogru(!/Ses açılamadı/.test(await metin(p)), 'uyarı kalkmalı');
  };
  const MESAJ = `d.messages.push({ id: 'ses-1', family_id: 'demo-family', child_id: 'c-nazli', sender: 'child', sender_id: 'demo-child', kind: 'audio', body: null, media_path: 'deneme/ses.m4a', duration_ms: 1000, created_at: new Date().toISOString() });`;
  akis('odul: sohbette açılamayan ses kaydı', async (p) => { await git(p, 'Chat', { childId: 'c-nazli' }); await sesDene(p); }, { veri: `d.blobs = { ...(d.blobs || {}), 'deneme/ses.m4a': '${YOK}' }; ${MESAJ}` });
  akis('odul: sohbette adresi alınamayan ses kaydı', async (p) => { await git(p, 'Chat', { childId: 'c-nazli' }); await sesDene(p); }, { veri: MESAJ });
  akis('odul: davranış kaydında açılamayan ses', async (p) => { await git(p, 'Abc', { childId: 'c-nazli' }); await sesDene(p); },
    { veri: `d.blobs = { ...(d.blobs || {}), 'deneme/ses.m4a': '${YOK}' }; const x = d.abc_events.filter((e) => e.child_id === 'c-nazli').sort((m, n) => n.occurred_at.localeCompare(m.occurred_at))[0]; x.audio_path = 'deneme/ses.m4a'; x.duration_ms = 1000;` });
  akis('odul: Güneş Taşım, yaptığım adım', async (p) => {
    const once = await benim(p); await git(p, 'CreateTask'); await bekle(p); await bas(p, /Yeni bir adım oluştur/, { ms: 700 }); await p.locator('input,textarea').locator('visible=true').first().fill('Benim deneme adımım'); await bas(p, 'Bana da ekle'); await bas(p, 'Adımı ekle', { ms: 1200 });
    dogru((await db(p)).parent_assignments.length > 0, 'bana atanan adım yok'); await bas(p, 'Ben'); await bekle(p, 700); await bas(p, /Yaptım/, { ms: 900 }); dogru(await benim(p) > once, 'taş artmadı');
  });
};
