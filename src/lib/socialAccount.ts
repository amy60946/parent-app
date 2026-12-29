// Google ya da Apple ile açılan hesap (ortak sozlesme/akislar.md 33). Saf işlevler; testi tests/socialAccount.test.mjs.
// Moyo Mercek'te (clinic-app) aynı dosya kullanılabilir; yalnız `self` değeri farklıdır.
type UserLike = { app_metadata?: Record<string, any>; user_metadata?: Record<string, any>; is_anonymous?: boolean } | null | undefined;

export type AccountKind = 'parent' | 'clinician' | 'none';

const SOCIAL = ['google', 'apple'];

// Hesabın türü sunucuya sorulmalı mı? Google ile açılan ve tamamlanmamış görünen hesapta, bir de öteki uygulamanın hesabında.
// Tamamlanınca sunucu türü user_metadata.account'a yazar: çevrimdışı açılışta soru sorulmaz. Kullanıcı bu alanı değiştirebilir;
// yalnız hangi ekranın açılacağını seçer, yetki vermez (yetki satır düzeyi güvenlikte).
export function needsKindCheck(user: UserLike, self: 'parent' | 'clinician' = 'parent'): boolean {
  if (!user || user.is_anonymous) return false;
  const account = user.user_metadata?.account;
  if (account === self) return false;
  if (account === 'parent' || account === 'clinician') return true;
  return SOCIAL.includes(user.app_metadata?.provider);
}

// Sunucunun /auth/v1/settings yanıtından açık sağlayıcılar. null: görünürlük koşulu yok, düğme gösterilmez
// (mailer_autoconfirm açıkça false olmalı; alan yoksa da gösterilmez).
export function serverProviders(settings: any): { google: boolean; apple: boolean } | null {
  if (settings?.mailer_autoconfirm !== false) return null;
  return { google: settings.external?.google === true, apple: settings.external?.apple === true };
}

// Şifresi olmayan hesap (yalnız Google / Apple): şifre değiştirme görünmez, hesap silmede yeniden giriş
export function isPasswordless(user: UserLike): boolean {
  const p = user?.app_metadata?.providers;
  return Array.isArray(p) && p.length > 0 && !p.includes('email');
}

// Hesap silmede yeniden giriş hangi yolla? Apple bağlıysa iOS'ta Apple (iznin kaldırılması için de gerekir), değilse Google.
// null: şifre sorulur.
export function reauthWith(user: UserLike, ios: boolean): 'apple' | 'google' | null {
  const p: string[] = user?.app_metadata?.providers ?? [];
  if (ios && p.includes('apple')) return 'apple';
  return isPasswordless(user) && p.includes('google') ? 'google' : null;
}

// Oturum son n dakikada Google / Apple ile mi açıldı? (belirteçteki amr kaydı; sunucudaki recent_password_login ile aynı kural)
export function recentOAuth(accessToken: string | undefined, minutes = 10, nowMs = Date.now()): boolean {
  try {
    const part = (accessToken ?? '').split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
    const amr = JSON.parse(atob(part.padEnd(Math.ceil(part.length / 4) * 4, '='))).amr;
    return Array.isArray(amr) && amr.some((a) => a?.method === 'oauth' && typeof a.timestamp === 'number'
      && a.timestamp * 1000 >= nowMs - minutes * 60_000 && a.timestamp * 1000 <= nowMs + 120_000);
  } catch { return false; }
}

// Apple'ın "E-postamı Gizle" adresi: eski adresler privaterelay.appleid.com, yenileri private.icloud.com (developer.apple.com/news/?id=1ptvdtcm)
export const isHiddenEmail = (email: string) => /@(privaterelay\.appleid|private\.icloud)\.com$/i.test(email.trim());

// Apple ile gelen kişiye adı yeniden sorulmaz, ad gelmediyse de zorunlu tutulmaz (Apple adı yalnız ilk girişte verir; App Review 4)
export const signedUpWithApple = (user: UserLike) => user?.app_metadata?.provider === 'apple';
export const NAMELESS = 'Ebeveyn'; // sunucu boş ad kabul etmez; kişi Aile › Ben'den değiştirir

// Google'dan ya da Apple'dan gelen ad (Google'da kişi ekranda değiştirebilir)
export function suggestedName(user: UserLike): string {
  const m = user?.user_metadata ?? {};
  return String(m.full_name || m.name || '').trim().slice(0, 80);
}

export const socialText = {
  failed: (who: 'Google' | 'Apple') => `${who} ile giriş tamamlanamadı. Yeniden dene; olmazsa e-posta ve şifreni kullan.`,
  otherAccount: 'Hesabında hiçbir şey değişmedi. Kendi hesabınla yeniden giriş yap.',
  verifiedWeb: 'Hesabını silmek için 10 dakika içinde Aile › Hesap › Hesabı yönet bölümünden devam et.',
};
