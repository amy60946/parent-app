// Rutinin bütün saatlerini birlikte kaydırır, aralar bozulmaz. Biri günün dışına taşacaksa null döner (düğme kapanır):
// saat gece yarısını aşıp ertesi güne geçmez. Yalnız saat değişir; çocuğun işaretleri adım + gün ile tutulur, dokunulmaz.
import { type TaskDayPart, taskDayPartOf } from '../data/dayParts.ts';

export const SHIFT_MIN = 30;
export function shiftTimes(times: string[], minutes: number): string[] | null {
  const out = times.map((t) => { const [h, m] = t.split(':').map(Number); return h * 60 + m + minutes; });
  if (!out.length || out.some((t) => t < 0 || t > 23 * 60 + 59)) return null;
  return out.map((t) => `${String(Math.floor(t / 60)).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`);
}

type Step = { id: string; reminder?: string; dayPart?: TaskDayPart; endDate?: string; routine?: { id: string } };

/** Aynı rutinin saati olan öteki adımları (süresi bitmiş olanlar hariç) */
export function routineTimed<T extends Step>(tasks: T[], stepId: string, today: string): T[] {
  const rid = tasks.find((t) => t.id === stepId)?.routine?.id;
  return rid ? tasks.filter((t) => t.id !== stepId && t.routine?.id === rid && !!t.reminder && !(t.endDate && t.endDate < today)) : [];
}

/** Gün bölümü saatten geliyorsa yeni saate uyar; ebeveynin seçtiği başka bölüm ya da "Serbest" (yok) kalır */
export const shiftedPart = <P extends string | undefined>(part: P, from: string, to: string): P | TaskDayPart =>
  part === taskDayPartOf(from) ? taskDayPartOf(to) : part;

/** Kaydedilecek değişiklikler: yalnız saat ve gün bölümü. Biri taşarsa null, hiçbiri değişmez */
export function shiftPatches(steps: Step[], minutes: number): { id: string; patch: { reminder: string; dayPart?: TaskDayPart } }[] | null {
  if (!steps.length || !minutes) return [];
  const times = shiftTimes(steps.map((s) => s.reminder!), minutes);
  return times && steps.map((s, i) => ({ id: s.id, patch: { reminder: times[i], dayPart: shiftedPart(s.dayPart, s.reminder!, times[i]) } }));
}
