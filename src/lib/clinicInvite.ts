import { Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { PendingInviteRecord, inviteIsSure, parseRecord } from './inviteOwner';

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

export const isInviteToken = (key: string) => /^[0-9a-f]{32}$/.test(key);

// Elle yazılan 6 haneli kod aileyi değiştirebilir: yalnız onu yazan kişinin girişinde kendiliğinden kullanılır (kural lib/inviteOwner.ts, testli).
// `flow`: kod bu açılışta yazıldı ve kişi kayıt / giriş ekranlarından çıkmadı.
let flow = false;
const read = async (): Promise<PendingInviteRecord | null> => parseRecord(await AsyncStorage.getItem(KEY).catch(() => null));
const write = (r: PendingInviteRecord) => AsyncStorage.setItem(KEY, JSON.stringify(r)).catch(() => { /* yalnız bu oturumda */ });

export async function setPendingClinicInvite(key: string) {
  flow = false; // bağlantıyla gelen kod yazılmış sayılmaz
  await write({ key });
  listeners.forEach((fn) => fn(key));
}
export const getPendingClinicInvite = async () => (await read())?.key ?? null;
export const clearPendingClinicInvite = () => { flow = false; return AsyncStorage.removeItem(KEY).catch(() => {}); };

// Kod ekranında yazıldı: bu kişinin süren girişi
export async function typedInvite(key: string) { flow = true; await write({ key }); }
// Karşılama / "Davet kodun var mı?" ekranına dönüldü: sonraki giriş başka birinin olabilir
export const leaveInviteFlow = () => { flow = false; };
export const inviteFlowKey = async () => (flow ? getPendingClinicInvite() : null);
// Uygulama arada kapanabilir (e-posta onayı) ya da sayfa yenilenir (web'de Google): kod kimin girişiyse o yazılır
export async function bindInvite(to: { email?: string; social?: boolean }) {
  const r = await read();
  if (r && flow) await write({ key: r.key, email: to.email?.trim().toLowerCase(), socialAt: to.social ? Date.now() : undefined });
}

// Oturum açıldı: bekleyen kod bu hesapla kullanılabilir mi? Emin değilsek hesap gösterilerek sorulur; "Kullanma" kodu siler.
export async function takeInvite(user: { id: string; email?: string } | undefined, ask = true): Promise<string | null> {
  const r = await read();
  if (!r || !user) return null;
  if (isInviteToken(r.key)) return r.key; // uzman bağlantısı: davet ekranında ayrıca onaylanır
  if (!inviteIsSure(r, user, flow, Date.now())) {
    if (!ask) return null;
    const who = user.email && !/privaterelay\.appleid\.com$/i.test(user.email) ? `${user.email} hesabıyla` : 'Bu hesapla';
    const yes = await new Promise<boolean>((res) => Alert.alert('Davet kodu kullanılsın mı?', `Bu cihazda bekleyen bir davet kodu var: ${r.key}. ${who} kullanılacak.`,
      [{ text: 'Kullanma', style: 'cancel', onPress: () => res(false) }, { text: 'Kodu kullan', onPress: () => res(true) }]));
    if (!yes) { await clearPendingClinicInvite(); return null; }
  }
  await write({ key: r.key, uid: user.id });
  return r.key;
}

// Uygulama açıkken gelen bağlantı (giriş yapılmışsa hemen bağlanır)
export function onClinicInvite(fn: (key: string) => void) {
  listeners.add(fn);
  return () => { listeners.delete(fn); };
}
