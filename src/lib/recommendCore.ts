// Kişisel öneriler, saf kural (Oguz, 28 Aralık 2026; ortak durumlar.md P16.1, akislar.md 24.2 ilkeleri; testi tests/recommend.test.mjs).
// Tanışma yanıtlarından her çocuğa hazır rutin sırası ve en çok üç adım önerir. Hiçbiri kendiliğinden eklenmez.
// Birinci kaynak herkeste çalışır; ikincisi yalnız intake_recommendations bayrağı açıkken gelir (lib/recommend.ts).
//
// Konu = ebeveynin söylediği ihtiyaç. İki kaynaktan gelir:
//   1) hedefler ve günlük düzen (hassas değil): child_goals, main_goal, other_goals, child_routine, *_freq
//   2) sekiz sıklık yanıtı (dokuz hassas sorudan; yalnız geçerli izinle, sunucu `often` olarak verir)
// child_therapists (çalıştığı uzmanlar) hiç okunmaz: hangi adımın uygun olduğunu değiştirmez.
import type { TemplateAge } from '../data/templates';
import { trLower } from './trCase.ts';

export type Topic =
  | 'chores' | 'focus' | 'impulses' | 'bedtime' | 'siblings' | 'emotions' | 'relationship' | 'routine' // hedeflerden
  | 'organizing' | 'effort_avoid' | 'waiting' | 'rules_argue' | 'tantrums' | 'feelings' | 'worry' | 'transitions'; // sıklıktan

export type RecommendInput = {
  goals: string[];          // child_goals
  routine?: string | null;  // child_routine
  family: { main_goal?: string | null; other_goals?: string[]; reminder_freq?: string | null; task_conflict_freq?: string | null };
  often: string[];          // çoğu gün ya da her gün görülen konular, sıktan seyreğe (izin yoksa boş)
};

// intake_answers satırları → bir çocuğun girdisi. Aile soruları child_id boş satırlardadır; iki ebeveyn aynı soruyu yanıtladıysa en yenisi geçerli.
export type AnswerRow = { question_key: string; answer: string[]; child_id: string | null; updated_at?: string | null };
export function inputsFrom(rows: AnswerRow[], childId: string, often: string[] = []): RecommendInput {
  const last = (key: string, child: string | null) => rows
    .filter((r) => r.question_key === key && r.child_id === child && Array.isArray(r.answer))
    .sort((a, b) => Date.parse(b.updated_at ?? '') - Date.parse(a.updated_at ?? ''))[0]?.answer ?? [];
  return {
    goals: last('child_goals', childId), routine: last('child_routine', childId)[0] ?? null, often,
    family: {
      main_goal: last('main_goal', null)[0] ?? null, other_goals: last('other_goals', null),
      reminder_freq: last('reminder_freq', null)[0] ?? null, task_conflict_freq: last('task_conflict_freq', null)[0] ?? null,
    },
  };
}

type Rule = { why: string; steps: string[]; themes?: string[] };

