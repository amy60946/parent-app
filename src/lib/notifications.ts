import { Platform } from 'react-native';
import * as Notifications from 'expo-notifications';
import { isoStamp } from './isoStamp';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { supabase } from './supabase';
import { ASK_MAX, permissionState, pushAskDue } from './pushAsk';

// Bildirimler: satırları sunucu yazar (ortak/supabase/proposed/20261019130000_notifications.sql);
// burada yalnız telefonun Apple (APNs) cihaz anahtarı kaydedilir ve uygulama açıkken gelen bildirim gösterilir.
// Gönderimi Supabase Edge Function push-apns yapar (ortak/supabase/functions/push-apns); Expo hesabı gerekmez.
const TOKEN_KEY = 'push-token';
const OFF_KEY = 'push-off'; // kullanıcı telefona bildirimi kapattıysa '1'

export type AppNotification = {
  id: number; kind: string; title: string; body: string; data: Record<string, any>;
  childId?: string; createdAt: string; readAt?: string;
};

export const toNotification = (r: any): AppNotification => ({
  id: r.id, kind: r.kind, title: r.title, body: r.body ?? '', data: r.data ?? {},
  childId: r.child_id ?? undefined, createdAt: isoStamp(r.created_at), readAt: r.read_at ?? undefined,
});

// Uygulama açıkken de üstte göster
if (Platform.OS !== 'web') {
  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowBanner: true, shouldShowList: true, shouldPlaySound: true, shouldSetBadge: true,
    }),
  });
}

// Android 8+: bildirim bir kanala bağlı olmalı; Android 13+'ta izin penceresi kanal yokken açılmaz. Sunucu (FCM) aynı
// kanal adını gönderir (ortak push işlevi, `default`). iOS ve web'de bir şey yapmaz.
export const ANDROID_CHANNEL = 'default';
export async function ensureAndroidChannel() {
  if (Platform.OS !== 'android') return;
  await Notifications.setNotificationChannelAsync(ANDROID_CHANNEL, {
    name: 'Bildirimler',
    importance: Notifications.AndroidImportance.DEFAULT,
    lightColor: '#6670EE',
  });
}

export async function pushEnabled() {
  return (await AsyncStorage.getItem(OFF_KEY)) !== '1';
}

export type PushPermission = 'granted' | 'denied' | 'undetermined' | 'unavailable';

// Telefonun bildirim izni. Web push henüz desteklenmiyor.
export async function pushPermission(): Promise<PushPermission> {
  if (Platform.OS === 'web') return 'unavailable';
  try {
    const { status, canAskAgain } = await Notifications.getPermissionsAsync();
    return permissionState(status, Platform.OS === 'android' && Number(Platform.Version) >= 33 && canAskAgain);
  } catch { return 'unavailable'; }
}

// Girişten sonra çağrılır: izin verilmişse anahtarı sunucuya kaydeder. Sistem izin penceresini yalnız ask=true açar
// (ön sorudan "Evet" ya da ayarlardan açma); ilk açılışta bağlamsız izin sorulmaz. Hata uygulamayı durdurmaz.
export async function registerForPush(ask = false): Promise<'ok' | 'denied' | 'undetermined' | 'off' | 'unavailable'> {
  if (Platform.OS === 'web') return 'unavailable';
  if (!(await pushEnabled())) return 'off';
  try {
    await ensureAndroidChannel();
    let { status } = await Notifications.getPermissionsAsync();
    if (status !== 'granted' && ask) {
      ({ status } = await Notifications.requestPermissionsAsync());
      // Sistem penceresinde reddedildi: ön soru kendiliğinden yeniden çıkmaz (Android yeniden sorabildiği için "sorulmadı" görünür)
      if (status !== 'granted') await AsyncStorage.setItem(ASK_KEY, `${ASK_MAX}:${Date.now()}`);
    }
    if (status !== 'granted') return !ask && (await pushPermission()) === 'undetermined' ? 'undetermined' : 'denied';
    const { data: token } = await Notifications.getDevicePushTokenAsync();
    if (typeof token !== 'string' || !token) return 'unavailable';
    const { error } = await supabase.rpc('register_push_token', { p_token: token, p_app: 'parent', p_platform: Platform.OS });
    if (error) throw error;
    await AsyncStorage.setItem(TOKEN_KEY, token);
    if (!(await pushEnabled())) { await unregisterPush(); return 'off'; } // kayıt sürerken kapatıldı: son karar geçerli
    return 'ok';
  } catch (e) {
    console.warn('Push kaydı yapılamadı', e);
    return 'unavailable';
  }
}

