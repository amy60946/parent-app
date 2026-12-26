// Hazır rutin: bütün saatleri birlikte kaydırır, aralar bozulmaz. Biri günün dışına taşacaksa null döner (düğme kapanır).
export const SHIFT_MIN = 30;
export function shiftTimes(times: string[], minutes: number): string[] | null {
  const out = times.map((t) => { const [h, m] = t.split(':').map(Number); return h * 60 + m + minutes; });
  if (!out.length || out.some((t) => t < 0 || t > 23 * 60 + 59)) return null;
  return out.map((t) => `${String(Math.floor(t / 60)).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`);
}
