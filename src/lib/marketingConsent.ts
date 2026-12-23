import { Platform } from 'react-native';
import { supabase } from './supabase';
import { isMissingRpc } from './clinic';

// Tanıtım e-postası izni (Oguz, 23 Aralık 2026; ortak akislar.md 34, veritabani.md 55). Bildirim tercihlerinden ayrıdır, kapalı başlar.
// Metin sunucudan gelir ve aynen gösterilir: izin, gösterilen metnin sürümüyle kaydedilir. Uygulamada sabit metin tutulmaz.
export type MarketingConsent = { on: boolean; version: string; title: string; body: string };

// null: gösterilmez (bayrak kapalı ve izin yok, ya da sunucuda işlev yok)
const norm = (d: any): MarketingConsent | null =>
  d?.available === true && typeof d.title === 'string' && typeof d.body === 'string' && typeof d.version === 'string'
    ? { on: d.on === true, version: d.version, title: d.title, body: d.body }
    : null;

export async function loadMarketingConsent(): Promise<MarketingConsent | null> {
  const { data, error } = await supabase.rpc('marketing_consent', { p_app: 'parent' });
  if (error) { if (isMissingRpc(error)) return null; throw error; }
  return norm(data);
}

export async function saveMarketingConsent(on: boolean, version: string): Promise<MarketingConsent | null> {
  const { data, error } = await supabase.rpc('marketing_consent_set', { p_app: 'parent', p_on: on, p_version: version, p_platform: Platform.OS });
  if (error) throw error;
  return norm(data);
}
