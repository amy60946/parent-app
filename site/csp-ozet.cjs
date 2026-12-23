// Çıktı klasöründeki sayfaların satır içi betik özetleri (CSP script-src). Kullanım: node csp-ozet.cjs <klasör>
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const ozet = new Set();
for (const f of fs.readdirSync(process.argv[2], { recursive: true }).filter((x) => x.endsWith('.html')).sort()) {
  const s = fs.readFileSync(path.join(process.argv[2], f), 'utf8');
  if (/<[a-z][^<>]*\son[a-z]+\s*=\s*["']/i.test(s) || /(href|src)\s*=\s*["']\s*javascript:/i.test(s)) { console.error('Satır içi olay (onclick gibi) var, CSP engeller: ' + f); process.exit(1); }
  for (const m of s.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
    if (/\bsrc\s*=/i.test(m[1]) || /application\/(ld\+)?json/i.test(m[1])) continue;
    ozet.add("'sha256-" + crypto.createHash('sha256').update(m[2]).digest('base64') + "'");
  }
}
process.stdout.write([...ozet].join(' '));
