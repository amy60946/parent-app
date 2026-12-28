import { useMemo } from 'react';
import { supabase } from './supabase';
import { useAuth } from './auth';
import { staleCached, useCached } from './cached';
import { Routine, routinesForAge, themeOf } from '../data/routines';
import { TemplateAge } from '../data/templates';
import { suggestAgeBand } from '../data/ageBands';
import type { Child } from '../store';
import { themeScores, type RecommendInput } from './recommendCore';

// Ailene özel plan (kurulumdaki tanışma yanıtlarından; kullanıcı isteği 28 Ekim 2026): hedeflere uyan hazır rutinler öne çıkar,
// görev önerileri çocukların yaş grubuna göre süzülür. Yanıt yoksa sıra ve süzgeç bugünkü gibi kalır. Sağlık yanıtları kullanılmaz.
// Anahtarlar ortak/sozlesme/durumlar.md P16.
const GOAL_ROUTINES: Record<string, string[]> = {
  motivation: ['morning', 'afterschool', 'chores'],
  structure: ['morning', 'evening', 'afterschool'],
  behavior: ['evening', 'family'],
  executive: ['afterschool', 'morning'],
  relationship: ['family', 'weekend'],
  my_stress: ['chores', 'evening'],
};
const CHILD_GOAL_ROUTINES: Record<string, string[]> = {
  chores: ['chores'], focus: ['afterschool'], impulses: ['evening'], bedtime: ['evening'], siblings: ['family'], emotions: ['evening', 'family'],
};
const KEYS = ['main_goal', 'other_goals', 'child_goals', 'child_routine'];

type Row = { question_key: string; answer: string[] };
const loadRows = async (): Promise<Row[]> => {
  const { data, error } = await supabase.from('intake_answers').select('question_key, answer').in('question_key', KEYS);
  if (error) throw new Error(error.message); // hata saklanmaz, sonraki açılışta yeniden okunur
  return (data ?? []) as Row[];
};
export const resetPlan = () => staleCached('plan:'); // kurulum ya da tanışma soruları bitince yeniden okunur

export function routineScores(rows: Row[]): Record<string, number> {
  const s: Record<string, number> = {};
  const add = (ids: string[] | undefined, w: number) => ids?.forEach((id, i) => { s[id] = (s[id] ?? 0) + Math.max(w - i * 0.5, 0.5); });
  for (const r of rows) {
    for (const v of r.answer ?? []) {
      if (r.question_key === 'main_goal') add(GOAL_ROUTINES[v], 3);
      else if (r.question_key === 'other_goals') add(GOAL_ROUTINES[v], 1);
      else if (r.question_key === 'child_goals') add(CHILD_GOAL_ROUTINES[v], 1);
      else if (r.question_key === 'child_routine' && v !== 'yes') add(['morning', 'evening'], 1);
    }
  }
  return s;
}

// Bütün çocuklar aynı yaş grubundaysa o grup; değilse süzgeç yok
export function familyAge(children: Pick<Child, 'ageBand' | 'birthday'>[]): TemplateAge | 'all' {
  const bands = new Set(children.map((c) => c.ageBand ?? suggestAgeBand(c.birthday)));
  return bands.size === 1 ? ([...bands][0] as TemplateAge) : 'all';
}

// age: rutinlerin yaş sürümü (katalog sürüm 2; konu başına bir rutin). Puan konuya göre (GOAL_ROUTINES konu adlarıdır).
// inputs: kişisel öneriler açıksa çocukların yanıtları (lib/recommend.ts); puan o kuralla, bütün çocuklar toplanarak. Kapalıyken undefined.
export function usePlan(age: TemplateAge | 'all' = 'all', inputs?: Record<string, RecommendInput>) {
  // Hesaba bağlı bellek: çıkışta silinir, başka hesaba kalmaz (cached.ts)
  const uid = useAuth().session?.user.id;
  const { data: rows, error } = useCached(uid ? `plan:${uid}` : null, loadRows, { maxAgeMs: 10 * 60e3 });
  return useMemo(() => {
    const scores: Record<string, number> = inputs ? {} : routineScores(rows ?? []);
    for (const p of Object.values(inputs ?? {})) for (const [k, n] of Object.entries(themeScores(p))) scores[k] = (scores[k] ?? 0) + n;
    const score = (r: Routine) => scores[themeOf(r)] ?? 0;
    const ordered = [...routinesForAge(age)].sort((a, b) => score(b) - score(a)); // eşitlikte katalog sırası (sort kararlı)
    const top = ordered[0] && score(ordered[0]) > 0 ? ordered[0].id : undefined;
    return { routines: ordered, recommended: top, ready: rows !== undefined || !!error };
  }, [rows, error, age, inputs]);
}
