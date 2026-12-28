import { supabase } from './supabase';
import { useAuth } from './auth';
import { useCached } from './cached';
import { useFlag } from '../clientConfig';
import { inputsFrom, type AnswerRow, type RecommendInput } from './recommendCore';

// Kişisel öneriler (kural recommendCore.ts). İki ayrı bayrak, ikisi de yoksa kapalı:
//   personal_steps          hedefler ve günlük düzen yanıtlarıyla adım önerisi ve rutin sırası (bugün zaten okunan yanıtlar)
//   intake_recommendations  buna ek olarak sekiz sıklık yanıtı; sunucu izni denetler, izinsiz yanıtı vermez (child_recommendation_profile)
export const PERSONAL_STEPS = 'personal_steps';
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
  return Object.fromEntries(ids.map((id, i) => [id, inputsFrom((data ?? []) as AnswerRow[], id, often[i])]));
}

// Çocuk kimliği → yanıtlar. Bayrak kapalıysa undefined ve sunucuya istek gitmez.
export function useRecommendInputs(childIds: string[]): Record<string, RecommendInput> | undefined {
  const uid = useAuth().session?.user.id;
  const on = useFlag(PERSONAL_STEPS);
  const often = useFlag('intake_recommendations');
  const ids = [...childIds].sort();
  // Anahtar plan: ile başlar: kurulum ya da tanışma soruları bitince resetPlan bunu da yeniden okutur
  return useCached(on && uid && ids.length ? `plan:rec:${uid}:${often ? 1 : 0}:${ids.join(',')}` : null, () => load(ids, often), { maxAgeMs: 10 * 60e3 }).data;
}
