// Kişisel öneriler (src/lib/recommendCore.ts): en çok üç adım, yaşa uygun, var olan adım önerilmez, izin yoksa sıklık yanıtı etkilemez.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { RULES, inputsFrom, suggestSteps, themeScores, topicWeights } from '../src/lib/recommendCore.ts';
import { SENSITIVE_KEYS } from '../src/lib/intakeConsentRule.ts';

const json = (p) => JSON.parse(readFileSync(new URL(p, import.meta.url)));
const raw = json('../src/data/taskCatalog.json');
const catalog = (Array.isArray(raw) ? raw : Object.values(raw).find(Array.isArray)).map((x) => ({ id: x.key, title: x.title, ages: x.ages }));
const themes = new Set(json('../src/data/routines.json').routines.map((r) => r.theme ?? r.id));
const title = (id) => catalog.find((c) => c.id === id).title;
const base = { goals: [], routine: 'yes', family: {}, often: [] };

test('kuraldaki her adım katalogda, her tema hazır rutinlerde var', () => {
  for (const [topic, r] of Object.entries(RULES)) {
    for (const id of r.steps) assert.ok(catalog.some((c) => c.id === id), `${topic}: ${id}`);
    for (const t of r.themes ?? []) assert.ok(themes.has(t), `${topic}: ${t}`);
  }
});

test('her konu her yaş grubunda en az bir adım verir; adım yaşa uygundur', () => {
  for (const topic of Object.keys(RULES)) for (const age of ['K', 'A', 'B', 'C']) {
    const hard = !['chores', 'focus', 'impulses', 'bedtime', 'siblings', 'emotions', 'relationship', 'routine'].includes(topic);
    const p = hard ? { ...base, often: [topic] } : topic === 'relationship' ? { ...base, family: { main_goal: 'relationship' } }
      : topic === 'routine' ? { ...base, routine: 'struggle' } : { ...base, goals: [topic] };
    const s = suggestSteps(p, age, catalog);
    assert.ok(s.length >= 1 && s.length <= 3, `${topic} ${age}`);
    for (const x of s) assert.ok(catalog.find((c) => c.id === x.id).ages.includes(age), `${topic} ${age} ${x.id}`);
  }
});

test('en çok üç adım, tekrar yok, önce farklı konular', () => {
  const s = suggestSteps({ ...base, goals: ['chores', 'focus', 'bedtime', 'siblings'], often: ['worry'] }, 'B', catalog);
  assert.equal(s.length, 3);
  assert.equal(new Set(s.map((x) => x.id)).size, 3);
  assert.equal(new Set(s.map((x) => x.topic)).size, 3);
});

test('ailede olan adım önerilmez (büyük küçük harf ve boşluk fark etmez)', () => {
  const [first] = suggestSteps({ ...base, goals: ['bedtime'] }, 'B', catalog);
  const next = suggestSteps({ ...base, goals: ['bedtime'] }, 'B', catalog, [` ${title(first.id).toUpperCase()} `, title(first.id)]);
  assert.ok(!next.some((x) => x.id === first.id));
});

test('yaşa uymayan özel durumlar: 11–13 yaşa "oyuncak", 6–7 yaşa uzun ara, 4–5 yaşa duygu konuşması verilmez', () => {
  const all = (p, age) => suggestSteps(p, age, catalog, [], 9).map((x) => x.id);
  assert.ok(!all({ ...base, goals: ['chores'] }, 'C').includes('gs_home_045'));
  assert.ok(!all({ ...base, often: ['rules_argue', 'tantrums'] }, 'A').includes('gs_mind_014'));
  assert.ok(!all({ ...base, goals: ['emotions'], often: ['feelings'] }, 'K').includes('gs_mind_015'));
});

test('hedefle aynı adımı isteyen zorluk, zayıf ikinci adımıyla hedefin yerini almaz', () => {
  const p = { ...base, goals: ['bedtime'], routine: 'struggle', family: { main_goal: 'structure' } };
  assert.deepEqual(suggestSteps({ ...p, often: ['transitions'] }, 'K', catalog).map((x) => x.id), suggestSteps(p, 'K', catalog).map((x) => x.id));
});

test('tek hedefte ikinci adım aile genelindeki istekten önce gelir', () => {
  const s = suggestSteps({ ...base, goals: ['siblings'], family: { main_goal: 'motivation' } }, 'B', catalog);
  assert.deepEqual(s.map((x) => x.topic), ['siblings', 'siblings', 'chores']);
});

test('ilk hedefin rutini, hedeflerde olmayan bir zorluğun rutininden önce gelir', () => {
  const s = themeScores({ ...base, routine: 'struggle', goals: ['siblings', 'bedtime'], often: ['organizing'] });
  assert.equal(Object.entries(s).sort((a, b) => b[1] - a[1])[0][0], 'family');
});

test('yanıt yoksa öneri yok', () => {
  assert.deepEqual(suggestSteps(base, 'B', catalog), []);
  assert.deepEqual(themeScores(base), {});
});

test('sıklık yanıtı satırlardan okunmaz, yalnız sunucunun verdiği listeden gelir; tanınmayan konu etkisizdir', () => {
  const rows = [
    { question_key: 'child_goals', answer: ['chores'], child_id: 'n' },
    ...SENSITIVE_KEYS.map((k) => ({ question_key: k, answer: ['every_day'], child_id: 'n' })),
  ];
  const p = inputsFrom(rows, 'n');
  assert.deepEqual(p.often, []);
  assert.deepEqual(topicWeights(p).map(([t]) => t), ['chores']);
  assert.deepEqual(topicWeights({ ...base, often: ['works_with', 'bilinmeyen'] }), []);
});

test('iki ebeveyn aynı soruyu yanıtladıysa en yenisi; kardeşin yanıtı karışmaz', () => {
  const p = inputsFrom([
    { question_key: 'child_goals', answer: ['focus'], child_id: 'n', updated_at: '2026-12-20T10:00:00Z' },
    { question_key: 'child_goals', answer: ['bedtime'], child_id: 'n', updated_at: '2026-12-21T10:00:00Z' },
    { question_key: 'child_goals', answer: ['siblings'], child_id: 'a', updated_at: '2026-12-22T10:00:00Z' },
    { question_key: 'main_goal', answer: ['structure'], child_id: null, updated_at: '2026-12-20T10:00:00Z' },
  ], 'n');
  assert.deepEqual(p.goals, ['bedtime']);
  assert.equal(p.family.main_goal, 'structure');
});

test('neden satırı kısa, tanı ve hastalık sözü yok', () => {
  for (const r of Object.values(RULES)) {
    assert.ok(r.why.length <= 42, r.why);
    assert.doesNotMatch(r.why, /DEHB|hiperaktif|kaygı bozukluğu|tanı|tedavi|belirti|sorun/i);
  }
});
