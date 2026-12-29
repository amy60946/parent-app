// Gelişim ekranı: uydurma kayıtlardan bağımsız sayılan değerler ↔ ekrandaki cümle, gün sayıları ve adım satırları (gidilebilen bütün haftalar, bütün çocuklar)
const { git, db, tarayici, temizHal, ac } = require('./ortak.cjs');
const VERI = `
  let s = 7; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const iso = (n) => { const x = new Date(); x.setHours(12, 0, 0, 0); x.setDate(x.getDate() - n); return x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + '-' + String(x.getDate()).padStart(2, '0'); };
  const kinds = [['daily', []], ['weekly', [1, 2, 3, 4, 5]], ['weekly', [6]], ['none', []], ['weekly', [1, 3]]];
  const kids = d.children.map((c) => c.id); const t0 = d.tasks[0];
  d.tasks = []; d.task_assignments = []; d.completions = [];
  for (let i = 0; i < 10; i++) {
    const [k, days] = kinds[i % 5]; const start = iso(20 + i * 9); const id = 'gz-' + i;
    d.tasks.push({ ...t0, id, title: 'Adım ' + (i + 1), start_date: k === 'none' ? iso(i) : start, end_date: i === 5 ? iso(10) : null, recurring: k !== 'none', repeat_kind: k, repeat_days: days, routine_id: null, routine_title: null });
    for (const c of kids) if (i % 3 || c === kids[0]) {
      d.task_assignments.push({ ...(d.task_assignments[0] || {}), task_id: id, child_id: c });
      for (let n = 0; n < 100; n++) if (r() < 0.62) d.completions.push({ id: 'gc-' + i + c + n, family_id: t0.family_id, task_id: id, child_id: c, date: iso(n), status: ['approved', 'approved', 'approved', 'pending', 'declined', 'rejected'][Math.floor(r() * 6)], created_at: new Date().toISOString() });
    }
  }`;
const GERI = Number(require('fs').readFileSync(require('path').resolve(__dirname, '../../src/screens/ProgressScreen.tsx'), 'utf8').match(/WEEKS_BACK = (\d+)/)[1]);
const p2 = (n) => String(n).padStart(2, '0'); const isoOf = (x) => `${x.getFullYear()}-${p2(x.getMonth() + 1)}-${p2(x.getDate())}`;
const occurs = (t, d) => {
  if (d < t.start_date || (t.end_date && d > t.end_date)) return false;
  if (!t.recurring || t.repeat_kind === 'none') return d === t.start_date;
  if (t.repeat_kind === 'daily') return true;
  return t.repeat_days.includes(((new Date(d + 'T12:00:00').getDay() + 6) % 7) + 1);
};
(async () => {
  const b = await tarayici(); const depo = await temizHal(b, { veri: VERI }); const p = await ac(b, depo);
  const d = await db(p); const bugun = isoOf(new Date()); let fark = 0, bakilan = 0;
  await git(p, 'Tabs', { screen: 'Gelişim' }); await p.waitForTimeout(1200);
  for (const c of d.children) {
    await p.getByLabel(`${c.name} gelişimi`).last().click(); await p.waitForTimeout(400);
    for (let w = 0; w <= GERI; w++) {
      const ts = d.tasks.filter((t) => d.task_assignments.some((a) => a.task_id === t.id && a.child_id === c.id));
      const pzt = new Date(); pzt.setHours(12, 0, 0, 0); pzt.setDate(pzt.getDate() - ((pzt.getDay() + 6) % 7) - 7 * w);
      const gun = Array.from({ length: 7 }, (_, k) => { const x = new Date(pzt); x.setDate(x.getDate() + k); return isoOf(x); }).filter((x) => x <= bugun);
      const st = (t, x) => d.completions.find((y) => y.task_id === t.id && y.child_id === c.id && y.date === x)?.status;
      const say = gun.map((x) => { const pl = ts.filter((t) => occurs(t, x)); return [pl.filter((t) => st(t, x) === 'approved').length, pl.length]; });
      const top = say.reduce((a, x) => [a[0] + x[0], a[1] + x[1]], [0, 0]);
      const adim = ts.map((t) => { const g = gun.filter((x) => occurs(t, x) && (x < bugun || ['approved', 'declined'].includes(st(t, x)))); return [t.title, g.filter((x) => st(t, x) === 'approved').length, g.length]; });
      const m = (await p.locator('body').innerText()).slice(-6000);
      const bas = m.match(new RegExp(`${c.name} [^\\n]*(?:adım|yok)[^\\n]*\\.`))?.[0] ?? '';
      const sayi = (bas.match(/planlanan (\d+) adım/) ?? [])[1]; const yap = /hepsini/.test(bas) ? sayi : /henüz|olmadı/.test(bas) ? '0' : (bas.match(/ (\d+)'/) ?? [])[1];
      const gunler = await p.evaluate(() => [...document.querySelectorAll('[aria-label]')].filter((e) => e.checkVisibility() && /^Pzt /.test(e.getAttribute('aria-label'))).map((e) => e.getAttribute('aria-label')).pop());
      const kontrol = [[top[1] ? [sayi, yap].join() : 'yok', top[1] ? [top[1], top[0]].join() : (/planlı adım yok/.test(bas) ? 'yok' : bas)]];
      const okunan = [...m.matchAll(/(Adım \d+)\n(?:\d+ kez "Yapamam" dedi\n)?(\d+) \/ (\d+) gün/g)].map((x) => [x[1], +x[2], +x[3]]);
      for (const [ad, y, pl] of okunan) kontrol.push([[ad, y, pl].join(), adim.find((a) => a[0] === ad)?.join()]);
      const ekranda = [...m.matchAll(/\n(\d+)\/(\d+)(?=\n)/g)].map((x) => `${x[1]}/${x[2]}`).join(' ');
      kontrol.push([ekranda, say.filter((x) => x[1]).map((x) => x.join('/')).join(' ')]);
      for (const [a, e] of kontrol) { bakilan++; if (a !== e) { fark++; console.log(`FARK ${c.name} hafta -${w}: ekranda "${a}", kayıtta "${e}" · ${bas} · ${gunler}`); } }
      if (w < GERI) { await p.getByLabel('Önceki hafta').last().click(); await p.waitForTimeout(120); }
    }
    for (let w = 0; w < GERI; w++) { await p.getByLabel('Sonraki hafta').last().click(); await p.waitForTimeout(60); }
  }
  console.log(`Gelişim: ${bakilan} karşılaştırma, fark ${fark}, sayfa hatası ${p.hatalar.length}`);
  await b.close(); process.exit(fark || p.hatalar.length || bakilan < 20 ? 1 : 0);
})();
