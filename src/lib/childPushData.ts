// Çocuğa bildirim ayarını sunucudan okuma (önbellekli; Aile › çocuk kartı ve adım / rutin ekranlarındaki sessiz saat uyarısı aynı
// kaydı paylaşır). Hatırlatma sütunları (reminder_cap, reminders_paused_until; ortak öneri 20261219130000_child_reminders.sql)
// sunucuda yoksa eski sütunlarla okunur ve remindersReady = false olur: sınır ve duraklat gizlenir.
import { supabase } from './supabase';
import { fetchCached } from './cached';
import { ChildPush, fromRow } from './childPush';

export const childPushKey = (childId: string) => `child-push:${childId}`;

const BASE = 'enabled, quiet_from, quiet_to, school_quiet';

export async function loadChildPush(childId: string): Promise<ChildPush> {
  const q = (cols: string) => supabase.from('child_push_settings').select(cols).eq('child_id', childId).maybeSingle();
  const full = await q(`${BASE}, reminder_cap, reminders_paused_until`);
  if (!full.error) return fromRow(full.data as any, true);
  // 42703: sütun yok (öneri henüz uygulanmadı)
  if (full.error.code !== '42703' && !/reminder/.test(full.error.message ?? '')) throw full.error;
  const old = await q(BASE);
  if (old.error) throw old.error;
  return fromRow(old.data as any, false);
}

/** Kanca dışı okuma (uyarılar için); kısa süre önce okunduysa önbellekten */
export const fetchChildPush = (childId: string) => fetchCached(childPushKey(childId), () => loadChildPush(childId), 60_000);

/** Bütün çocukların ayarı; birinin ayarı okunamazsa ötekilerinki yine gelir (kardeşin hatası uyarıyı kaldırmasın) */
export async function pushByChild(ids: string[]): Promise<Record<string, ChildPush>> {
  const l = await Promise.all(ids.map((id) => fetchChildPush(id).then((v) => [id, v] as const, () => null)));
  return Object.fromEntries(l.filter((x) => x !== null));
}
