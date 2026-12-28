import { supabase } from './supabase';
import { useAuth } from './auth';
import { staleCached, useCached } from './cached';
import { useFlag } from '../clientConfig';
import { inputsFrom, type AnswerRow, type RecommendInput } from './recommendCore';

// Kişisel öneriler (kural recommendCore.ts): hedefler ve günlük düzen yanıtlarıyla adım önerisi ve rutin sırası (Oguz, 28 Aralık 2026).
// Sekiz sıklık yanıtı yalnız `intake_recommendations` açıkken katılır (yoksa kapalı): sunucu izni denetler, izinsiz yanıtı vermez
// (child_recommendation_profile). "Şu an görüştüğü uzman" sorusu hiç okunmaz.
const PLAN_KEY = 'plan:';
export const resetPlan = () => staleCached(PLAN_KEY); // kurulum ya da tanışma soruları bitince yeniden okunur
const KEYS = ['main_goal', 'other_goals', 'reminder_freq', 'task_conflict_freq', 'child_goals', 'child_routine'];

async function load(ids: string[], withOften: boolean): Promise<Record<string, RecommendInput>> {
  const { data, error } = await supabase.from('intake_answers').select('question_key, answer, child_id, updated_at').in('question_key', KEYS);
  if (error) throw new Error(error.message);
  // Sıklık yanıtı okunamazsa öneri hedeflerle sürer
  const often = withOften
    ? await Promise.all(ids.map(async (id) => {
        const r = await supabase.rpc('child_recommendation_profile', { p_child: id });
        const list = (r.data as { often?: unknown } | null)?.often;
        return !r.error && Array.isArray(list) ? list.map(String) : [];
      }))
    : ids.map(() => []);
  const rows = (data ?? []) as AnswerRow[];
  // Henüz çocuk yoksa rutin sırası aile yanıtlarından
  return ids.length ? Object.fromEntries(ids.map((id, i) => [id, inputsFrom(rows, id, often[i])])) : { '': inputsFrom(rows, '') };
}

// Çocuk kimliği → yanıtlar. Okunamadıysa ya da henüz okunmadıysa undefined: öneri bölümü görünmez, rutin sırası olduğu gibi kalır.
export function useRecommendInputs(childIds: string[]): Record<string, RecommendInput> | undefined {
  const uid = useAuth().session?.user.id;
  const often = useFlag('intake_recommendations');
  const ids = [...childIds].sort();
  return useCached(uid ? `${PLAN_KEY}${uid}:${often ? 1 : 0}:${ids.join(',')}` : null, () => load(ids, often), { maxAgeMs: 10 * 60e3 }).data;
}
