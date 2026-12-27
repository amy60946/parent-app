import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';

// Tarih kuralları başka saat dilimlerinde ve yaz saati geçişlerinde de aynı günü vermeli (yurt dışındaki aile, seyahat)
const KOD = `
  const { toISO, fromISO, addDays, startOfWeek } = await import('./src/dates.ts');
  const utc = (n) => new Date(Date.UTC(2026, 0, 1) + n * 864e5); const iso = (d) => d.toISOString().slice(0, 10); const hata = [];
  for (let n = 0; n < 1100; n++) { const g = iso(utc(n)), d = fromISO(g);
    if (toISO(d) !== g) hata.push('gidiş dönüş ' + g);
    for (const k of [1, 7, -1, 30]) if (toISO(addDays(d, k)) !== iso(utc(n + k))) hata.push(g + ' + ' + k + ' = ' + toISO(addDays(d, k)));
    const pzt = iso(utc(n - ((utc(n).getUTCDay() + 6) % 7))); if (toISO(startOfWeek(d)) !== pzt) hata.push('hafta başı ' + g);
    // Günün her saatinde aynı gün
    for (const s of [0, 1, 2, 3, 12, 23]) { const x = new Date(d); x.setHours(s, 59); if (toISO(x) !== g) hata.push(g + ' saat ' + s); }
  }
  console.log(JSON.stringify(hata.slice(0, 5)));`;
for (const TZ of ['Europe/Istanbul', 'Europe/Berlin', 'America/New_York', 'Pacific/Auckland', 'America/Santiago', 'Asia/Beirut']) {
  test(`günler ve haftalar doğru: ${TZ}`, () => {
    const r = spawnSync(process.execPath, ['--experimental-strip-types', '--input-type=module', '-e', KOD], { env: { ...process.env, TZ }, encoding: 'utf8' });
    assert.equal(r.stdout.trim(), '[]', r.stderr.split('\n').slice(0, 6).join('\n'));
  });
}
