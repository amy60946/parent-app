// @ts-nocheck — yalnız deneme derlemesine girer (tests/gezi/cihaz/kur.sh); mağaza sürümünde yoktur.
// Bilgisayardaki kos.cjs ile konuşur: ekrandaki düğmeleri sayar, basar, yazı girer, deneme veritabanını okutur. Böylece web'deki
// akışların aynısı iPhone, iPad ve Android'in içinde de çalışır.
const G: any = globalThis;
const kokler = new Set<any>(); // React ağacının kökleri: geliştirici aracı kancası, React yüklenmeden önce kurulmalı
G.__REACT_DEVTOOLS_GLOBAL_HOOK__ = { isDisabled: false, supportsFiber: true, renderers: new Map(), inject: () => 1, checkDCE() {}, onScheduleFiberRoot() {}, onCommitFiberRoot: (_: number, r: any) => kokler.add(r), onCommitFiberUnmount() {}, onPostCommitFiberRoot() {}, setStrictMode() {} };
const m = new Map<string, string>();
// Uygulama AsyncStorage'a (AS), deneme veritabanı m'ye yazar: başlangıçtan beri hangisi değiştiyse o geçerlidir (silinen de)
const ilk = new Map<string, string>();
const tumDepo = async () => { const a = Object.fromEntries(await AS.multiGet(await AS.getAllKeys())) as Record<string, string | null>, son: Record<string, string> = {};
  for (const k of new Set([...Object.keys(a), ...m.keys()])) { const v = m.has(k) && m.get(k) !== ilk.get(k) ? m.get(k) : a[k]; if (v != null) son[k] = v; } return son; };
G.localStorage = { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => { m.set(k, String(v)); }, removeItem: (k: string) => { m.delete(k); }, clear: () => m.clear(), key: (i: number) => [...m.keys()][i] ?? null, get length() { return m.size; } };
G.__cagrilar = [];
const RN = require('react-native');
const { Alert, Platform, Linking, Pressable, Text, TextInput, Switch, Modal, TouchableOpacity } = RN;
const AS = require('@react-native-async-storage/async-storage').default;
// Google ve Apple'ın kendi pencereleri açılmaz: hazır yanıt verirler, uygulamanın telefona özel yolu yine işler (sunucu sağlayıcıları açık sayılır)
const eskiFetch = G.fetch; G.fetch = (u: any, o: any) => (String(u?.url ?? u).includes('/auth/v1/settings') ? Promise.resolve(new Response(JSON.stringify({ external: { google: true, apple: true }, mailer_autoconfirm: false }), { status: 200, headers: { 'content-type': 'application/json' } })) : eskiFetch(u, o));
require('expo-web-browser').openAuthSessionAsync = async (_: string, geri: string) => ({ type: 'success', url: `${geri}${geri.includes('?') ? '&' : '?'}google=1&code=demo-google-0123456789abcdef` });
const Elma = require('expo-apple-authentication/build/AppleAuthentication'); Elma.isAvailableAsync = async () => Platform.OS === 'ios'; Elma.signInAsync = async () => ({ identityToken: 'demo-apple', authorizationCode: 'demo-kod', fullName: { givenName: 'Deniz', familyName: 'Yılmaz' }, email: null });

const hatalar: string[] = [];
const eski = G.ErrorUtils?.getGlobalHandler?.();
G.ErrorUtils?.setGlobalHandler?.((e: any, olumcul: boolean) => { hatalar.push(String(e?.message ?? e).slice(0, 200)); if (!olumcul) eski?.(e, olumcul); });
const uyarilar: any[] = []; let sonUyari = '';
Alert.alert = (baslik: string, metin?: string, dugme?: any[]) => { sonUyari = [baslik, metin].filter(Boolean).join('\n'); uyarilar.push({ baslik, metin, dugme: dugme?.length ? dugme : [{ text: 'Tamam' }] }); };
Linking.openURL = async (u: string) => { G.__cagrilar.push({ tur: 'baglanti', ad: String(u).slice(0, 120), hata: null }); };

