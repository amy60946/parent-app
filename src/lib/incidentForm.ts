// Davranış olayı formunun ve olay geçmişinin saf kuralları (ortak akislar.md 24 ve 27.3; testi tests/incidentForm.test.mjs).
// Uzman bir davranış için birden çok kayıt türü seçebilir: seçili HER tür için alan zorunludur, geçmişte hepsi görünür.
import { clock } from './trCase.ts';

export type IncidentRow = {
  id: string; childId: string; behaviorId: string | null; title: string; occurredAt: string;
  count: number | null; durationMin: number | null; before: string; after: string;
  strategy: string; response: number | null; reporter: string;
};

// Sunucudaki sınırlarla aynı (behavior_incidents: sayı 1–1000, süre 0–1440 dakika)
export const COUNT_MAX = 1000, MINUTES_MAX = 1440;
// Boş = henüz yazılmadı (zorunluluğu form bilir); dolu ama sınır dışı = alanın altında kısa uyarı
export const countProblem = (v: string) => (v !== '' && !(Number(v) >= 1 && Number(v) <= COUNT_MAX) ? `1 ile ${COUNT_MAX} arasında bir sayı yaz.` : '');
export const minutesProblem = (v: string) => (v !== '' && !(Number(v) <= MINUTES_MAX) ? `En çok ${MINUTES_MAX} dakika (24 saat) yazılabilir.` : '');

// Sayı ve süre birlikte sorulunca süre TEK olayındır (uzman raporundaki "genellikle … dakika" böyle okunur)
export const minutesLabel = (count: string, asksCount: boolean) =>
  (asksCount && Number(count) > 1 ? 'Her biri yaklaşık kaç dakika sürdü?' : 'Ne kadar sürdü? (dakika)');

// Liste varken yazı alanı yalnız "Diğer"de görünür: gizli kalan eski yazı ve listeden kalkmış seçim sayılmaz
export const choiceOk = (list: string[], choice: string | null, text: string, other: string) =>
  (list.length && choice !== other ? !!choice && list.includes(choice) : !!text.trim());

// Sunucu "bu alan gerekli" dedi ama form sormuyordu: uzman, form açıkken kayıt türünü ya da seçenekleri değiştirmiş
export const changedMeanwhile = (message: string): 'behavior' | 'fields' | null =>
  (/behavior_not_found/.test(message) ? 'behavior'
    : /count_required|abc_required|duration_required|antecedent_choice_invalid|consequence_choice_invalid/.test(message) ? 'fields' : null);

// Sunucunun bilerek verdiği ret kısa anahtardır (ör. link_not_found); onun dışındaki hatada istek sunucuya ulaşmış olabilir
export const maybeSaved = (message: string) => !/^[a-z]+(_[a-z]+)+$/.test(message.trim());

const RESPONSE = ['Kötü', 'Zayıf', 'Orta', 'İyi', 'Çok iyi'];
export const minutesText = (n: number) => {
  const h = Math.floor(n / 60), m = n % 60;
  return n < 1 ? '1 dakikadan kısa' : [h ? `${h} saat` : '', m ? `${m} dakika` : ''].filter(Boolean).join(' ');
};
// Geçmiş satırı yalnız kaydın kendi değerlerinden yazılır: davranışın bugünkü kayıt türü sonradan değişmiş olabilir
export function incidentLines(r: IncidentRow): string[] {
  const facts = [r.count ? `${r.count} kez` : '',
    r.durationMin === null ? '' : minutesText(r.durationMin)].filter(Boolean).join(', '); // "her biri" yazılmaz: 28 Aralık 2026 öncesi kayıtta toplam da olabilir
  return [facts, r.before && `Önce: ${r.before}`, r.after && `Sonra: ${r.after}`, r.strategy && `Denenen: ${r.strategy}`,
    r.response ? `Çocuğun tepkisi: ${RESPONSE[r.response - 1] ?? ''}` : ''].filter((x): x is string => !!x);
}
export const localDay = (stamp: string) => {
  const d = new Date(stamp);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};
export const localTime = (stamp: string) => clock(new Date(stamp));
