import 'react-native-url-polyfill/auto';
import { AppState } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';
import { logoutStorage } from './logoutStorage';
import { errorFetch } from './appErrors';
import { oneTimeFetch } from './oneTimeFetch';

// Değerler proje kökündeki .env dosyasından gelir (bkz. .env.example).
// Gerçek anahtarları koda veya depoya yazma.
const url = process.env.EXPO_PUBLIC_SUPABASE_URL;
const key = process.env.EXPO_PUBLIC_SUPABASE_KEY;

export const isSupabaseConfigured = !!url && !!key;

if (!isSupabaseConfigured) {
  console.warn('Supabase ayarlı değil: .env içinde EXPO_PUBLIC_SUPABASE_URL ve EXPO_PUBLIC_SUPABASE_KEY tanımla.');
}

const projectUrl = url ?? 'https://ayarlanmadi.supabase.co';
// Supabase'in mevcut oturum adresini koru.
const storageKey = `sb-${new URL(projectUrl).hostname.split('.')[0]}-auth-token`;
export const { storage, withLogout } = logoutStorage(AsyncStorage, storageKey);

export const supabase = createClient(projectUrl, key ?? 'ayarlanmadi', {
  // errorFetch: beklenmeyen sunucu hatası kaydı (bayrak kapalıyken yalnız fetch). oneTimeFetch: e-posta bağlantısı ve Google / Apple
  // dönüşü uygulama öne gelince gider, ağ hatasında yeniden denenir
  global: { fetch: oneTimeFetch(errorFetch, AppState) },
  auth: {
    storage, storageKey,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
    // E-posta bağlantıları PKCE ile (güvenlik denetimi 22 Kasım 2026; Moyo Mercek ile aynı): bağlantıdaki kod yalnız
    // isteği bu cihazda başlatırken saklanan doğrulayıcıyla oturuma çevrilir (lib/auth.tsx handleUrl).
    flowType: 'pkce',
  },
});

// Şifreyi, açık oturuma dokunmadan denetlemek için ayrı istemci (auth.tsx changePassword): bellekte kalır, cihaza yazılmaz. Aynı oturumla
// yeniden girilirse iki adımlı doğrulaması olan hesapta oturum ilk adıma düşer ve şifre değişmez.
export const probeClient = () => createClient(url ?? 'https://ayarlanmadi.supabase.co', key ?? 'ayarlanmadi', {
  global: { fetch: errorFetch }, auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false, storageKey: 'sifre-denetimi' },
});

// Uygulama ön plandayken oturum yenilemesi açık, arka planda kapalı.
AppState.addEventListener('change', (state) => {
  if (state === 'active') supabase.auth.startAutoRefresh();
  else supabase.auth.stopAutoRefresh();
});

// Storage kovası (supabase/migrations içindeki SQL ile oluşturulur)
export const MAIL_BUCKET = 'mail';
