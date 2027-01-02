import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { Alert, Platform } from 'react-native';
import * as Linking from 'expo-linking';
import * as WebBrowser from 'expo-web-browser';
import * as AppleAuthentication from 'expo-apple-authentication';
import * as Crypto from 'expo-crypto';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { Session, User } from '@supabase/supabase-js';
import { supabase, isSupabaseConfigured, probeClient, withLogout } from './supabase';
import { unregisterPush } from './notifications';
import { cacheOwner } from './cacheCore';
import { cancelSessionReminderSync } from './sessions';

// Çıkışta: bellekteki veri boşalır, yoldaki yanıtlar ve hatırlatma eşitlemesi eski hesaba yazılmaz
const leaveAccount = () => { cacheOwner(null); cancelSessionReminderSync(); };
import { errorText } from './errors';
import { canRedirectWithInvite, clearPendingClinicInvite, enterWithInvite, socialBack, socialEnd } from './clinicInvite';
import { socialText } from './socialAccount';
import { noResponse } from './oneTimeFetch';
import { SLOW_OPEN_MS, waitingForConnection } from './sessionOpen';
import { APP_AUTH_URL, AUTH_WEB_URL, LINK_EXPIRED, LINK_INVALID, appLinkFor, createRepeatGuard, isMobileBrowser, parseAuthLink, type GoogleLink, type LinkSource, type OtpLink } from './authLink';

// E-postadaki bağlantıların dönüş adresi (ortak akislar.md 30, 14 Aralık 2026): platformdan bağımsız sabit https adresi
// (ebeveyn.leikki.com.tr/auth). Bilgisayarda web sayfası açılır, iPhone / iPad'de Moyo yüklüyse Universal Link uygulamayı
// açar. Web sürümü kendi adresinin /auth yoluna döner (önizleme ve yerel deneme dahil). Supabase Redirect URLs'te
// https://ebeveyn.leikki.com.tr/** ve parentapp://** var. 14 Aralık 2026'ya kadar uygulamada parentapp://auth idi
// (bağlantı yalnız isteği yapan telefonda açılıyordu; bilgisayarda boş sayfa).
export const authRedirectUrl = () =>
  Platform.OS === 'web' && typeof window !== 'undefined' ? `${window.location.origin}/auth` : AUTH_WEB_URL;

// Google'dan dönüş (akislar.md 33): telefonda uygulamanın şeması (sistem tarayıcı penceresi buna dönünce kapanır), web'de /auth
export const googleRedirectUrl = () => `${Platform.OS === 'web' ? authRedirectUrl() : APP_AUTH_URL}?google=1`;

// Web: telefon / tablet tarayıcısı mı (bağlantıyı uygulamada açma seçeneği)
export function mobileBrowser(): boolean {
  if (Platform.OS !== 'web' || typeof navigator === 'undefined') return false;
  return isMobileBrowser(navigator.userAgent ?? '', navigator.maxTouchPoints ?? 0);
}

// Web: bağlantıdaki anahtarlar adres çubuğunda ve geçmişte kalmasın; /auth yolu köke döner
function clearAuthParams() {
  if (Platform.OS !== 'web' || typeof window === 'undefined' || !window.history?.replaceState) return;
  try { window.history.replaceState(null, '', window.location.pathname.replace(/\/auth\/?$/, '/')); } catch { /* dokunma */ }
}

// Yeni kayıt işareti: ilk oturumda bir kez okunur ve silinir
const SIGNUP_KEY = 'after-signup';
const markJustSignedUp = () => AsyncStorage.setItem(SIGNUP_KEY, '1').catch(() => {});
export async function takeJustSignedUp(): Promise<boolean> {
  try {
    const v = await AsyncStorage.getItem(SIGNUP_KEY);
    if (v) await AsyncStorage.removeItem(SIGNUP_KEY);
    return v === '1';
  } catch { return false; }
}

