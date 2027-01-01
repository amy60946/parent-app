import { Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createInvites, isInviteToken } from './inviteOwner';

// Uzman davet bağlantısı (ortak/sozlesme/akislar.md 10 adım 4–5b): parentapp://davet/<anahtar> ya da https://<alan adı>/d/<anahtar>.
// Anahtar 32 karakterlik bağlantı anahtarı ya da 6 haneli kod. Kayıt/giriş tamamlanana kadar cihazda saklanır.
const KEY = 'pending-clinic-invite';
const listeners = new Set<(key: string) => void>();

export function parseInviteUrl(url: string | null | undefined): string | null {
  if (!url) return null;
  const m = url.match(/(?:^|[/:])(?:davet|d)\/([0-9a-fA-F]{32}|[A-Za-z0-9]{6})(?:[/?#]|$)/);
  if (!m) return null;
  return m[1].length === 32 ? m[1].toLowerCase() : m[1].toUpperCase();
}

export { isInviteToken };

const TAB = 'invite-flow';
const tabStore = () => { try { return (globalThis as { sessionStorage?: Storage }).sessionStorage ?? null; } catch { return null; } };
// Kimin kodu olduğu kuralı lib/inviteOwner.ts'te (saf, testli)
const invites = createInvites(
  {
    get: () => AsyncStorage.getItem(KEY).catch(() => null),
    set: (v) => AsyncStorage.setItem(KEY, v).catch(() => { /* yalnız bu oturumda */ }),
    del: () => AsyncStorage.removeItem(KEY).catch(() => {}),
  },
  {
    get: () => { try { return tabStore()?.getItem(TAB) ?? null; } catch { return null; } },
    set: (v) => { try { tabStore()?.setItem(TAB, v); } catch { /* dönüşte sorulur */ } },
    del: () => { try { tabStore()?.removeItem(TAB); } catch { /* yok say */ } },
  },
);

export async function setPendingClinicInvite(key: string) {
  await invites.fromLink(key);
  listeners.forEach((fn) => fn(key));
}
export const getPendingClinicInvite = invites.peek;
export const clearPendingClinicInvite = invites.clear;
// Kod ekranında yazıldı: bu kişinin süren girişi
export const typedInvite = invites.typed;
// Kod kutusunda yazılıyor (kod girilen her ekran): bekleyen başka kod düşer; düzeltilen kod sonraki açılışta kendiliğinden
// kullanılmasın. Uzman bağlantısı kalır.
export const typingInvite = async (code: string) => {
  const k = await getPendingClinicInvite();
  if (k && !isInviteToken(k) && k !== code) await clearPendingClinicInvite(k);
};
// Karşılama / "Davet kodun var mı?" ekranına dönüldü: sonraki giriş başka birinin olabilir
export const leaveInviteFlow = invites.leave;
export const inviteFlowKey = invites.flowKey;
// Her giriş isteği (şifre, kayıt, Google, Apple) bunun içinden geçer: yazılan kod başarılı girişin hesabına bağlanır
export const enterWithInvite = invites.enter;
export const { socialStart, socialBack, socialEnd } = invites;

// Oturum açıldı: bekleyen kod bu hesaba bağlıysa döner, değilse hesap gösterilerek sorulur; "Kullanma" kodu siler
export const takeInvite = (user: { id: string; email?: string } | undefined, ask = true) => invites.take(user, ask ? (key) => {
  const who = user?.email && !/privaterelay\.appleid\.com$/i.test(user.email) ? `${user.email} hesabıyla` : 'Bu hesapla';
  return new Promise<boolean>((res) => Alert.alert('Davet kodu kullanılsın mı?', `Bu cihazda bekleyen bir davet kodu var: ${key}. ${who} kullanılacak.`,
    [{ text: 'Kullanma', style: 'cancel', onPress: () => res(false) }, { text: 'Kodu kullan', onPress: () => res(true) }]));
} : undefined);

// Uygulama açıkken gelen bağlantı (giriş yapılmışsa hemen bağlanır)
export function onClinicInvite(fn: (key: string) => void) {
  listeners.add(fn);
  return () => { listeners.delete(fn); };
}
