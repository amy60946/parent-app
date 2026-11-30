import * as Haptics from 'expo-haptics';

// Hafif dokunma titreşimi (kullanıcı isteği 30 Kasım 2026, "Moyo Ebeveyn: 2"): hızlı onay tikine basınca,
// Instagram'da beğeniye basınca olduğu gibi çok hafif ve kısa (iOS: "light impact").
// Telefonda dokunsal geri bildirim kapalıysa ya da cihaz desteklemiyorsa hiçbir şey olmaz; hata verilmez.
// Şimdilik yalnız onay tikinde; öteki önemli düğmeler kullanıcının "sonra" listesinde.
export function tapLight() {
  try { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {}); } catch {}
}
