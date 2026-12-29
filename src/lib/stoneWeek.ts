// Ebeveynin haftalık Güneş Taşı özeti (Aile › Ben). Saf; testi tests/stoneWeek.test.mjs.
// Geri alınan adım / ders (task_undo, lesson_undo) hediye değildir: kazançtan düşer. Hafta cihazın saatiyle başlar
// (sunucu UTC yazar: pazartesi 00.00–03.00 arası kazanılan taş önceki haftaya düşmesin).
export function stoneWeek(rows: { amount: number; reason: string; createdAt: string }[], weekStart: Date) {
  let earned = 0, spent = 0;
  for (const r of rows) {
    if (new Date(r.createdAt).getTime() < weekStart.getTime()) continue;
    if (r.reason === 'gift') spent -= r.amount; else earned += r.amount;
  }
  return { earned: Math.max(0, earned), spent: Math.max(0, spent) };
}
