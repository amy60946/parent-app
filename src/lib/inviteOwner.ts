// Cihazda bekleyen davet kodu kimin? (Oguz, 30 Aralık 2026 işi; bağımsız inceleme bulgusu.) Saf kural, testi tests/inviteOwner.test.mjs.
// Kod cihazda durur; bir ebeveyn kodu yazıp girişi bırakır, sonra başkası aynı cihazda giriş yaparsa onun hesabı sessizce aile değiştirmemeli.
export type PendingInviteRecord = {
  key: string;
  email?: string;    // kod bu adresle kayıt olurken yazıldı
  socialAt?: number; // kod yazıldıktan sonra Google ile giriş başladı (web'de sayfa yenilenir); iptal edilirse silinir
  uid?: string;      // bu hesap kullanıyor (ağ hatasında sonraki açılışa kalır)
};
export const SOCIAL_MS = 10 * 60_000;

export function parseRecord(raw: string | null): PendingInviteRecord | null {
  if (!raw) return null;
  if (raw[0] !== '{') return { key: raw }; // önceki sürüm yalnız kodu yazıyordu
  try {
    const r = JSON.parse(raw);
    return typeof r?.key === 'string' ? r : null;
  } catch { return null; }
}

// Emin değilsek kod kendiliğinden kullanılmaz, kişiye sorulur. social: bu oturum, bu cihazda başlatılan Google girişinin dönüşüyle açıldı
export function inviteIsSure(r: PendingInviteRecord, user: { id: string; email?: string }, flow: boolean, social: boolean, now: number) {
  if (r.uid) return r.uid === user.id;
  if (r.email) return r.email === user.email?.trim().toLowerCase();
  if (flow) return true;
  return social && r.socialAt != null && now >= r.socialAt && now - r.socialAt < SOCIAL_MS;
}

// Kayıt ya da Google girişi başladı. Önceden yazılmış sahip (e-posta, hesap) Google denenince silinmez: iptal edilip başka hesapla
// girilirse kod sorulmadan kullanılmasın
export const bindRecord = (r: PendingInviteRecord, to: { email?: string; social?: boolean }, now: number): PendingInviteRecord =>
  ({ ...r, email: to.email?.trim().toLowerCase() ?? r.email, socialAt: to.social ? now : undefined });

// Okuyup değiştiren işlemler sırayla: okuma sürerken gelen yeni bağlantı, eski kaydın yazılmasıyla ezilmez
export function createLine() {
  let tail: Promise<unknown> = Promise.resolve();
  return <T>(job: () => Promise<T>): Promise<T> => {
    const p = tail.then(job, job);
    tail = p.catch(() => {});
    return p;
  };
}
