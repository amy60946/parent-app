// Uzman raporu ekranda: Mercek'in ürettiği örnek içerik (tests/ornek/mercek-rapor.json) açılır; cümle, sayı ve grafik yazıları,
// sütun boyları ve "Yazdır / PDF" yazdırma çağrısı okunur.
const { git, tarayici, temizHal, ac, cagrilar } = require('./ortak.cjs');
const o = require('../ornek/mercek-rapor.json');
(async () => {
  const b = await tarayici(); const depo = await temizHal(b); let kotu = 0; const de = (ok, ad) => { if (!ok) kotu++; console.log(ok ? '✓' : '✖', ad); };
  for (const [ad, viewport] of [['telefon', { width: 375, height: 812 }], ['iPad', { width: 1180, height: 820 }]]) {
    const p = await ac(b, depo, { viewport });
    await p.evaluate((icerik) => { window.__cevap = { family_report: { id: 'r1', child_id: 'c-nazli', child_name: 'Deniz', title: 'Davranış trendi', clinician_name: 'Elif Örnek', period_start: '2026-09-28', period_end: '2026-12-20', created_at: '2026-12-27T08:00:00Z', seen_at: null, content: icerik } }; }, o.rapor);
    await git(p, 'Report', { id: 'r1', reportId: 'r1' }); await p.waitForTimeout(1500);
    const m = await p.evaluate(() => document.body.innerText.replace(/\s+/g, ' '));
    const svg = await p.evaluate(() => [...document.querySelectorAll('svg text')].filter((e) => e.checkVisibility()).map((e) => e.textContent));
    const eksik = o.rapor.sections.flatMap((s) => (s.type === 'text' ? s.body.split('\n') : s.type === 'list' ? s.items : s.type === 'bars' ? s.rows.flatMap((r) => [r.label, ...r.values]) : s.type === 'dumbbell' ? s.rows.map((r) => r.label) : []))
      .filter((t) => !m.includes(t.replace(/\s+/g, ' ')));
    de(!eksik.length, `${ad}: bütün cümle ve satırlar ekranda ${eksik.slice(0, 3).join(' | ')}`);
    const seri = o.rapor.sections.filter((s) => s.type === 'series' && s.lines[0].kind !== 'rate');
    const sayilar = seri.map((s) => s.lines[0].values.map((v) => String(v).replace('.', ',')));
    de(sayilar.every((v) => svg.includes(v[v.length - 1])), `${ad}: her grafikte son değer yazılı (${svg.length} yazı)`);
    const etiket = await p.evaluate(() => [...document.querySelectorAll('[aria-label]')].filter((e) => e.checkVisibility()).map((e) => e.getAttribute('aria-label')));
    de(o.rapor.sections.filter((s) => s.type === 'series').every((s) => etiket.some((e) => e.includes(s.alt.slice(0, 60)))), `${ad}: grafiklerin ekran okuyucu metni var`);
    const tasan = await p.evaluate(() => [...document.querySelectorAll('svg text')].filter((e) => e.checkVisibility()).filter((e) => { const r = e.getBoundingClientRect(); return r.right > innerWidth || r.left < 0; }).map((e) => e.textContent));
    de(!tasan.length, `${ad}: taşan grafik yazısı yok ${tasan.join(',')}`);
    if (process.env.RESIM) await p.screenshot({ path: `${process.env.RESIM}/rapor-${ad}.png`, fullPage: true });
    await p.getByText('Yazdır / PDF').last().click().catch(() => p.getByLabel(/Yazdır/).last().click()); await p.waitForTimeout(1800);
    de((await cagrilar(p)).some((c) => c.tur === 'yazdir') || p.context().pages().length > 1 || (await p.locator('iframe').count()) > 0, `${ad}: yazdırma açıldı`);
    de(!p.hatalar.length, `${ad}: sayfa hatası yok ${p.hatalar.join(' ')}`);
    await p.context().close();
  }
  await b.close(); process.exit(kotu ? 1 : 0);
})();