const temiz = (s: string) => (s || '').replace(/[\uE000-\uF8FF]|[\u{F0000}-\u{10FFFF}]/gu, '').replace(/\s+/g, ' ').trim();
const ad = (f: any) => f?.type?.displayName || f?.type?.name || f?.elementType?.displayName || f?.elementType?.name || f?.elementType?.render?.name || f?.elementType?.type?.name || '';
const cocuklar = (f: any) => { const l = []; for (let c = f.child; c; c = c.sibling) l.push(c); return l; };
const kapaliDal = (f: any) => { const p = f.memoizedProps; if (!p || typeof p !== 'object') return false; if (p.activityState === 0 || (p.visible === false && f.elementType !== Modal && 'enabled' in p)) return true; if (f.elementType === Modal && p.visible === false) return true; const s = typeof f.type === 'string' ? RN.StyleSheet.flatten(p.style) : null; return s?.display === 'none'; };
// Üstteki katman: açık pencere varsa sonuncusu, yoksa yığının en üstündeki ekran
function gez(f: any, gor: (f: any) => boolean | void) {
  if (kapaliDal(f)) return; if (gor(f)) return;
  const l = cocuklar(f); const ekran = l.filter((c) => /^(SceneView|ScreenStackItem)$/.test(ad(c)));
  for (const c of l) if (ekran.length < 2 || !ekran.includes(c) || c === ekran[ekran.length - 1]) gez(c, gor);
}
const kok = () => [...kokler].map((r) => r.current).filter(Boolean);
function katman(): any[] { const p: any[] = []; for (const k of kok()) gez(k, (f) => { if (f.elementType === Modal && f.memoizedProps.visible !== false) p.push(f); }); return p.length ? [p[p.length - 1]] : kok(); }
const yazi = (f: any): string => { let s = ''; const git = (x: any) => { if (kapaliDal(x)) return; if (x.tag === 6) { s += x.memoizedProps; return; } for (const c of cocuklar(x)) git(c); if (typeof x.type === 'string' && /Text|Paragraph/.test(x.type) && !(x.return && /Text|Paragraph/.test(String(x.return.type)))) s += '\n'; }; git(f); return s; };
let son: any[] = [];
function dugmeler() {
  son = [];
  if (uyarilar.length) { const u = uyarilar[uyarilar.length - 1]; son = u.dugme.map((d: any) => ({ bas: () => { uyarilar.pop(); d.onPress?.(); }, b: { ad: d.text, yazi: d.text, kapali: false, rol: 'button' } })); return son.map((x) => x.b); }
  for (const k of katman()) gez(k, (f) => {
    const p = f.memoizedProps, t = f.elementType; if (!p || typeof p !== 'object') return;
    if (ad(f) === 'AppleAuthenticationButton' && p.onPress) { son.push({ bas: () => p.onPress(), b: { ad: 'Apple ile devam et', yazi: '', kapali: false, rol: 'button' } }); return; }
    const basilir = t === Pressable || t === TouchableOpacity || (t === Text && p.onPress); if (!basilir && t !== Switch) return;
    if (p.accessible === false && p.tabIndex === -1) return; // satırın kendisi; ekran okuyucu gibi RowTarget'ı görürüz
    if (t === Switch) { son.push({ bas: () => p.onValueChange?.(!p.value), b: { ad: temiz(p.accessibilityLabel ?? ''), yazi: '', kapali: !!p.disabled, rol: 'switch', secili: !!p.value } }); return; }
    if (!p.onPress && !p.onPressIn && !p.disabled) return;
    const y = temiz(yazi(f)); const st = p.accessibilityState ?? {};
    son.push({ bas: () => { const e = { nativeEvent: { pageX: 10, pageY: 10, locationX: 5, locationY: 5 }, stopPropagation() {}, preventDefault() {}, persist() {}, currentTarget: null }; p.onPressIn?.(e); p.onPress?.(e); p.onPressOut?.(e); },
      uzun: () => p.onLongPress?.({ nativeEvent: {} }),
      b: { ad: temiz(p.accessibilityLabel ?? p['aria-label'] ?? '') || y, yazi: y, kapali: !!(p.disabled || st.disabled || p['aria-disabled']), rol: p.accessibilityRole ?? p.role ?? 'button', secili: p['aria-checked'] ?? st.checked ?? p['aria-selected'] ?? st.selected ?? false } });
  });
  return son.map((x) => x.b);
}
let alanlar: any[] = []; // tarih alanı doğrudan doldurulur; sistemin tarih penceresi elle denenir
function alan() { alanlar = []; for (const k of katman()) gez(k, (f) => { const p = f.memoizedProps; if (f.elementType === TextInput) alanlar.push(p); else if (ad(f) === 'DateField') alanlar.push({ placeholder: p.placeholder, accessibilityLabel: p.mode === 'date' ? 'Gün seç' : 'Saat', value: p.value, onChangeText: p.onChange }); }); return alanlar.map((p) => ({ yer: p.placeholder ?? '', ad: temiz(p.accessibilityLabel ?? ''), gizli: !!p.secureTextEntry, cok: !!p.multiline, deger: p.value ?? p.defaultValue ?? '' })); }
const metin = () => { let s = ''; for (const k of kok()) gez(k, (f) => { if (f.tag === 6) s += f.memoizedProps; else if (typeof f.type === 'string' && /Text|Paragraph/.test(f.type) && !(f.return && /Text|Paragraph/.test(String(f.return.type)))) { s += '\n'; } }); for (const u of uyarilar) s += `\n${u.baslik}\n${u.metin ?? ''}\n${u.dugme.map((d: any) => d.text).join('\n')}`; return s; };
const git = (e: string, p: any) => { let n: any; for (const k of kok()) gez(k, (f) => { const x = f.memoizedProps?.navigation; if (!n && x?.navigate) n = x; return !!n; }); if (n) n.navigate(e, p); return !!n; };
// Uzun listeler yalnız görünen satırları çizer: listeyi kaydırıp yeniden bakmak için
const kaydir = (y: number) => { let n = 0; for (const k of katman()) gez(k, (f) => { const s = f.stateNode; if (f.tag === 1 && s?.scrollToOffset) { s.scrollToOffset({ offset: y, animated: false }); n++; } }); return n; };