// Ön soru ("Bir dahaki sefere haber verelim mi?"): izin hiç sorulmadıysa; "Şimdi değil" denince 3 gün sonra bir kez daha.
const ASK_KEY = 'push-ask';
export async function shouldAskPush(): Promise<boolean> {
  if (Platform.OS === 'web' || !(await pushEnabled()) || (await pushPermission()) !== 'undetermined') return false;
  return pushAskDue(await AsyncStorage.getItem(ASK_KEY), Date.now());
}
export async function notePushAsked() {
  const v = await AsyncStorage.getItem(ASK_KEY);
  const n = v ? Number(v.split(':')[0]) || 0 : 0;
  await AsyncStorage.setItem(ASK_KEY, `${n + 1}:${Date.now()}`);
}

// Çıkışta ya da kullanıcı kapatınca: bu telefona artık push gitmez (uygulama içi liste sürer)
export async function unregisterPush() {
  const token = await AsyncStorage.getItem(TOKEN_KEY);
  if (!token) return;
  // Sunucu silmezse anahtar yerelde kalır ve hata yükselir (çağıran kullanıcıya söyler); bir kez yeniden denenir
  let { error } = await supabase.rpc('unregister_push_token', { p_token: token });
  if (error) ({ error } = await supabase.rpc('unregister_push_token', { p_token: token }));
  if (error) throw new Error(error.message);
  await AsyncStorage.removeItem(TOKEN_KEY);
}

export async function setPushEnabled(on: boolean) {
  if (on) {
    await AsyncStorage.removeItem(OFF_KEY);
    const result = await registerForPush(true);
    // iOS'ta izin reddi ayarlardan düzelince kendiliğinden açılsın diye yalnız kayıt yapılamadıysa geri kapatılır
    if (result !== 'ok' && result !== 'off' && (Platform.OS === 'android' || result === 'unavailable')) await AsyncStorage.setItem(OFF_KEY, '1');
    return result;
  }
  await AsyncStorage.setItem(OFF_KEY, '1');
  try { await unregisterPush(); } catch (e) { await AsyncStorage.removeItem(OFF_KEY); throw e; }
  return 'off' as const;
}

export async function setBadge(n: number) {
  if (Platform.OS === 'web') return;
  try { await Notifications.setBadgeCountAsync(n); } catch { /* izin yoksa önemsiz */ }
}

// Android (FCM): veri alanları yalnız metin taşır. Sunucu (ortak push-apns, Android bölümü) bütün veriyi ayrıca `body`
// alanında JSON olarak da gönderir; iç içe değerler JSON metnidir. iOS'taki nesneyle aynı biçime getirilir.
export function pushData(raw: unknown): Record<string, any> {
  const d: Record<string, any> = raw && typeof raw === 'object' ? { ...(raw as Record<string, any>) } : {};
  if (typeof d.body === 'string') {
    try { const b = JSON.parse(d.body); if (b && typeof b === 'object' && !Array.isArray(b)) Object.assign(d, b); } catch { /* düz metin */ }
  }
  for (const [k, v] of Object.entries(d)) {
    if (typeof v === 'string' && /^[[{]/.test(v)) { try { d[k] = JSON.parse(v); } catch { /* düz metin */ } }
  }
  return d;
}

// Bildirime dokununca: data.kind'a göre hangi ekran açılacak
// Görülen dokunuşlar uygulama boyunca tutulur: dinleyici yeniden kurulunca son bildirim ikinci kez açılmasın
const seenTaps = new Set<string>();
export function onNotificationTap(handler: (data: Record<string, any>) => void) {
  if (Platform.OS === 'web') return () => {};
  const seen = seenTaps;
  const handle = (r: Notifications.NotificationResponse | null) => {
    if (!r || seen.has(r.notification.request.identifier)) return;
    seen.add(r.notification.request.identifier);
    handler(pushData(r.notification.request.content.data));
  };
  Notifications.getLastNotificationResponseAsync().then(handle).catch(() => {});
  const sub = Notifications.addNotificationResponseReceivedListener(handle);
  return () => sub.remove();
}

// Son 100 satırdan daha eski bir kopya da telefonda durabilir.
export async function dismissRead(items: AppNotification[], userId: string) {
  if (Platform.OS === 'web') return; // iOS ve Android: okunan bildirimin tepsideki kopyası kalkar
  try {
    const shown = await Notifications.getPresentedNotificationsAsync();
    const copies = shown.map(({ request }) => ({
      id: Number(pushData(request.content.data).notification_id), key: request.identifier,
    })).filter(x => Number.isSafeInteger(x.id) && x.id > 0);
    const known = new Map(items.map(n => [n.id, !!n.readAt]));
    const older = copies.filter(x => !known.has(x.id)).map(x => x.id);
    if (older.length) {
      const { data } = await supabase.from('notifications').select('id,read_at')
        .eq('user_id', userId).eq('app', 'parent').in('id', older);
      data?.forEach(n => known.set(n.id, !!n.read_at));
    }
    await Promise.all(copies.filter(x => known.get(x.id)).map(x => Notifications.dismissNotificationAsync(x.key)));
  } catch { /* Sistem kutusuna erişilemezse sonraki eşitlemede yeniden dene. */ }
}
