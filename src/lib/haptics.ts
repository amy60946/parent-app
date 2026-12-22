import * as Haptics from 'expo-haptics';

// Çok hafif dokunsal geri bildirim (iPhone / iPad; Moyo Mercek'le aynı kural). Hata yutulur, beklenmez.
// Cihazda kapalıysa ya da desteklenmiyorsa hiçbir şey olmaz. Web'de haptics.web.ts (boş).
// tick: sekme / seçim değişimi · tap: ekranın ana işlem düğmesi.
export function tick(): void {
  try { Haptics.selectionAsync().catch(() => {}); } catch { /* yok say */ }
}

export function tap(): void {
  try { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {}); } catch { /* yok say */ }
}

// Hızlı onay tikinde (30 Kasım 2026, "Moyo Ebeveyn: 2"); tap ile aynı.
export function tapLight(): void { tap(); }

// Sunucu onayı geldiğinde (adım onaylandı, ödül verildi): iOS'un "başarılı" titreşimi. Yalnız sonuç başarılıysa.
export function success(): void {
  try { Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {}); } catch { /* yok say */ }
}