type Auth = {
  session: Session | null;
  loading: boolean;
  offline: boolean; // açılışta hesap duruyor ama bağlantı yok: giriş ekranı yerine ConnectionWait
  reopening: boolean; // "Tekrar dene" sürüyor
  retryOpen: () => void;
  recovery: boolean; // şifre yenileme bağlantısıyla gelindi: yeni şifre ekranı gösterilir
  passwordChange: boolean; // girişte şifre zayıf çıktı, kişi "Yenile" dedi: yeni şifre ekranı, Geri oturumu kapatmaz
  cancelPasswordChange: () => void;
  // Web'de e-posta bağlantısı (token_hash) açıldı: "Devam et"e basılınca doğrulanır (akislar.md 30, satır 3)
  pendingLink: OtpLink | null;
  socialOpening: boolean; // Google / Apple onayı alındı, oturum açılıyor
  confirmLink: () => Promise<void>;
  dismissLink: () => void;
  // Bağlantıyla e-posta onaylandı: "E-postan onaylandı" ekranı (hesabın e-postasıyla; başkasının bağlantısı fark edilsin)
  confirmedEmail: string | null;
  clearConfirmed: () => void;
  // Aile › Hesap › Şifre değiştir (akislar.md 31): mevcut şifre sorulur, öteki cihazların oturumu kapanır
  changePassword: (current: string, password: string) => Promise<boolean>;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string, name: string, clinicInvite?: string) => Promise<{ needsConfirmation: boolean }>;
  // Google ile kayıt ve giriş (akislar.md 33). 'redirect': web'de sayfa Google'a gidiyor. Hata uyarısını kendisi gösterir.
  signInWithGoogle: (email?: string) => Promise<SocialOutcome>;
  // Apple ile (yalnız iOS). code: hesap silmede iznin kaldırılması için tek kullanımlık (apple-revoke)
  signInWithApple: () => Promise<{ outcome: SocialOutcome; code?: string | null; receivedAt?: number }>;
  completeSignUp: (name: string, clinicInvite?: string) => Promise<void>; // yarım kayıt: aile hesabını aç
  cancelSignUp: () => Promise<void>; // yarım kaydı sil, oturumu kapat
  resendConfirmation: (email: string) => Promise<void>;
  sendPasswordReset: (email: string) => Promise<void>;
  updatePassword: (password: string) => Promise<boolean>; // false: şifre değişti ama öteki cihazlar kapatılamadı
  signOut: () => Promise<void>;
  signOutLocal: () => Promise<void>; // hesap silindikten sonra (sunucuda oturum kalmadı)
};

export type SocialOutcome = 'ok' | 'cancelled' | 'failed' | 'redirect';


const Ctx = createContext<Auth | null>(null);

export const CURRENT_PASSWORD_WRONG = 'Mevcut şifren yanlış.';
export const PASSWORD_CHANGED = 'Şifren değişti. Öteki cihazlardaki oturumların kapatıldı.';
export const PASSWORD_CHANGED_ONLY = 'Şifren değişti, ama öteki cihazlardaki oturumların kapatılamadı.'; // bağlantı koptu

