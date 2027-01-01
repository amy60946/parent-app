import { useMemo } from 'react';
import { Routine, routinesForAge, themeOf } from '../data/routines';
import { TemplateAge } from '../data/templates';
import { suggestAgeBand } from '../data/ageBands';
import type { Child } from '../store';
import { themeScores, type RecommendInput } from './recommendCore';

// Ailene özel plan (kurulumdaki tanışma yanıtlarından; kullanıcı isteği 28 Ekim 2026): hedeflere uyan hazır rutinler öne çıkar,
// adımlar çocukların yaş grubuna göre süzülür. Yanıt yoksa sıra ve süzgeç olduğu gibi kalır. Kural recommendCore.ts, okuma recommend.ts.

// Bütün çocuklar aynı yaş grubundaysa o grup; değilse süzgeç yok
export function familyAge(children: Pick<Child, 'ageBand' | 'birthday'>[]): TemplateAge | 'all' {
  const bands = new Set(children.map((c) => c.ageBand ?? suggestAgeBand(c.birthday)));
  return bands.size === 1 ? ([...bands][0] as TemplateAge) : 'all';
}

// age: rutinlerin yaş sürümü (katalog sürüm 2; konu başına bir rutin). inputs: çocukların yanıtları (useRecommendInputs); puan bütün çocuklar toplanarak.
export function usePlan(age: TemplateAge | 'all' = 'all', inputs?: Record<string, RecommendInput>) {
  return useMemo(() => {
    const scores: Record<string, number> = {};
    for (const p of Object.values(inputs ?? {})) for (const [k, n] of Object.entries(themeScores(p))) scores[k] = (scores[k] ?? 0) + n;
    const score = (r: Routine) => scores[themeOf(r)] ?? 0;
    const ordered = [...routinesForAge(age)].sort((a, b) => score(b) - score(a)); // eşitlikte katalog sırası (sort kararlı)
    const top = ordered[0] && score(ordered[0]) > 0 ? ordered[0].id : undefined;
    return { routines: ordered, recommended: top };
  }, [age, inputs]);
}
