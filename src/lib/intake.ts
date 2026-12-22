import { supabase } from './supabase';
import { INTAKE_VERSION } from '../data/intake';

// Tanışma yanıtları (ortak/sozlesme/veritabani.md 17): kişi + çocuk + soru başına tek satır; aile/kişi kimliği sunucudan.
// Sağlık sorusu ve sağlık rızası yok (14 Kasım 2026, ortak hukuk_notlari M): consent_version yazılmaz.
export async function saveAnswer(childId: string | null, key: string, values: string[]) {
  const { error } = await supabase.from('intake_answers').upsert(
    { child_id: childId, question_key: key, answer: values, version: INTAKE_VERSION },
    { onConflict: 'user_id,child_id,question_key' },
  );
  if (error) throw new Error(error.message);
}

// Kendi yanıtlarım (geri dönüşte seçili göstermek için)
export async function myAnswers(userId: string, childId: string | null): Promise<Record<string, string[]>> {
  let q = supabase.from('intake_answers').select('question_key, answer').eq('user_id', userId);
  q = childId ? q.eq('child_id', childId) : q.is('child_id', null);
  const { data, error } = await q;
  if (error) return {};
  return Object.fromEntries((data ?? []).map((r: any) => [r.question_key, r.answer as string[]]));
}

// Bellek anahtarı (yalnız bellekte; "Moyo Mercek: G2"): Ben sekmesi her öne gelişte beklemeden eldeki yanıtı gösterir
export const intakeKey = (userId: string) => `intake-status:${userId}`;

// Hangi tanışma soruları yanıtlanmış: aile (child_id boş) ve yanıtı olan çocuklar. Okunamazsa "eksik yok" sayılır.
export async function intakeStatus(userId: string): Promise<{ family: boolean; children: string[] }> {
  const { data, error } = await supabase.from('intake_answers').select('child_id').eq('user_id', userId);
  if (error) return { family: true, children: [] };
  const rows = (data ?? []) as { child_id: string | null }[];
  return { family: rows.some((r) => !r.child_id), children: [...new Set(rows.map((r) => r.child_id).filter((x): x is string => !!x))] };
}

// İlk kurulum bitti mi? Sunucuda alan yoksa (öneri uygulanmadı) bitmiş sayılır: bugünkü akış sürer.
export async function setupDone(userId: string): Promise<boolean> {
  const { data, error } = await supabase.from('profiles').select('setup_completed_at').eq('id', userId).maybeSingle();
  // Alan yok (eski sunucu) ya da profil yok: bitmiş sayılır. Başka hata (ağ): çağıran yeniden dener, bitmiş sayılmaz.
  if (error?.code === '42703' || (!error && !data)) return true;
  if (error) throw new Error(error.message);
  return !!(data as any).setup_completed_at;
}

export async function completeSetup() {
  const { error } = await supabase.rpc('parent_setup_complete');
  if (error) throw new Error(error.message);
}