// Supabase hata kodlarını sade Türkçe mesajlara çevir
export function authErrorText(e: unknown): string {
  const err = e as { code?: string; message?: string; status?: number };
  // Derlemede sunucu adresi/anahtarı uygulamaya girmediyse her istek ağ hatası gibi görünür
  if (!isSupabaseConfigured) return 'Uygulama sunucuya bağlanamıyor. Uygulamayı güncelleyip tekrar dene.';
  switch (err?.code) {
    case 'invalid_credentials': return 'E-posta ya da şifre hatalı.';
    case 'email_not_confirmed': return 'E-posta adresin henüz doğrulanmadı. Gelen kutunu kontrol et.';
    case 'user_already_exists':
    case 'email_exists': return 'Bu e-postayla zaten bir hesap var.';
    // Sızdırılmış şifre koruması (ortak akislar.md 28, 24 Kasım 2026): nedeni pwned ise ayrı metin
    case 'weak_password': return ((e as { reasons?: string[] }).reasons ?? []).includes('pwned')
      ? 'Bu şifre başka sitelerdeki sızıntı listelerinde var. Güvenliğin için başka bir şifre seç.'
      : 'Şifre en az 8 karakter olmalı, harf ve rakam içermeli.';
    case 'insufficient_aal': return 'Önce doğrulama kodunu gir.';
    case 'same_password': return 'Yeni şifre eskisiyle aynı olamaz.';
    // Şifre değiştirmede mevcut şifre (akislar.md 31; Supabase "Require current password when updating")
    case 'current_password_mismatch':
    case 'current_password_required': return CURRENT_PASSWORD_WRONG;
    case 'email_address_invalid':
    case 'validation_failed': return 'Geçerli bir e-posta adresi yaz.';
    case 'over_email_send_rate_limit':
    case 'over_request_rate_limit': return 'Çok fazla deneme yapıldı. Biraz sonra tekrar dene.';
    case 'otp_expired':
    case 'flow_state_not_found':
    case 'flow_state_expired':
    case 'bad_code_verifier': return LINK_EXPIRED;
    // Eski biçim (PKCE kodu): bağlantı, isteğin başlatıldığı cihazda açılmalı (doğrulayıcı orada saklı)
    case 'pkce_code_verifier_not_found': return 'Bu bağlantı isteği yaptığın cihazda açılır. Orada aç ya da yeni bağlantı iste.';
    case 'link_invalid':
    case 'access_denied': return 'Bağlantı açılamadı. Uygulamadan yeniden iste.';
    case 'anonymous_provider_disabled': return 'Çocuk girişi şu an kapalı. Biraz sonra tekrar dene.';
  }
  if (err?.code === 'unexpected_failure' || err?.message?.includes('Database error')) {
    return 'Sunucu hesabı oluşturamadı. Biraz sonra tekrar dene; sürerse bize bildir.';
  }
  if (err?.message?.includes('Invalid API key')) return 'Uygulama sunucuya bağlanamıyor. Uygulamayı güncelleyip tekrar dene.';
  if (err?.status === 429) return 'Çok fazla deneme yapıldı. Biraz sonra tekrar dene.';
  if (err?.message?.toLowerCase().includes('network')) return 'İnternet bağlantını kontrol et.';
  return errorText(err); // bilinmeyen hata: ham sunucu metni gösterilmez (güvenlik denetimi 22 Kasım 2026)
}

