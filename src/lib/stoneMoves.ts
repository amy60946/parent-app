import { toISO } from '../dates.ts';

// Güneş Taşı hesabı (Aile › kişi › Geçmiş): dönem süzgeci, özet ve satırdaki "Kalan". Saf; testi tests/stoneMoves.test.mjs.
export type StoneMoveRow = { id: string; at: string; amount: number; reason: string };

const SPENT = ['gift', 'reward', 'penalty']; // hediye, ödül, düşülen; geri alınan adım (…_undo) kazançtan düşer

// Gün cihazın saatiyle (sunucu UTC yazar: 00.00–03.00 arası hareket önceki güne düşmesin)
export const moveDay = (m: { at: string }) => toISO(new Date(m.at));

// Aynı anda yazılan hareketlerde sıra kimliğe göre (defter kimliği artan sayı)
export const byTime = (a: StoneMoveRow, b: StoneMoveRow) => a.at.localeCompare(b.at) || Number(a.id) - Number(b.id);

export function moveTotals(rows: StoneMoveRow[]) {
  let earned = 0, spent = 0;
  for (const m of rows) { if (SPENT.includes(m.reason)) spent -= m.amount; else earned += m.amount; }
  return { earned: Math.max(0, earned), spent: Math.max(0, spent) };
}

// Hareketten sonraki toplam. Liste son hareketlerle sınırlıdır: toplam biliniyorsa eskiler onunla tamamlanır.
export function runningBalance(rows: StoneMoveRow[], total: number | null): Record<string, number> {
  const out: Record<string, number> = {};
  let sum = total === null ? 0 : total - rows.reduce((s, m) => s + m.amount, 0);
  for (const m of [...rows].sort(byTime)) { sum += m.amount; out[m.id] = Math.max(0, sum); }
  return out;
}
