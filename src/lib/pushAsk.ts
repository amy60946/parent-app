// Bildirim izni ön sorusunun zamanı ve yeri (saf kurallar; tests/pushAsk.test.mjs).
// 25 Aralık 2026: uygulamayı silip yeniden kuran ya da eski hesabıyla giren ebeveyne izin hiç sorulmuyordu (soru yalnız ilk
// rehberin sonunda ve incelemede çıkıyordu); telefona bildirim gelmiyor, iPhone Ayarları'nda da Moyo görünmüyordu.
// Artık çocuğu olan ebeveyne ana sekmelerden birindeyken sorulur.
export const ASK_GAP_MS = 3 * 864e5;
export const ASK_MAX = 2;

// stored: "kaç kez:son zaman"; hiç sorulmadıysa null
export function pushAskDue(stored: string | null, now: number): boolean {
  if (!stored) return true;
  const [n, at] = stored.split(':').map(Number);
  if (!Number.isFinite(n) || !Number.isFinite(at)) return true;
  return n < ASK_MAX && now - at > ASK_GAP_MS;
}

const TABS = ['Ben', 'Maceralar', 'Gelişim', 'Aile', 'Uzmanım'];
export type AskPlace = { route?: string; active: boolean; children: number; busy: boolean };
// busy: rehber, kod adımı ya da başka bir pencere açık
export const canAskPushHere = (p: AskPlace) => p.active && !p.busy && p.children > 0 && !!p.route && TABS.includes(p.route);
