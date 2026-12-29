import type { Difficulty } from '../theme';

// Adım formunun saf kuralları (Astra incelemesi 27 Aralık 2026; testi tests/taskForm.test.mjs).

// Birlikte anlam taşıyan alanlar: biri değiştiyse hepsi gönderilir (ör. gün listesi tekrar türü olmadan bir şey demez)
const SCHEDULE = ['startDate', 'recurring', 'repeatKind', 'repeatDays', 'endDate'];

/** Yalnız bu formda değişen alanlar: form açıkken öteki ebeveynin yaptığı değişiklik eski değerle ezilmez. */
export function changedFields<T extends object>(opened: T, now: T): Partial<T> {
  const same = (k: string) => JSON.stringify(opened[k as keyof T] ?? null) === JSON.stringify(now[k as keyof T] ?? null);
  const schedule = SCHEDULE.some((k) => k in now && !same(k));
  return Object.fromEntries(Object.entries(now).filter(([k]) => (SCHEDULE.includes(k) ? schedule : !same(k)))) as Partial<T>;
}

/** Seçilen şablonların ortak zorluğu; farklıysa yok: her adım kendi zorluğu ve incisiyle eklenir. */
export const sharedDifficulty = (list: { difficulty: Difficulty }[]): Difficulty | undefined =>
  list.length && list.every((t) => t.difficulty === list[0].difficulty) ? list[0].difficulty : undefined;

/** Satırdaki inci yazısı → sayı. Zorluk seçilmemiş ve alan boşsa adımın kendi zorluğunun incisi. */
export function pearls(text: string, own: number | undefined, max: number): number {
  if (!text.trim() && own !== undefined) return own;
  return Math.min(max, Math.max(0, parseInt(text || '0', 10) || 0));
}
