// Bütün ekranlarda erişilebilirlik (axe-core): adı olmayan düğme / kutu, karşıtlık, yanlış rol. Simge yazı tipindeki (özel alan) karakter ad sayılmaz.
const fs = require('fs'); const { git, tarayici, temizHal, ac } = require('./ortak.cjs'); const EKRANLAR = require('./ekranlar.cjs');
const axe = fs.readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');
(async () => {
  const b = await tarayici(); const depo = await temizHal(b); const say = {}; const dok = [];
  for (const e of EKRANLAR) {
    const ad = e.ad || e.ekran; const p = await ac(b, depo); await git(p, e.ekran, e.params); await p.waitForTimeout(e.bekle || 800);
    if (e.kapat) { await p.getByText(e.kapat, { exact: true }).last().click({ timeout: 1500 }).catch(() => {}); await p.waitForTimeout(500); }
    await p.evaluate(axe + ';0');
    const r = await p.evaluate(async () => {
      const a = await axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21aa'], rules: { 'nested-interactive': { enabled: false }, 'scrollable-region-focusable': { enabled: false } } });
      const o = a.violations.flatMap((v) => v.nodes.map((n) => [v.id, n.html.slice(0, 160), n.any[0]?.message?.match(/contrast of ([\d.]+) \(foreground color: (#\w+), background color: (#\w+)/)?.slice(1).join(' ') ?? '', document.querySelector(n.target[0])?.innerText?.slice(0, 40) ?? '']));
      // Yalnız simgeden oluşan, adı olmayan düğmeler (simge karakteri axe'a ad gibi görünür)
      for (const x of document.querySelectorAll('button,[role=button],[role=switch],[role=checkbox],[role=radio],[tabindex="0"]')) if (x.checkVisibility() && !x.closest('[aria-hidden=true]') && !x.getAttribute('aria-label') && !(x.innerText || '').replace(/[\uE000-\uF8FF\u{F0000}-\u{FFFFD}\s]/gu, '') && !['INPUT', 'TEXTAREA'].includes(x.tagName)) { const q = x.getBoundingClientRect(); if (q.width) o.push(['adsiz-dugme', x.outerHTML.slice(0, 120), `${Math.round(q.x)},${Math.round(q.y)} ${Math.round(q.width)}x${Math.round(q.height)}`, x.parentElement.innerText.replace(/\s+/g, ' ').slice(0, 50)]); }
      return o;
    });
    for (const [id, html, k, t] of r) { (say[id] ||= new Set()).add(ad); dok.push([ad, id, k, t.replace(/\n/g, ' '), html]); }
    await p.context().close();
  }
  await b.close(); for (const [k, s] of Object.entries(say)) console.log(k, dok.filter((d) => d[1] === k).length, 'yer:', [...s].join(', '));
  if (process.env.GEZI_CIKTI) fs.writeFileSync(process.env.GEZI_CIKTI, JSON.stringify(dok, null, 0)); process.exit(dok.length ? 1 : 0);
})();
