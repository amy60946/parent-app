// Öteki akışların tetiklemediği işlemler: raporlar, yasal belgeler, destek önerileri (bayrakla), şablonu kaldırma
module.exports = ({ akis, git, bas, bekle, esit, dogru, gorunur, db, dugmeler, metin }) => {
  const adlar = async (p) => (await dugmeler(p)).map((x) => x.ad || x.yazi);
  const varsa = async (p, re) => { if ((await adlar(p)).some((x) => re.test(x))) await bas(p, re); };
  akis('kapsam: uzman raporu Gelişim ekranından açılır', async (p) => {
    await git(p, 'Tabs', { screen: 'Gelişim' }); await bekle(p, 1100); await varsa(p, /^Nazlı$/); await bekle(p, 600); const ad = (await adlar(p)).find((x) => /rapor|trend|dönem|, yeni$/i.test(x) && !/^(Bilgi|Kapat|Önceki|Sonraki)/.test(x)); dogru(ad, `rapor satırı yok: ${(await adlar(p)).slice(-14).join(' · ')}`);
    await bas(p, ad, { ms: 1500 }); await gorunur(p, /Kısaca|Hedef davranış/, 'rapor içeriği'); dogru((await adlar(p)).some((x) => /Yazdır/.test(x)), 'Yazdır düğmesi yok');
  });
  akis('kapsam: yasal belgeler listesi', async (p) => { await git(p, 'LegalDocs'); await bekle(p, 1100); await gorunur(p, /Aydınlatma/, 'liste'); await gorunur(p, /Kullanım Koşulları/, 'liste'); });
  akis('kapsam: destek önerileri kapatılır ve açılır', async (p) => {
    await git(p, 'Tabs', { screen: 'Aile' }); await bekle(p, 900); await bas(p, 'Hesap', { ms: 900 }); await bas(p, /^Destek önerileri/, { ms: 900 });
    const kapali = () => p.evaluate(() => !!localStorage.getItem('demo-support-off:demo-user')); esit(await kapali(), false, 'açık başlar');
    await bas(p, 'Destek önerileri', { ms: 900 }); esit(await kapali(), true, 'kapanmalı'); await bas(p, 'Destek önerileri', { ms: 900 }); esit(await kapali(), false, 'yeniden açılmalı');
  }, { yerel: { 'demo-support': '1' } });
  akis('kapsam: kayıtlı şablon kaldırılır, sonra geri kaydedilir', async (p) => {
    await git(p, 'CreateTask'); await bekle(p, 1200); const say = async () => (await db(p)).saved_templates.filter((x) => x.saved).length; const once = await say(); const dugme = (await adlar(p)).find((x) => /kaydet|kayıtlı|yer imi/i.test(x)); dogru(dugme, `kaydet düğmesi yok: ${(await adlar(p)).slice(0, 14).join(' · ')}`);
    await bas(p, dugme, { sira: 0, ms: 900 }); const sonra = await say(); dogru(sonra !== once, 'kayıt değişmedi'); const ters = (await adlar(p)).find((x) => x !== dugme && /kaydet|kayıtlı|kaldır|yer imi/i.test(x)) || dugme; await bas(p, ters, { sira: 0, ms: 900 }); dogru((await say()) !== sonra, 'geri alınmadı');
  });
};