const ask = (title: string, message: string) => new Promise<boolean>((resolve) =>
  Alert.alert(title, message, [
    { text: 'Vazgeç', style: 'cancel', onPress: () => resolve(false) },
    { text: 'Devam et', onPress: () => resolve(true) },
  ], { cancelable: true, onDismiss: () => resolve(false) }));

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const [offline, setOffline] = useState(false);
  const [reopening, setReopening] = useState(false);
  const [recovery, setRecovery] = useState(false);
  const [passwordChange, setPasswordChange] = useState(false);

  const [pendingLink, setPendingLink] = useState<OtpLink | null>(null);
  // Google / Apple onayından sonra oturum açılana kadar giriş ekranlarının üstünü dönen gösterge örter (App.tsx): altta e-posta ve şifre
  // formu açık kalırsa kişi giriş olmadı sanıp onu doldurur. Yanıt gecikirse 15 sn sonra ekran yine açılır.
  const [socialOpening, setSocialOpening] = useState(false);
  const opening = useCallback(async <T,>(f: () => Promise<T>): Promise<T> => {
    setSocialOpening(true);
    const limit = setTimeout(() => setSocialOpening(false), 15_000);
    try { return await f(); } finally { clearTimeout(limit); setSocialOpening(false); }
  }, []);
  const [confirmedEmail, setConfirmedEmail] = useState<string | null>(null);

  // Açık bir hesap varken gelen bağlantı oturumu sessizce başka hesaba geçirmesin (çocuk cihazının anonim oturumu sayılmaz)
  const allowSwitch = async () => {
    const before = (await supabase.auth.getSession()).data.session?.user;
    if (!before || before.is_anonymous) return { ok: true, had: false };
    const ok = await ask('Hesap değişsin mi?',
      `Şu an ${before.email} hesabıyla giriş yapmışsın. Bu bağlantı başka bir hesapla oturum açabilir. Bağlantıyı sen istemediysen Vazgeç'e dokun.`);
    return { ok, had: true };
  };

  // Yeni biçim bağlantı (token_hash; akislar.md 30): isteği yapan cihaz gerekmez. Başarıda yeni şifre ya da "E-postan
  // onaylandı" ekranı; ikisi de hesabın e-postasını gösterir (başkasının hesabına sokan bağlantı fark edilsin; güvenlik
  // denetimi 22 Kasım 2026).
  const verifyLink = useCallback(async (link: OtpLink) => {
    const { ok, had } = await allowSwitch();
    if (ok) await openOtp(link, had);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const openOtp = async (link: OtpLink, had: boolean): Promise<void> => {
    try {
      const { data, error } = await supabase.auth.verifyOtp({ token_hash: link.tokenHash, type: link.type });
      if (error) throw error;
      if (link.type === 'recovery') setRecovery(true);
      else if (link.type !== 'magiclink') setConfirmedEmail(data.user?.email ?? '');
      else if (!had && data.user?.email) {
        Alert.alert('Giriş yapıldı', `${data.user.email} hesabıyla giriş yapıldı.`, [
          { text: 'Bu ben değilim', style: 'destructive', onPress: () => { signOut(); } },
          { text: 'Tamam' },
        ]);
      }
    } catch (e) {
      // Sunucuya hiç ulaşılamadı (oneTimeFetch üç kez denedi): bağlantı harcanmadı, kişi e-postaya dönmeden yeniden dener
      if (noResponse(e)) {
        return Alert.alert('Bağlantı açılamadı', authErrorText(e), [
          { text: 'Vazgeç', style: 'cancel' },
          { text: 'Tekrar dene', onPress: () => { openOtp(link, had); } },
        ]);
      }
      const code = (e as { code?: string } | null)?.code;
      Alert.alert('Bağlantı açılamadı', code === 'otp_expired' ? LINK_EXPIRED : authErrorText(e));
    }
  };

  // Oturum açıkken Google / Apple yalnız kimlik doğrulamak için açılır (hesap silme): başka hesap seçildiyse hiçbir işlem sürmez
  const leaveOtherAccount = async (before: User | undefined, now: User): Promise<boolean> => {
    if (!before || before.is_anonymous || before.id === now.id) return false;
    await supabase.rpc('signup_cancel'); // yeni ve yarım bir kayıt oluştuysa silinir; var olan hesaba dokunmaz
    leaveAccount();
    await supabase.auth.signOut({ scope: 'local' });
    Alert.alert('Başka bir hesap seçtin', socialText.otherAccount);
    return true;
  };

  // Google dönüşü. Android'de aynı adres hem tarayıcı sonucundan hem Linking olayından gelir: kod başına tek deneme, iki çağıran
  // aynı sonucu bekler. Uygulama tarayıcı açıkken kapatıldıysa yalnız Linking'den gelir (doğrulayıcı cihazda saklı).
  // Başkasının hazırladığı bağlantı oturum açamaz: kod, bu cihazda başlatılan isteğin doğrulayıcısı olmadan çözülmez (PKCE).
  const googleRuns = useRef(new Map<string, Promise<SocialOutcome>>());
  const finishGoogle = useCallback((link: GoogleLink): Promise<SocialOutcome> => {
    if (link.code === null) {
      socialEnd();
      if (!link.cancelled) Alert.alert('Google ile giriş yapılamadı', socialText.failed('Google'));
      return Promise.resolve(link.cancelled ? 'cancelled' : 'failed');
    }
    const code = link.code;
    const running = googleRuns.current.get(code);
    if (running) return running;
    const run = opening(async (): Promise<SocialOutcome> => {
      const before = (await supabase.auth.getSession()).data.session?.user;
      socialBack();
      const { data, error } = await enterWithInvite(() => supabase.auth.exchangeCodeForSession(code), (r) => r.data.user?.id);
      if (error || !data.user) {
        const net = /network|fetch/i.test(error?.message ?? '');
        Alert.alert('Google ile giriş yapılamadı', net ? 'İnternet bağlantını kontrol et.' : socialText.failed('Google'));
        return 'failed';
      }
      if (await leaveOtherAccount(before, data.user)) return 'failed';
      if (before && Platform.OS === 'web') Alert.alert('Google ile doğrulandı', socialText.verifiedWeb);
      return 'ok';
    }).catch((e): SocialOutcome => { Alert.alert('Google ile giriş yapılamadı', authErrorText(e)); return 'failed'; });
    googleRuns.current.set(code, run);
    return run;
  }, [opening]);

  const signInWithGoogle = useCallback(async (email?: string): Promise<SocialOutcome> => {
    const web = Platform.OS === 'web';
    try {
      if (web && !(await canRedirectWithInvite())) {
        Alert.alert('Davet kodun kaydedilemedi', 'Kodunu kaybetmemek için e-postayla giriş yap.');
        return 'failed';
      }
      const { data, error } = await enterWithInvite(() => supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: googleRedirectUrl(),
          skipBrowserRedirect: !web,
          queryParams: { prompt: 'select_account', ...(email ? { login_hint: email } : {}) }, // hangi hesap olduğu hep sorulur
        },
      }), (r) => (r.data as { user?: { id: string } }).user?.id); // gerçekte sayfa Google'a gider, hesap dönüşte belli olur; önizlemede oturum burada açılır
      if (error) throw error;
      if (web) return 'redirect';
      const r = await WebBrowser.openAuthSessionAsync(data.url!, APP_AUTH_URL);
      const link = r.type === 'success' ? parseAuthLink(r.url) : null;
      if (link?.kind === 'google') return await finishGoogle(link);
      // Pencereyi kişi kapattıysa sessiz; Google'dan dönüldü ama adres kullanılamıyorsa söylenir (kayıt formunda nedensiz kalmasın)
      if (r.type !== 'success') return 'cancelled';
      Alert.alert('Google ile giriş yapılamadı', socialText.failed('Google'));
      return 'failed';
    } catch (e) {
      Alert.alert('Google ile giriş yapılamadı', authErrorText(e));
      return 'failed';
    }
  }, [finishGoogle]);

  // Apple: sistem penceresi kimlik belirteci verir. Nonce her girişte yeni; Apple'a özeti gider, Supabase aslıyla karşılaştırır.
  const signInWithApple = useCallback(async (): Promise<{ outcome: SocialOutcome; code?: string | null; receivedAt?: number }> => {
    try {
      const raw = Array.from(Crypto.getRandomBytes(32), (b) => b.toString(16).padStart(2, '0')).join('');
      const nonce = await Crypto.digestStringAsync(Crypto.CryptoDigestAlgorithm.SHA256, raw);
      const scope = AppleAuthentication.AppleAuthenticationScope;
      const c = await AppleAuthentication.signInAsync({ requestedScopes: [scope.FULL_NAME, scope.EMAIL], nonce });
      const receivedAt = Date.now();
      const token = c.identityToken;
      if (!token) throw new Error('apple token');
      return await opening(async () => {
        const before = (await supabase.auth.getSession()).data.session?.user;
        const { data, error } = await enterWithInvite(() => supabase.auth.signInWithIdToken({ provider: 'apple', token, nonce: raw }), (r) => r.data.user?.id);
        if (error) throw error;
        if (await leaveOtherAccount(before, data.user)) return { outcome: 'failed' as const };
        // Apple adı yalnız ilk girişte verir: "Kaydını tamamla" ekranında dolu gelsin
        const full = [c.fullName?.givenName, c.fullName?.familyName].filter(Boolean).join(' ').trim();
        if (full) await supabase.auth.updateUser({ data: { full_name: full } }).catch(() => {});
        return { outcome: 'ok' as const, code: c.authorizationCode, receivedAt };
      });
    } catch (e) {
      if ((e as { code?: string }).code === 'ERR_REQUEST_CANCELED') return { outcome: 'cancelled' };
      const net = /network|fetch/i.test((e as Error).message ?? '');
      Alert.alert('Apple ile giriş yapılamadı', net ? 'İnternet bağlantını kontrol et.' : socialText.failed('Apple'));
      return { outcome: 'failed' };
    }
  }, [opening]);

  // Yarım kayıt tamamlandı: sunucu türü kullanıcı bilgisine yazar, oturum yenilenince ekran geçer (lib/socialAccount.ts)
  const completeSignUp = useCallback(async (name: string, clinicInvite?: string) => {
    const { error } = await supabase.rpc('parent_signup_complete', { p_name: name.trim(), p_clinic_invite: clinicInvite ?? null });
    if (error) throw error;
    await markJustSignedUp();
    await supabase.auth.refreshSession().catch(() => {}); // yenilenemezse bir sonraki açılışta sunucuya sorulur
  }, []);

  const cancelSignUp = useCallback(async () => {
    const { error } = await supabase.rpc('signup_cancel');
    if (error) throw error;
    leaveAccount();
    await supabase.auth.signOut({ scope: 'local' });
  }, []);

  // E-posta bağlantısından gelen oturumu kur (akislar.md 30). Güvenlik (denetim 22 Kasım 2026): bağlantıdaki hazır
  // access_token / refresh_token oturum açtırmaz; bağlantıdaki hata açıklaması gösterilmez (sahte uyarı yazdırılamasın).
  const repeated = useRef(createRepeatGuard());
  const handleUrl = useCallback(async (url: string | null, source: LinkSource) => {
    const link = parseAuthLink(url);
    if (!link || !url || repeated.current(url, source)) return;
    clearAuthParams();
    if (link.kind === 'google') { await finishGoogle(link); return; }
    if (link.kind === 'error') return Alert.alert('Bağlantı açılamadı', link.expired ? LINK_EXPIRED : LINK_INVALID);
    if (link.kind === 'invalid') return Alert.alert('Bağlantı açılamadı', LINK_INVALID);
    if (link.kind === 'otp') {
      // Web'de hemen doğrulanmaz: Outlook Safe Links gibi e-posta tarayıcıları bağlantıyı önceden açıp tek kullanımlık
      // anahtarı tüketebilir; kişi "Devam et"e basar. Uygulama açılışı bundan etkilenmez, uygulamada hemen doğrulanır.
      if (Platform.OS === 'web') return setPendingLink(link);
      return verifyLink(link);
    }
    // Eski biçim (PKCE kodu, geçiş süresince): kod yalnız isteğin yapıldığı tarayıcıda / cihazda çözülür.
    const { ok, had } = await allowSwitch();
    if (!ok) return;
    try {
      const { data, error } = await supabase.auth.exchangeCodeForSession(link.code);
      if (error) {
        // E-postanın doğrulandığını bilemeyiz, öyle denmez. Telefonun tarayıcısında açıldıysa istek uygulamadan yapılmış olabilir.
        if (mobileBrowser()) {
          Alert.alert('Bağlantı açılamadı', 'Bu bağlantı isteği yaptığın yerde açılır. İsteği uygulamadan yaptıysan uygulamada aç; olmazsa yeni bağlantı iste.', [
            { text: 'Tamam', style: 'cancel' },
            { text: 'Uygulamada aç', onPress: () => { Linking.openURL(appLinkFor(link)).catch(() => {}); } },
          ]);
        } else {
          Alert.alert('Bağlantı açılamadı', authErrorText(error));
        }
        return;
      }
      // PKCE akışında tür bağlantıda yazmaz
      const isRecovery = link.type === 'recovery' || (data as { redirectType?: string | null }).redirectType === 'recovery';
      if (isRecovery) setRecovery(true);
      // Önceden oturum yoksa kimin hesabına girildiğini göster; tanımıyorsa hemen çıkabilsin. Şifre yenilemede pencere
      // çıkmaz (kullanıcı geri bildirimi 10 Kasım 2026): hesap adresi yeni şifre ekranında yazar, "Geri" oturumu kapatır.
      if (!had && !isRecovery) {
        const email = (await supabase.auth.getSession()).data.session?.user.email;
        if (email) {
          Alert.alert('Giriş yapıldı', `${email} hesabıyla giriş yapıldı.`, [
            { text: 'Bu ben değilim', style: 'destructive', onPress: () => { signOut(); } },
            { text: 'Tamam' },
          ]);
        }
      }
    } catch (e) {
      Alert.alert('Bağlantı açılamadı', authErrorText(e));
    }
  }, [verifyLink, finishGoogle]); // eslint-disable-line react-hooks/exhaustive-deps

  const confirmLink = useCallback(async () => {
    const link = pendingLink;
    if (!link) return;
    setPendingLink(null);
    await verifyLink(link);
  }, [pendingLink, verifyLink]);
  const dismissLink = useCallback(() => setPendingLink(null), []);
  const clearConfirmed = useCallback(() => setConfirmedEmail(null), []);

  // Okuma hata verirse açılış ekranında kalınmaz: bir kez daha denenir, olmazsa giriş ekranı açılır. İnternet yoksa ya da yanıt
  // gecikirse giriş ekranı değil, bağlantı beklenen ekran (sessionOpen.ts); geciken yanıt gelince ekran kendiliğinden değişir
  const stopOpen = useRef(() => {});
  const openSession = useCallback(() => {
    stopOpen.current(); // süren deneme bırakılır: geç gelen yanıtı yeni denemenin ya da çıkışın üstüne yazmaz
    let live = true;
    let next: ReturnType<typeof setTimeout> | undefined;
    const done = () => { clearTimeout(slow); setLoading(false); setReopening(false); };
    const slow = setTimeout(() => { setOffline(true); done(); }, SLOW_OPEN_MS);
    stopOpen.current = () => { live = false; clearTimeout(slow); clearTimeout(next); };
    const read = (again: boolean) => {
      supabase.auth.getSession().then(({ data, error }) => {
        if (!live) return;
        if (data.session) setSession(data.session);
        setOffline(waitingForConnection({ session: data.session, error }));
        done();
      }).catch(() => {
        if (!live) return;
        if (again) next = setTimeout(() => read(false), 700); else { setOffline(false); done(); }
      });
    };
    read(true);
  }, []);
  const retryOpen = useCallback(() => { setReopening(true); openSession(); }, [openSession]);

  useEffect(() => {
    openSession();
    const { data } = supabase.auth.onAuthStateChange((event, s) => {
      setSession(s);
      if (s || event === 'SIGNED_OUT') setOffline(false);
      if (event === 'PASSWORD_RECOVERY') setRecovery(true);
      // Bekleyen davet kodları da silinir: aynı cihazda sonra giren hesap öncekinin kodunu kullanmasın (güvenlik denetimi 22 Kasım 2026)
      if (event === 'SIGNED_OUT') { stopOpen.current(); setLoading(false); setReopening(false); setRecovery(false); setPasswordChange(false); setConfirmedEmail(null); clearPendingClinicInvite(); }
    });
    Linking.getInitialURL().then((url) => handleUrl(url, 'initial'));
    const sub = Linking.addEventListener('url', ({ url }) => handleUrl(url, 'event'));
    return () => {
      stopOpen.current();
      data.subscription.unsubscribe();
      sub.remove();
    };
  }, [handleUrl, openSession]);

  const signIn = useCallback(async (email: string, password: string) => {
    const { data, error } = await enterWithInvite(() => supabase.auth.signInWithPassword({ email: email.trim(), password }), (r) => r.data.user?.id);
    if (error) throw error;
    // Şifre bugünkü kurala uymuyorsa (sızıntı listesi, kısa) girişten sonra bir kez yenileme önerisi (akislar.md 28)
    if ((data as { weakPassword?: unknown } | null)?.weakPassword) {
      setTimeout(() => Alert.alert('Şifren güvenli değil', 'Şifren güvenli değil; yenilemek ister misin?', [
        { text: 'Şimdi değil', style: 'cancel' },
        { text: 'Yenile', onPress: () => setPasswordChange(true) },
      ]), 600);
    }
  }, []);

  // clinicInvite: uzman davet bağlantısı anahtarı ya da kodu; sunucu kayıtta daveti aileye bağlar (akislar.md 10 adım 5)
  const signUp = useCallback(async (email: string, password: string, name: string, clinicInvite?: string) => {
    const { data, error } = await enterWithInvite(() => supabase.auth.signUp({
      email: email.trim(),
      password,
      options: { data: { name: name.trim(), ...(clinicInvite ? { clinic_invite: clinicInvite } : {}) }, emailRedirectTo: authRedirectUrl() },
    }), (r) => (r.data.user?.identities?.length === 0 ? undefined : r.data.user?.id)); // e-posta kayıtlıysa kod o hesaba bağlanmaz
    if (error) throw error;
    // E-posta kayıtlıysa (Google ile açılmış hesap dahil) Supabase hata vermez, kimliksiz kullanıcı döner: gelmeyecek e-posta beklenmesin
    if (data.user && data.user.identities?.length === 0) throw Object.assign(new Error('E-posta kullanımda'), { code: 'user_already_exists' });
    // Kayıttan hemen sonra "Kodun var mı?" ekranı açılır (App.tsx → Main); onaylı e-postada bağlantıyla açılan ilk oturumda
    await markJustSignedUp();
    // E-posta onayı açıkken (önerilen) oturum, hoş geldin e-postasındaki bağlantıyla açılır.
    return { needsConfirmation: !data.session };
  }, []);

  const resendConfirmation = useCallback(async (email: string) => {
    const { error } = await supabase.auth.resend({
      type: 'signup', email: email.trim(), options: { emailRedirectTo: authRedirectUrl() },
    });
    if (error) throw error;
  }, []);

  const sendPasswordReset = useCallback(async (email: string) => {
    const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), { redirectTo: authRedirectUrl() });
    if (error) throw error;
  }, []);

  const updatePassword = useCallback(async (password: string) => {
    const { error } = await supabase.auth.updateUser({ password });
    if (error) throw error;
    const others = await supabase.auth.signOut({ scope: 'others' }).catch((e) => ({ error: e })); // şifre sıfırlanınca öteki cihazlar kapanır (Mercek ile aynı)
    setRecovery(false);
    setPasswordChange(false);
    return !others.error;
  }, []);

  // Şifre değiştir (akislar.md 31): mevcut şifre önce aynı hesaba girişle denetlenir (Supabase'deki "Require current
  // password" ayarı kapalı kalsa da yanlış şifreyle değişmesin), sonra updateUser({ password, current_password }).
  // Sunucu öteki oturumları kapatır ve "Şifren değişti" e-postasını gönderir; eski sunucuda da kapansın diye ayrıca.
  const changePassword = useCallback(async (current: string, password: string) => {
    const email = (await supabase.auth.getSession()).data.session?.user.email;
    if (!email) throw new Error('Oturum bulunamadı. Çıkış yapıp yeniden gir.');
    // Ayrı oturumla: açık oturumun iki adımlı doğrulaması düşmesin (ortak uzman-guvenligi.md §1)
    const probe = probeClient();
    const check = await probe.auth.signInWithPassword({ email, password: current });
    if (check.error) {
      if (check.error.code === 'invalid_credentials' || /invalid login credentials/i.test(check.error.message ?? '')) {
        throw Object.assign(new Error(CURRENT_PASSWORD_WRONG), { code: 'current_password_mismatch' });
      }
      throw check.error;
    }
    const { error } = await supabase.auth.updateUser({ password, current_password: current });
    if (error) { probe.auth.signOut({ scope: 'local' }).catch(() => {}); throw error; }
    const others = await supabase.auth.signOut({ scope: 'others' }).catch((e) => ({ error: e }));
    return !others.error;
  }, []);

  const signOut = useCallback(() => withLogout(async () => {
    stopOpen.current();
    setRecovery(false);
    setPasswordChange(false);
    leaveAccount();
    const pushLeft = await unregisterPush().then(() => false, () => true);
    const { error } = await supabase.auth.signOut().catch(() => ({ error: true }));
    if (error) {
      // Yenileme hatasında SDK çıkış olayını göndermeden dönebilir.
      setSession(null);
      setOffline(false);
      setConfirmedEmail(null);
      clearPendingClinicInvite();
    }
    leaveAccount();
    if (pushLeft) Alert.alert('Bildirimler kapatılamadı', 'Bu hesabın bildirimleri bir süre bu telefona gelmeye devam edebilir. Telefonun Ayarlar › Bildirimler › Leikki bölümünden kapatabilirsin.');
  }).catch(() => {
    Alert.alert('Çıkış tamamlanamadı', 'Lütfen tekrar dene.');
  }), []);

  const signOutLocal = useCallback(async () => {
    setRecovery(false);
    setPasswordChange(false);
    leaveAccount();
    await supabase.auth.signOut({ scope: 'local' });
    leaveAccount();
  }, []);

  return (
    <Ctx.Provider value={{ session, loading, offline, reopening, retryOpen, recovery, passwordChange, cancelPasswordChange: () => setPasswordChange(false), signIn, signUp, signInWithGoogle, signInWithApple, completeSignUp, cancelSignUp, resendConfirmation, sendPasswordReset, updatePassword, signOut, signOutLocal, 
      pendingLink, socialOpening, confirmLink, dismissLink, confirmedEmail, clearConfirmed, changePassword }}>
      {children}
    </Ctx.Provider>
  );
}

export const useAuth = () => {
  const v = useContext(Ctx);
  if (!v) throw new Error('AuthProvider eksik');
  return v;
};
