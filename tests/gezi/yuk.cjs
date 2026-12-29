// Yük ve zararlı metin: 8 çocuk, 150 adım, ~15.000 kayıt, 3.000 ileti; uzun adlar ve kod içeren metinler. Bütün ekranlar açılır:
// açılış süresi, sayfa hatası, çalışan kod (olmamalı) ve ekrana sığmayan yazı aranır.
const { git, tarayici, temizHal, ac } = require('./ortak.cjs'); const EKRANLAR = require('./ekranlar.cjs');
const KOD = `<img src=x onerror="window.__kod=1"><script>window.__kod=1</script>`;
const VERI = `
  const iso = (n) => { const x = new Date(); x.setHours(12, 0, 0, 0); x.setDate(x.getDate() - n); return x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + '-' + String(x.getDate()).padStart(2, '0'); };
  const KOD = ${JSON.stringify(KOD)}; const c0 = d.children[0]; const t0 = d.tasks[0]; const a0 = d.task_assignments[0]; const m0 = (d.messages || [])[0];
  d.children[0].name = 'Abdurrahmangazioğlu Muhammed'; d.children[1].name = KOD.slice(0, 40);
  for (let i = 0; i < 6; i++) d.children.push({ ...c0, id: 'yk-c' + i, name: ['Ada', 'İpek Çağla Nur', 'Ş', '👧🏽 Işıl', KOD, 'Çocuk 8'][i], user_id: null });
  for (let i = 0; i < 150; i++) { const id = 'yk-t' + i; d.tasks.push({ ...t0, id, title: i % 10 === 0 ? KOD : i % 7 === 0 ? 'Akşam yemeğinden sonra tabağını mutfağa götürüp makineye yerleştirme ' + i : 'Adım ' + i, start_date: iso(200), end_date: null, recurring: true, repeat_kind: 'daily', repeat_days: [], routine_id: null, routine_title: null });
    for (const c of d.children.slice(0, 1 + (i % 4))) { d.task_assignments.push({ ...a0, task_id: id, child_id: c.id }); for (let n = 0; n < 40; n++) d.completions.push({ id: 'k' + i + c.id + n, family_id: t0.family_id, task_id: id, child_id: c.id, date: iso(n), status: n % 5 ? 'approved' : 'pending', created_at: new Date().toISOString() }); } }
  if (m0) for (let i = 0; i < 3000; i++) d.messages.push({ ...m0, id: 'yk-m' + i, child_id: c0.id, body: i % 50 ? 'İleti ' + i + ' uzunbirsözcükuzunbirsözcükuzunbirsözcükuzunbirsözcük' : KOD, created_at: new Date(Date.now() - i * 6e5).toISOString() });
  for (const r of d.rewards || []) r.title = KOD;`;
(async () => {
  const b = await tarayici(); let kotu = 0; const depo = await temizHal(b, { veri: VERI }).catch((e) => { console.log('depo', e.message.slice(0, 120)); return null; }); if (!depo) process.exit(1);
  console.log('deneme verisi', Math.round(JSON.stringify(depo).length / 1024), 'KB');
  for (const e of EKRANLAR) {
    const p = await ac(b, depo, { viewport: { width: 375, height: 760 } }); const t = Date.now(); await git(p, e.ekran, e.params);
    await p.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)))); const ms = Date.now() - t; await p.waitForTimeout(900);
    const kod = await p.evaluate(() => !!window.__kod);
    const tasan = await p.evaluate(() => { const kaydir = (x) => { for (let q = x.parentElement; q; q = q.parentElement) { const o = getComputedStyle(q).overflowX; if ((o === 'auto' || o === 'scroll') && q.scrollWidth > q.clientWidth + 1) return true; } return false; };
      return [...new Set([...document.querySelectorAll('div,span')].filter((x) => x.childElementCount === 0 && x.innerText?.trim() && x.checkVisibility()).filter((x) => { const r = x.getBoundingClientRect(); return r.width && (r.right > innerWidth + 1 || r.left < -1) && r.left < innerWidth && r.right > 0 && !kaydir(x); }).map((x) => x.innerText.slice(0, 40)))].slice(0, 3); });
    const sorun = kod || p.hatalar.length || ms > 1500 || tasan.length; if (sorun) kotu++;
    console.log(sorun ? '✖' : '✓', (e.ad || e.ekran).padEnd(22), ms + ' ms', kod ? 'KOD ÇALIŞTI' : '', p.hatalar[0] ?? '', tasan.length ? 'taşan: ' + tasan.join(' / ') : '');
    if (process.env.RESIM) await p.screenshot({ path: `${process.env.RESIM}/yuk-${(e.ad || e.ekran).replace(/\W/g, '')}.png` });
    await p.context().close();
  }
  await b.close(); process.exit(kotu ? 1 : 0);
})();
