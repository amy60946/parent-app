// Uzman raporundaki haftalık grafiğin yerleşimi (ortak rapor.md §6.3, §16.2): hangi seri sütun, hangi değer yazılır,
// müdahale adı çizginin hangi yanında durur. Saf işlevler; çizim src/components/ReportCharts.tsx.
type Line = { kind: string; values: (number | null)[] };

// Hedef davranış kaydı (sıklık, ABC, süre) haftalık sütun; rutinlerin yüzdesi (rate) çizgi kalır. Biçim değişmedi: eskiden
// gönderilmiş raporlar da sütunla açılır.
export const isColumns = (lines: Line[]) => lines.length > 0 && lines.every((l) => l.kind !== 'rate');

// Değeri yazılacak haftalar: hepsi sığıyorsa hepsi, sığmıyorsa yalnız en yüksek ve son değer. 0 ve kayıtsız hafta yazılmaz
export function labelWeeks(values: (number | null)[], widest: number, slot: number): number[] {
  const on = values.map((v, i) => (v !== null && v > 0 ? i : -1)).filter((i) => i >= 0);
  if (!on.length || slot >= widest + 3) return on;
  const top = on.reduce((m, i) => ((values[i] as number) > (values[m] as number) ? i : m), on[0]);
  return [...new Set([top, on[on.length - 1]])];
}

export const textWidth = (s: string, size: number) => s.length * size * 0.57;

export type PhaseLabel = { text: string; side: 'left' | 'right'; row: number; cut: boolean };
// Müdahale adı: önce çizginin sağına, sığmazsa soluna; ikisine de sığmazsa geniş yana, kısaltılarak (cut: tam adı grafiğin
// altında yazılır). Birden çok ad alt alta satırlara dağılır, birbirinin üstüne binmez.
export function phaseLabels(xs: number[], names: string[], left: number, right: number, size = 12): PhaseLabel[] {
  const gap = 4;
  const out = xs.map((x, i) => {
    const room = { right: right - x - gap, left: x - gap - left };
    const w = textWidth(names[i], size);
    const side: 'left' | 'right' = w <= room.right ? 'right' : w <= room.left ? 'left' : room.left > room.right ? 'left' : 'right';
    const max = Math.max(2, Math.floor(room[side] / (size * 0.57)));
    const cut = names[i].length > max;
    return { text: cut ? `${names[i].slice(0, max - 1).trimEnd()}…` : names[i], side, row: i, cut };
  });
  // Sola yazılan son ad en üst satırda durursa önceki çizgiler yazının içinden geçmez
  if (out.length > 1 && out[out.length - 1].side === 'left') out.forEach((p) => { p.row = out.length - 1 - p.row; });
  return out;
}
