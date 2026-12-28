import { useCallback, useRef, useSyncExternalStore } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { useAuth } from './auth';
import { EMPTY, Snap, cacheOwner, cachedAge, hasCached, refreshCached, reloadCached, setCached, snapshot, subscribe } from './cacheCore';

export { dropCached, fetchCached, mutateCached, peekCached, prefetch, refreshCached, reloadCached, setCached, staleCached } from './cacheCore';

// Ekran kancası: önce eldeki veri, ekran her öne geldiğinde arkada yenileme ("Moyo Mercek: G2"; kurallar cacheCore.ts).
// `key` null ise (ör. bayrak kapalı, kimlik henüz yok) hiçbir şey okunmaz. `data` undefined = henüz hiç okunmadı (ilk açılış);
// yalnız o durumda yükleniyor göstergesi çizilir, sonraki açılışlarda eldeki veri hemen görünür.
// `maxAgeMs`: veri bundan yeniyse öne gelişte yeniden okunmaz (varsayılan 0: her öne gelişte arkada okunur).
export function useCached<T>(key: string | null, load: () => Promise<T>, o: { maxAgeMs?: number } = {}) {
  const uid = useAuth().session?.user.id ?? null;
  cacheOwner(uid);
  const k = uid ? key : null;
  const loadRef = useRef(load);
  loadRef.current = load;
  const maxAge = o.maxAgeMs ?? 0;

  const sub = useCallback((f: () => void) => (k ? subscribe(k, f) : () => {}), [k]);
  const snap = useSyncExternalStore(sub, () => (k ? snapshot<T>(k) : (EMPTY as Snap<T>)));

  // Yazmadan ya da bildirimden sonra: süren (yazmadan önce başlamış) okumaya katılmaz. Hata fırlatılmaz: eldeki veri durur, `error` dolar
  const reload = useCallback(async () => { if (k) await reloadCached(k, () => loadRef.current()).catch(() => {}); }, [k]);
  const set = useCallback((v: T | ((x: T | undefined) => T)) => {
    if (k) setCached<T>(k, typeof v === 'function' ? (v as (x: T | undefined) => T)(snapshot<T>(k).data) : v);
  }, [k]);

  useFocusEffect(useCallback(() => {
    if (k && (!hasCached(k) || cachedAge(k) >= maxAge)) refreshCached(k, () => loadRef.current()).catch(() => {});
  }, [k, maxAge]));

  return { data: snap.data, loaded: k ? hasCached(k) : false, refreshing: snap.refreshing, error: snap.error, reload, set };
}
