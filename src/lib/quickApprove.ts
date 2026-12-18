// İnceleme › hızlı onay (✓): geri alınabilir ve zincirlenmez (18 Aralık 2026; 1,4 sn'de 7 istenmeyen onay).
// Sebep: onaylanan satır listeden çıkınca alttaki satır parmağın altına kayıyor, art arda dokunuşlar onu da onaylıyordu.
// 1. ✓ adımı hemen gizler, sunucuya UNDO_MS sonra gönderir; bu sürede "Onaylandı · Geri al" çubuğu görünür
//    (Gmail "Geri al", Todoist geri alma çubuğu). Geri al = sunucuya hiç gitmez, coin / bildirim oluşmaz.
//    Süre içinde yeni ✓ gelirse sayaç baştan başlar ve hepsi birlikte geri alınır.
// 2. Satır çıktıktan sonra TAP_GUARD_MS boyunca listedeki dokunuşlar (✓ ve satır) yok sayılır.
// Saf dosya: testi tests/quickApprove.test.mjs.

export const UNDO_MS = 5000;
export const TAP_GUARD_MS = 600;

/** Son satır çıkışından bu yana dokunuşa izin var mı */
export function tapAllowed(now: number, lastRemovedAt: number | null): boolean {
  return lastRemovedAt == null || now - lastRemovedAt >= TAP_GUARD_MS;
}

/** Bekletilen adımlara ekle (aynı adım iki kez eklenmez) */
export function addHeld<T extends { key: string }>(held: T[], item: T): T[] {
  return held.some((h) => h.key === item.key) ? held : [...held, item];
}

/** Süre dolunca gönderilecekler: yalnız hâlâ onay bekleyenler (bu arada başka cihazdan karar verildiyse dokunulmaz) */
export function toSend<T extends { key: string }>(held: T[], status: Record<string, string | undefined>): T[] {
  return held.filter((h) => status[h.key] === 'pending');
}

/** Çubuğun yazısı */
export function heldLabel(n: number): string {
  return n <= 1 ? 'Onaylandı' : `${n} adım onaylandı`;
}
