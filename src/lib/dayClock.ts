// Gün dönümü hesabı (React'siz; tests/dayClock.test.mjs)

// Gece yarısından hemen sonraya kalan süre. Yaz saati geçişinde de doğru: yerel takvimden hesaplanır.
export function msToNextDay(now: Date): number {
  const next = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 0, 0, 1);
  return Math.max(1000, next.getTime() - now.getTime());
}

// Gün değişince seçili gün: kişi "bugün"deyse yeni bugüne geçer, başka bir güne bakıyorsa orada kalır
export const followDay = (selected: string, before: string, now: string) => (selected === before ? now : selected);
