// İnceleme › hızlı onay (✓) ve "Hepsini onayla" (18 Aralık 2026: 1,4 sn'de 7 istenmeyen onay; tasarım Oguz onayı 19 Aralık 2026).
// Kök sebep: onaylanan satır listeden çıkınca alttaki satır parmağın altına kayıyordu. Artık:
// - ✓ sunucuya hemen gider, satır listeden ÇIKMAZ: yerinde soluk, "Onaylandı" ve ✓ yerine "Geri al". Ekrana yeniden girince gider.
// - Geri al = review_completion(..., 'pending'); sunucu inci ve Güneş Taşı'nı tetikleyiciyle geri alır.
// - "Geri al" onaydan sonra UNDO_LOCK_MS dokunuşa kapalı; istek giderken satırın düğmesi kapalı.
// - "Hepsini onayla": pencere açıldığı andaki bekleyen adımlar (çocuk süzgeci seçiliyse yalnız o çocuğun).
// Saf dosya: testi tests/quickApprove.test.mjs.

export const UNDO_LOCK_MS = 1000;

/** Listede görünecek adımlar, sıra korunur: bekleyenler + bu ziyarette onaylanıp hâlâ onaylı olanlar */
export function reviewRows(status: Record<string, string | undefined>, done: ReadonlySet<string>): string[] {
  return Object.entries(status)
    .filter(([k, s]) => s === 'pending' || (s === 'approved' && done.has(k)))
    .map(([k]) => k);
}

/** Başlık satırının sol yazısı; bekleyen yoksa başlık gizli (null) */
export function headerLabel(pending: number, approved: number): string | null {
  // Son bekleyen onaylanınca şerit kaybolmaz ("n onaylandı" kalır): yoksa liste yukarı kayar, parmağın altına başka satır gelir
  if (pending <= 0) return approved > 0 ? `${approved} onaylandı` : null;
  return approved > 0 ? `${pending} bekliyor · ${approved} onaylandı` : `${pending} adım bekliyor`;
}

/** Onay penceresinin başlığı */
export function bulkTitle(n: number): string {
  return `${n} adım onaylansın mı?`;
}

/** Geri al dokunuşa açık mı (onaydan bu yana UNDO_LOCK_MS geçti mi) */
export function undoReady(now: number, approvedAt: number | undefined): boolean {
  return approvedAt == null || now - approvedAt >= UNDO_LOCK_MS;
}
