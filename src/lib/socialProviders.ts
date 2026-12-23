import { useEffect, useState } from 'react';
import { Platform } from 'react-native';
import * as AppleAuthentication from 'expo-apple-authentication';
import { serverProviders } from './socialAccount';

// Google ve Apple düğmeleri yalnız sunucuda sağlayıcı açıksa görünür (Supabase › Authentication › Sign In / Providers):
// açılınca yeni sürüm gerekmez. iPhone / iPad'de ikisi birlikte ya da hiç: Google girişi olan iOS uygulamasında e-postayı
// gizleyebilen eşdeğer giriş zorunlu (App Review 4.8; ortak akislar.md 33). Web ve Android'de yalnız Google.
export type Providers = { google: boolean; apple: boolean };
const NONE: Providers = { google: false, apple: false };

let cached: Providers | undefined;
async function load(): Promise<Providers> {
  if (cached) return cached;
  try {
    const r = await fetch(`${(process.env.EXPO_PUBLIC_SUPABASE_URL ?? '').replace(/\/$/, '')}/auth/v1/settings`, {
      headers: { apikey: process.env.EXPO_PUBLIC_SUPABASE_KEY ?? '' },
    });
    if (!r.ok) return NONE;
    const server = serverProviders(await r.json());
    if (!server) return NONE; // görünürlük koşulu sağlanmıyor: saklanmaz, ekran yeniden açılınca tekrar sorulur
    const { google } = server;
    if (Platform.OS !== 'ios') return (cached = { google, apple: false });
    const both = google && server.apple && await AppleAuthentication.isAvailableAsync();
    return (cached = { google: both, apple: both });
  } catch { return NONE; } // ağ yoksa düğme görünmez; ekran yeniden açılınca tekrar sorulur
}

export function useSocialProviders(): Providers {
  const [p, setP] = useState(cached ?? NONE);
  useEffect(() => { let live = true; load().then((v) => { if (live) setP(v); }); return () => { live = false; }; }, []);
  return p;
}