const emir: Record<string, (a: any) => any> = {
  dugmeler, alan, metin, kaydir, git: ([e, p]) => git(e, p), hatalar: () => hatalar,
  bas: (i) => { const d = son[i]; if (!d) throw new Error('düğme kayboldu'); d.bas(); }, uzun: (i) => son[i].uzun(),
  yazGonder: ([i, v]) => { const a = alanlar[i]; a.onChangeText?.(v); a.onSubmitEditing?.({ nativeEvent: { text: v } }); }, // son harf ve "return" aynı anda: ekran arada yeniden çizilmez
  yaz: ([i, v]) => { alanlar[i].onChangeText?.(v); if (!alanlar[i].onChangeText) alanlar[i].onChange?.({ nativeEvent: { text: v } }); }, bitir: (i) => { alanlar[i].onBlur?.({ nativeEvent: {} }); alanlar[i].onSubmitEditing?.({ nativeEvent: { text: alanlar[i].value } }); },
  depo: () => Object.fromEntries(m), tumDepo, koy: async ([k, v]) => { m.set(k, v); ilk.set(k, v); await AS.setItem(k, v); }, cagrilar: () => G.__cagrilar, kes: (v) => { G.__kes = v; }, sonUyari: () => sonUyari,
};
export const cihaz = `${Platform.OS === 'ios' ? (Platform.isPad ? 'ipad' : 'iphone') : 'android'}`;
// Bilgisayar yanıt verirse deneme verisiyle, vermezse (elle bakış) depo.json ile açılır
export function baglan(hazir: Record<string, string>, basla: () => void) {
  let acildi = false; const ac = async (d: Record<string, string>, temizle: boolean) => { if (acildi) return; acildi = true; for (const [k, v] of Object.entries(d)) m.set(k, v); if (temizle) { await AS.clear().catch(() => {}); await AS.multiSet(Object.entries(d)).catch(() => {}); for (const [k, v] of Object.entries(d)) ilk.set(k, v); } basla(); };
  const s = new WebSocket(`ws://127.0.0.1:${{ iphone: 8799, ipad: 8798, android: 8797 }[cihaz]}`); s.onopen = () => s.send(JSON.stringify({ merhaba: cihaz })); s.onerror = () => ac(hazir, false); setTimeout(() => ac(hazir, false), 4000);
  s.onmessage = async (e) => { const { n, is, a } = JSON.parse(String(e.data)); let r: any = { n }; try { r.v = is === 'ac' ? await ac(a, true) : await emir[is](a); } catch (x: any) { r.h = String(x?.message ?? x); } s.send(JSON.stringify(r)); };
}