// Adımlar görev kataloğundan (taskCatalog.json), elle seçildi; sıra önem sırasıdır, yaşa uymayan atlanır.
export const RULES: Record<Topic, Rule> = {
  chores: { why: 'Hedefin: ev işlerine katılmak', steps: ['gs_home_045', 'gs_focus_057', 'gs_focus_021', 'gs_home_053'], themes: ['chores'] },
  focus: { why: 'Hedefin: odaklanmak', steps: ['gs_focus_061', 'gs_focus_012', 'gs_focus_052', 'gs_focus_011'], themes: ['afterschool'] },
  impulses: { why: 'Hedefin: durup düşünmek', steps: ['gs_relation_047', 'gs_mind_014', 'gs_focus_017'], themes: ['family'] },
  bedtime: { why: 'Hedefin: rahat bir uyku saati', steps: ['gs_focus_058', 'gs_focus_059', 'gs_focus_046', 'gs_focus_056'], themes: ['evening'] },
  siblings: { why: 'Hedefin: kardeşiyle iyi geçinmek', steps: ['gs_relation_041', 'gs_relation_039', 'gs_relation_036'], themes: ['family'] },
  emotions: { why: 'Hedefin: duygularını anlatmak', steps: ['gs_mind_015', 'gs_mind_009', 'gs_mind_010'], themes: ['evening', 'family'] },
  relationship: { why: 'Hedefin: birlikte keyifli zaman', steps: ['gs_relation_008', 'gs_relation_015', 'gs_relation_011'], themes: ['family', 'weekend'] },
  routine: { why: 'Hedefin: oturmuş bir günlük düzen', steps: ['gs_focus_056', 'gs_focus_051', 'gs_focus_050'], themes: ['morning', 'evening'] },
  organizing: { why: 'İşlerini sıraya koymasına yardım eder', steps: ['gs_focus_023', 'gs_focus_043', 'gs_focus_056', 'gs_focus_051'], themes: ['morning', 'afterschool'] },
  effort_avoid: { why: 'Uzun işe küçük bir başlangıç', steps: ['gs_focus_061', 'gs_focus_012', 'gs_focus_011'], themes: ['afterschool'] },
  waiting: { why: 'Sırasını beklemeyi oyunla dener', steps: ['gs_relation_047', 'gs_relation_008', 'gs_focus_017'], themes: ['family'] },
  rules_argue: { why: 'Yanıt vermeden önce durmayı dener', steps: ['gs_mind_014', 'gs_relation_012', 'gs_mind_001'], themes: ['family'] },
  tantrums: { why: 'Kızınca sakinleşmenin bir yolu', steps: ['gs_mind_029', 'gs_relation_019', 'gs_mind_014'], themes: ['evening'] },
  feelings: { why: 'Ne hissettiğini söze döker', steps: ['gs_mind_015', 'gs_mind_009', 'gs_mind_010'], themes: ['family', 'evening'] },
  worry: { why: 'İçi sıkıldığında yapabileceği bir şey', steps: ['gs_mind_001', 'gs_mind_015', 'gs_focus_055', 'gs_mind_013'], themes: ['evening', 'morning'] },
  transitions: { why: 'Bir işten ötekine geçişi kolaylaştırır', steps: ['gs_focus_058', 'gs_focus_053', 'gs_focus_015', 'gs_focus_051'], themes: ['evening', 'morning'] },
};

// Katalogda yaşa uygun görünse de bu öneride verilmeyenler: "oyuncak", yapboz ve sıra bekleme oyunu 11–13 yaşa, 5–10 dakikalık ara
// 7 yaşa, "duygularını konuş" 4–5 yaşa uymuyor
const NOT_FOR: Record<string, readonly string[]> = { gs_home_045: ['C'], gs_focus_012: ['C'], gs_relation_047: ['C'], gs_mind_014: ['A'], gs_mind_015: ['K'] };

const GOAL_TOPICS: Record<string, Topic> = {
  chores: 'chores', focus: 'focus', impulses: 'impulses', bedtime: 'bedtime', siblings: 'siblings', emotions: 'emotions',
};
const FAMILY_TOPICS: Record<string, Topic[]> = {
  motivation: ['chores'], structure: ['routine'], behavior: ['impulses'], executive: ['focus', 'routine'], relationship: ['relationship'], my_stress: ['routine'],
};
const OFTEN = new Set(['every_day', 'most_days']);
const HARD: readonly string[] = ['organizing', 'effort_avoid', 'waiting', 'rules_argue', 'tantrums', 'feelings', 'worry', 'transitions'];

const FAMILY_WEIGHT = 2; // aile genelindeki ana istek; çocuğun hedefi 3, zorluk 2,8'den başlar

