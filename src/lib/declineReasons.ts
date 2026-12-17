import { useEffect } from 'react';
import { supabase } from './supabase';
import { useCached } from './cached';

// Çocuğun oyunda "Yapamam" deyince seçtiği neden (oyun 2 Aralık 2026'dan beri sorar; ortak durumlar.md `completions.decline_reason`).
// Uzman bunu baştan görüyordu, ebeveyn görmüyordu (ortak proposed/20261217100000_game_messages_complete.sql).
export type DeclineReason = 'hard' | 'no_time' | 'did_not_want' | 'other';

// Ebeveynin okuduğu ad (sunucudaki decline_reason_text ile aynı; oyunda çocuk "Zordu", "Vaktim yoktu" … görür)
export const DECLINE_REASON_TEXT: Record<DeclineReason, string> = {
  hard: 'zor geldi',
  no_time: 'vakti yoktu',
  did_not_want: 'istemedi',
  other: 'başka bir neden',
};

export const declineReasonText = (r: string | null | undefined) =>
  r && r in DECLINE_REASON_TEXT ? DECLINE_REASON_TEXT[r as DeclineReason] : null;

// Bir günün "Yapamam" nedenleri: anahtar `<adım>|<çocuk>`. Yalnız o gün "Yapamadı" görünen adım varken okunur
// (store'un tamamlama listesi değişince arkada yenilenir; neden "Yapamam"dan birkaç saniye sonra gelir).
export function useDeclineReasons(familyId: string | null, date: string, hasDeclined: boolean, version: unknown) {
  const key = familyId && hasDeclined ? `declineReasons:${familyId}:${date}` : null;
  const q = useCached<Record<string, DeclineReason>>(key, async () => {
    const { data, error } = await supabase.from('completions')
      .select('task_id, child_id, decline_reason')
      .eq('family_id', familyId!).eq('date', date).eq('status', 'declined')
      .not('decline_reason', 'is', null);
    if (error) throw error;
    const m: Record<string, DeclineReason> = {};
    (data ?? []).forEach((r) => { m[`${r.task_id}|${r.child_id}`] = r.decline_reason as DeclineReason; });
    return m;
  }, { maxAgeMs: 0 });
  const { reload } = q;
  useEffect(() => { if (key) reload(); }, [key, version, reload]);
  return q.data ?? {};
}
