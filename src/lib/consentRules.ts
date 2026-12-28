// Onay ve tanışma kuralları. Saf; testi tests/consentRules.test.mjs.

// Kayıtta kutu işaretlendiğinde yayında olan metinler o onayla yazılır. Sonra yayımlanan sürüm kişinin görmediği metindir:
// onun adına onaylanmaz, uygulama açılınca kendisine gösterilir.
export function coveredBySignup<T extends { key: string; published_at?: string | null }>(pending: T[], keys: string[], at: number): T[] {
  return pending.filter((d) => {
    if (!keys.includes(d.key)) return false;
    const t = d.published_at ? Date.parse(d.published_at) : NaN;
    return Number.isNaN(t) || t <= at;
  });
}

// Saklanan kayıt onayı: "e-posta|zaman" (zaman yoksa eski biçim: şimdi verilmiş sayılır)
export const signupMark = (email: string, at: number) => `${email.trim().toLowerCase()}|${at}`;
export function readSignupMark(v: string | null, now: number): { email: string; at: number } | null {
  if (!v) return null;
  const i = v.lastIndexOf('|');
  const at = i < 0 ? NaN : Number(v.slice(i + 1));
  return Number.isFinite(at) && at > 0 ? { email: v.slice(0, i), at } : { email: v, at: now };
}

// Kurulumun başındaki üç tanıma cümlesi (relate_…) aile tanışma sorusu sayılmaz: davetle gelip soruları atlayan ailede
// "Tanışma sorularını tamamla" satırı hiç görünmezdi.
export function answeredParts(rows: { child_id: string | null; question_key: string }[]): { family: boolean; children: string[] } {
  return {
    family: rows.some((r) => !r.child_id && !r.question_key.startsWith('relate_')),
    children: [...new Set(rows.map((r) => r.child_id).filter((x): x is string => !!x))],
  };
}
