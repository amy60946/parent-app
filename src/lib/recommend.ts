import { supabase } from './supabase';
import { useAuth } from './auth';
import { staleCached, useCached } from './cached';
import { inputsFrom, type AnswerRow, type RecommendInput } from './recommendCore';

// Kişisel öneriler (kural recommendCore.ts): hedefler ve günlük düzen yanıtlarıyla adım önerisi ve rutin sırası (Oguz, 28 Aralık 2026).
const PLAN_KEY = 'plan:';
export const resetPlan = () => staleCached(PLAN_KEY); // kurulum ya da tanışma soruları bitince yeniden okunur
const KEYS = ['main_goal', 'other_goals', 'reminder_freq', 'task_conflict_freq', 'child_goals', 'child_routine'];

async function load(ids: string[]): Promise<Record<string, RecommendInput>> {
  const { data, error } = await supabase.from('intake_answers').select('question_key, answer, child_id, updated_at').in('question_key', KEYS);
  if (error) throw new Error(error.message);
  const rows = (data ?? []) as AnswerRow[];
  // Henüz çocuk yoksa rutin sırası aile yanıtlarından
  return ids.length ? Object.fromEntries(ids.map((id) => [id, inputsFrom(rows, id)])) : { '': inputsFrom(rows, '') };
}

// Çocuk kimliği → yanıtlar. Okunamadıysa ya da henüz okunmadıysa undefined: öneri bölümü görünmez, rutin sırası olduğu gibi kalır.
export function useRecommendInputs(childIds: string[]): Record<string, RecommendInput> | undefined {
  const uid = useAuth().session?.user.id;
  const ids = [...childIds].sort();
  return useCached(uid ? `${PLAN_KEY}${uid}:${ids.join(',')}` : null, () => load(ids), { maxAgeMs: 10 * 60e3 }).data;
}