// Konu ağırlıkları: ebeveynin o çocuk için seçtiği hedef en ağır, sık görülen zorluk ona yakın, ailenin genel hedefi daha hafif
export function topicWeights(p: RecommendInput): [Topic, number][] {
  const w = new Map<Topic, number>();
  const add = (t: Topic | undefined, n: number) => { if (t) w.set(t, Math.max(w.get(t) ?? 0, n) + (w.has(t) ? 0.5 : 0)); };
  p.goals.forEach((g, i) => add(GOAL_TOPICS[g], 3 - Math.min(i, 3) * 0.25));
  p.often.filter((t) => HARD.includes(t)).forEach((t, i) => add(t as Topic, 2.8 - Math.min(i, 5) * 0.3));
  (FAMILY_TOPICS[p.family.main_goal ?? ''] ?? []).forEach((t) => add(t, FAMILY_WEIGHT));
  if (p.routine && p.routine !== 'yes') add('routine', 1.5);
  if (OFTEN.has(p.family.reminder_freq ?? '') && p.routine !== 'yes') add('routine', 1);
  if (OFTEN.has(p.family.task_conflict_freq ?? '')) add('chores', 1);
  (p.family.other_goals ?? []).forEach((g) => (FAMILY_TOPICS[g] ?? []).forEach((t) => add(t, 1)));
  return [...w].sort((a, b) => b[1] - a[1]);
}

export type CatalogStep = { id: string; title: string; ages: readonly string[] };
export type StepSuggestion = { id: string; topic: Topic; why: string };

// En çok `max` adım. Sıra ağırlığa göre, konu başına önce bir adım. İki ince ayar (28 örnek çocukta kötüleşen durumlar, 28 Aralık 2026):
//   - konunun ilk adımı zaten öneriliyorsa konu karşılanmış sayılır, zayıf ikinci adımıyla yer kaplamaz (uyku hedefi + geçiş zorluğu);
//   - çocuğun tek hedefi varsa ikinci adımı aile genelindeki isteklerden önce gelir.
// Ailede aynı adlı adım varsa önerilmez.
export function suggestSteps(p: RecommendInput, age: TemplateAge | 'all', catalog: CatalogStep[], existing: string[] = [], max = 3): StepSuggestion[] {
  const norm = (s: string) => trLower(s.trim());
  const taken = new Set(existing.map(norm));
  const byId = new Map(catalog.map((c) => [c.id, c]));
  const fits = (k: string) => {
    const c = byId.get(k);
    return !!c && (age === 'all' || (c.ages.includes(age) && !NOT_FOR[k]?.includes(age))) && !taken.has(norm(c.title));
  };
  const weights = topicWeights(p);
  const goals = p.goals.map((g) => GOAL_TOPICS[g]).filter(Boolean);
  const queue = weights.map(([topic, w]) => ({ topic, w, again: false }));
  if (goals.length === 1) queue.push({ topic: goals[0], w: FAMILY_WEIGHT + 0.1, again: true });
  queue.sort((a, b) => b.w - a.w);
  const out: StepSuggestion[] = [];
  const has = (id: string) => out.some((s) => s.id === id);
  const push = (topic: Topic) => {
    const id = RULES[topic].steps.find((k) => fits(k) && !has(k));
    if (id) out.push({ id, topic, why: RULES[topic].why });
  };
  for (const { topic, again } of queue) {
    if (out.length >= max) break;
    const first = RULES[topic].steps.find(fits);
    if (again || (first && !has(first))) push(topic);
  }
  for (const [topic] of weights) { if (out.length >= max) break; push(topic); }
  return out;
}

// Hazır rutin konularının puanı (lib/plan.ts ile aynı yer): konunun ağırlığı ilk temaya tam, sonrakine yarım
export function themeScores(p: RecommendInput): Record<string, number> {
  const s: Record<string, number> = {};
  for (const [t, n] of topicWeights(p)) (RULES[t].themes ?? []).forEach((id, i) => { s[id] = (s[id] ?? 0) + n / (i + 1); });
  // Ebeveynin yazdığı ilk hedefin rutini, hiçbir hedefinin istemediği bir rutinin altına düşmez
  const goals = p.goals.map((g) => GOAL_TOPICS[g]).filter(Boolean);
  const main = goals.length ? RULES[goals[0]].themes?.[0] : undefined;
  if (main) {
    const wanted = new Set(goals.flatMap((g) => RULES[g].themes ?? []));
    const others = Object.keys(s).filter((id) => !wanted.has(id)).map((id) => s[id]);
    s[main] = Math.max(s[main], Math.max(0, ...others) + 0.01);
  }
  return s;
}
