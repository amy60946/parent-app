import { Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Constants from 'expo-constants';
import * as Application from 'expo-application';
import { appError, createRecorder, screenOf, serverClass, serverPlace, type Kind, type Row, type Seen } from './appErrorsCore';

// Uygulama hata kaydı (Oguz'un onayı 25 Aralık 2026; ortak akislar.md 9.1): bozulan ekran, yakalanmamış hata ve beklenmeyen
// sunucu hatası kimliksiz sayaç olarak kendi sunucumuza gider. Bayrak `app_errors` kapalıyken hiçbir şey biriktirilmez ve
// gönderilmez. Kurallar appErrorsCore.ts'te. App.tsx bu dosyayı en başta alır (dinleyiciler erken kurulsun).
const KEY = 'app-errors';
const web = Platform.OS === 'web';
const int = (v: unknown) => { const n = parseInt(String(v ?? ''), 10); return n > 0 ? n : 0; };
const base = {
  version: (web ? null : Application.nativeApplicationVersion) ?? Constants.expoConfig?.version ?? '0.0.0',
  // Web'de yayın günü YYYYAAGG (metro.config.js yazar)
  build: int(web ? process.env.EXPO_PUBLIC_WEB_BUILD : Application.nativeBuildVersion),
  ...(web ? {} : { os: int(Platform.OS === 'android' ? (Platform.constants as { Release?: string }).Release : Platform.Version) }),
};

// Gönderen sonradan bağlanır: supabase.ts bu dosyayı kullanıyor
let send: (rows: Row[]) => Promise<boolean> = async () => false;
export const setErrorSender = (f: typeof send) => { send = f; };
const box = createRecorder({
  store: { read: () => AsyncStorage.getItem(KEY), write: (s) => AsyncStorage.setItem(KEY, s), clear: () => AsyncStorage.removeItem(KEY) },
  send: (rows) => send(rows),
});
export const setErrorsOn = (on: boolean) => { void box.setOn(on); };
export const flushErrors = () => { void box.flush(); };

let route: string | undefined;
export const errorScreen = (name?: string) => { route = name; };

const known = new WeakSet<object>();   // aynı hata nesnesi iki yoldan gelirse bir kez
function add(kind: Kind, e: Seen | null, screen = route): Promise<unknown> {
  if (!e || __DEV__) return Promise.resolve();
  const saved = box.add({ ...base, screen: screenOf(screen), kind, ...e });
  void saved.then(() => box.flush());
  return saved;
}
function addError(kind: Kind, e: unknown, componentStack?: unknown, screen?: string) {
  if (box.off()) return null;
  if (e && typeof e === 'object') { if (known.has(e)) return null; known.add(e); }
  return add(kind, appError(e, componentStack), screen ?? route);
}
export const screenError = (e: unknown, componentStack?: unknown, screen?: string) => { try { void addError('screen', e, componentStack, screen); } catch {} };

// Supabase istemcisinin fetch'i: yanıta dokunmaz, yalnız hatalı yanıtın kopyasındaki koda bakar
export const errorFetch: typeof fetch = async (input, init) => {
  const url = typeof input === 'string' ? input : 'url' in input ? input.url : String(input);
  try {
    const res = await fetch(input, init);
    if (!res.ok && !box.off()) void serverError(url, res.status, res.clone());
    return res;
  } catch (e) {
    // Süre aşımı ya da iptal; bağlantı yokluğu kaydedilmez
    const place = /^(AbortError|TimeoutError)$/.test(String((e as { name?: unknown } | null)?.name)) ? serverPlace(url) : null;
    if (place) void add('server', { cls: 'timeout', place });
    throw e;
  }
};
async function serverError(url: string, status: number, res: Response) {
  try {
    const place = serverPlace(url);
    if (!place) return;
    const screen = route;
    const body = await res.json().catch(() => null);
    const cls = serverClass(status, body, place.startsWith('edge_'));
    if (cls) void add('server', { cls, place }, screen);
  } catch {}
}

type Handler = (e: unknown, fatal?: boolean) => void;
const native = (globalThis as { ErrorUtils?: { getGlobalHandler: () => Handler; setGlobalHandler: (h: Handler) => void } }).ErrorUtils;
if (web && typeof window !== 'undefined') {
  const take = (e: unknown) => { try { if (e) void addError('uncaught', e); } catch {} };
  window.addEventListener('error', (ev) => take(ev.error));
  window.addEventListener('unhandledrejection', (ev) => take(ev.reason));
} else if (native) {
  const before = native.getGlobalHandler();
  native.setGlobalHandler((e, fatal) => {
    let saved: Promise<unknown> | null = null;
    try { saved = addError('uncaught', e); } catch {}
    // Çökmede önceki işleyici uygulamayı kapatır: cihaza yazılsın diye en çok 300 ms beklenir
    if (!fatal || !saved) return before(e, fatal);
    let once = false;
    const go = () => { if (!once) { once = true; before(e, fatal); } };
    void saved.then(go, go);
    setTimeout(go, 300);
  });
}
