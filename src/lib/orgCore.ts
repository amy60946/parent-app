// Kurum programı: saf kurallar (testi tests/orgCore.test.mjs). Ağ ve ekran yok.
// Ortak: sozlesme/kurumsal.md §3, akislar.md 33, durumlar.md P25 (ÖNERİ, 22 Aralık 2026; bayrak `kurumsal` kapalı).

export type OrgKind = 'okul' | 'isveren' | 'merkez' | 'diger';
export type OrgPreview = { name: string; kind: OrgKind; endsOn: string | null };
export type OrgMine = { name: string; kind: OrgKind; joinedAt: string; endsOn: string | null; open: boolean };

// Gösterilen bilgilendirme metninin sürümü (ortak hukuk/26). Metin değişirse sürüm de değişir.
export const ORG_NOTICE_VERSION = 'kurum-v1';

// Sunucudaki org_code_clean ile aynı: büyük harf (Türkçe ı/i → I), harf ve rakam dışı atılır, en çok 16
export function cleanOrgCode(raw: string): string {
  return (raw ?? '').replace(/[ıi]/g, 'I').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 16);
}

// Kurum kodu 10 karakter üretilir; elle yazılan daha kısa kod da sunucuya gidebilir (sunucu karar verir)
export const ORG_CODE_MIN = 6;
export const canPreview = (raw: string) => cleanOrgCode(raw).length >= ORG_CODE_MIN;

// Ekranda 5'erli gruplar: ABCDE FGHIJ
export const prettyOrgCode = (code: string) => cleanOrgCode(code).replace(/(.{5})(?=.)/g, '$1 ');

const KIND_LABEL: Record<OrgKind, string> = { okul: 'Okul', isveren: 'İşveren', merkez: 'Merkez', diger: 'Kurum' };
export const orgKindLabel = (k: string | null | undefined) => KIND_LABEL[(k ?? '') as OrgKind] ?? 'Kurum';

const asKind = (k: unknown): OrgKind => (k === 'okul' || k === 'isveren' || k === 'merkez' ? k : 'diger');

export function toPreview(d: any): OrgPreview | null {
  if (!d || typeof d.name !== 'string' || !d.name.trim()) return null;
  return { name: d.name.trim(), kind: asKind(d.kind), endsOn: typeof d.ends_on === 'string' ? d.ends_on : null };
}

export function toMine(d: any): OrgMine | null {
  if (!d || typeof d.name !== 'string' || !d.name.trim()) return null;
  return {
    name: d.name.trim(), kind: asKind(d.kind), joinedAt: String(d.joined_at ?? ''),
    endsOn: typeof d.ends_on === 'string' ? d.ends_on : null, open: d.open !== false,
  };
}

// Sunucu kod hatalarını HTTP 400 `invalid_code` / 429 `too_many_attempts` ile, Türkçe `message` ile döndürür
// (code_failed / code_throttled). İleti olduğu gibi gösterilir; boşsa bu metinler.
export const ORG_ERRORS: Record<string, string> = {
  invalid_code: 'Bu kurum kodu geçerli değil. Kodu kurumundan yeniden iste.',
  too_many_attempts: 'Çok fazla hatalı deneme. 15 dakika sonra tekrar dene.',
};
