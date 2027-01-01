import { createRetryIds, sendWithId } from './retryId';
import { uuid } from './uuid';
import { notificationResolver } from './notificationResolve';
import { supabase } from './supabase';
import { fail } from './errors';
import { track } from './track';
import { RewardKind, RewardUnit } from '../data/rewardTemplates';
import { fetchAll } from './fetchAll';

// Güneş Taşı ve gerçek ödüller: ortak/supabase/proposed/20261021160000_sun_stones_rewards.sql
// Taş yalnız onaylanan görevden gelir (kolay 1 / orta 2 / zor 3); ödül verilince ya da ebeveyn düşünce azalır.
export type Reward = {
  id: string; title: string; kind: RewardKind; cost: number; unit?: RewardUnit; unitAmount?: number;
  childIds: string[]; // boş: bütün çocuklar
  icon: string; active: boolean;
};
export type RewardInput = Omit<Reward, 'id' | 'active'> & { id?: string };
export type RewardRequest = {
  id: string; childId: string; rewardId?: string; title: string; cost: number; quantity: number; unit?: RewardUnit; amount?: number;
  source: 'child' | 'parent'; status: 'pending' | 'approved' | 'rejected' | 'canceled'; note?: string; createdAt: string;
};
export type StoneMove = { id: number; childId: string; amount: number; reason: 'task' | 'task_undo' | 'reward' | 'penalty' | 'adjust' | 'goal'; note?: string; at: string };

export async function listRewards(familyId: string): Promise<Reward[]> {
  const { data, error } = await supabase.from('rewards').select('*').eq('family_id', familyId).order('created_at');
  fail(error);
  return (data ?? []).filter((r: any) => r.active !== false)
    .map((r: any) => ({
      id: r.id, title: r.title, kind: r.kind ?? 'item', cost: r.cost, unit: r.unit ?? undefined, unitAmount: r.unit_amount ?? undefined,
      childIds: r.child_ids ?? [], icon: r.icon ?? 'gift', active: r.active !== false,
    }))
    .sort((a, b) => a.cost - b.cost);
}

export async function saveReward(familyId: string, r: RewardInput) {
  track(r.id ? 'reward.update' : 'reward.create', { kind: r.kind });
  const row = {
    title: r.title.trim(), kind: r.kind, cost: r.cost, child_ids: r.childIds, icon: r.icon,
    unit: r.kind === 'exchange' ? r.unit : null, unit_amount: r.kind === 'exchange' ? r.unitAmount : null,
  };
  if (!r.id) return fail((await supabase.from('rewards').insert({ ...row, family_id: familyId })).error);
  const { data, error } = await supabase.from('rewards').update(row).eq('id', r.id).select('id');
  fail(error);
  if (!data?.length) throw new Error('Bu ödül artık listede yok; öteki ebeveyn silmiş olabilir.'); // sıfır satır başarı sayılmaz
}

export async function deleteReward(id: string) {
  track('reward.delete');
  const { error } = await supabase.from('rewards').delete().eq('id', id);
  fail(error);
}

// Bir çocuğun bakiyesi okunamazsa ötekilerinki yine gelir; okunamayan sonuçta YOKTUR (ekranda "–", sıfır değil).
export async function balances(childIds: string[]): Promise<Record<string, number>> {
  const out: Record<string, number> = {};
  let problem: unknown;
  await Promise.all(childIds.map(async (id) => {
    const { data, error } = await supabase.rpc('sun_stones_spendable', { p_child_id: id });
    if (error) problem = error;
    else out[id] = Number(data ?? 0);
  }));
  if (problem && !Object.keys(out).length) fail(problem as Parameters<typeof fail>[0]);
  return out;
}

// Sayfa sayfa, eksiksiz okunur: toplamlar ve haftalık ortalama kesik listeden hesaplanmaz (önce son 200 satırdı).
// since: yalnız bu andan sonrası (Ödüller ekranı son haftaları kullanır; "Tümü" yalnız çocuğun hesabında).
export async function history(familyId: string, childId?: string, since?: string): Promise<StoneMove[]> {
  const { data, error } = await fetchAll<any, Parameters<typeof fail>[0]>((from, to) => {
    let q = supabase.from('sun_stone_ledger').select('*').eq('family_id', familyId);
    if (childId) q = q.eq('child_id', childId);
    if (since) q = q.gte('created_at', since);
    return q.order('created_at', { ascending: false }).order('id', { ascending: false }).range(from, to);
  });
  fail(error);
  return (data ?? []).map((r: any) => ({ id: r.id, childId: r.child_id, amount: r.amount, reason: r.reason, note: r.note ?? undefined, at: r.created_at }))
    .sort((a, b) => b.at.localeCompare(a.at));
}

export async function requests(familyId: string): Promise<RewardRequest[]> {
  // Son 100 + bekleyenlerin hepsi (eski bekleyen istek listeden düşmesin)
  const [recent, open] = await Promise.all([
    supabase.from('reward_requests').select('*').eq('family_id', familyId).order('created_at', { ascending: false }).limit(100),
    supabase.from('reward_requests').select('*').eq('family_id', familyId).eq('status', 'pending'),
  ]);
  fail(recent.error);
  fail(open.error);
  const seen = new Set<string>();
  const data = [...(open.data ?? []), ...(recent.data ?? [])].filter((r: any) => (seen.has(r.id) ? false : (seen.add(r.id), true)));
  return data.map((r: any) => ({
    id: r.id, childId: r.child_id, rewardId: r.reward_id ?? undefined, title: r.title, cost: r.cost, quantity: r.quantity ?? 1,
    unit: r.unit ?? undefined, amount: r.amount ?? undefined, source: r.source,
    status: r.status, note: r.note ?? undefined, createdAt: r.created_at,
  })).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

// Ödül zili (ortak akislar.md 32): çocuğun oyundan gönderip ebeveynin henüz karar vermediği istek sayısı.
// Bugün › Ödül düğmesinde zil + sayı; karar verilince, çocuk vazgeçince kalkar. Yalnız sayı okunur (satır gelmez).
export const pendingRewardsKey = (familyId: string) => `reward-pending:${familyId}`;
export async function pendingChildRequests(familyId: string): Promise<number> {
  const { count, error } = await supabase.from('reward_requests').select('id', { count: 'exact', head: true })
    .eq('family_id', familyId).eq('source', 'child').eq('status', 'pending');
  fail(error);
  return count ?? 0;
}

// Bağlantı koparsa ödül verme ve taş düşürme aynı kimlikle yinelenir (retryId.ts)
const retry = createRetryIds(uuid);

// expectedTotal: ekranda gösterilen toplam taş (fiyat × adet). Fiyat bu arada değiştiyse sunucu reddeder (ipucu price_changed,
// details = güncel toplam); eski sunucu alanı tanımıyorsa (PGRST202) alansız yeniden çağrılır.
export async function giveReward(childId: string, rewardId: string, quantity = 1, expectedTotal?: number) {
  track('reward.give', { n: quantity });
  const base = { p_child_id: childId, p_reward_id: rewardId, p_quantity: quantity };
  const full = expectedTotal == null ? base : { ...base, p_expected_cost: expectedTotal };
  let { error } = await sendWithId(retry, `give|${childId}|${rewardId}|${quantity}`, (id) => supabase.rpc('give_reward', { ...full, p_request_id: id }));
  if (error?.code === 'PGRST202') ({ error } = await supabase.rpc('give_reward', full)); // eski sunucu kimliği tanımıyor, istek hiç çalışmadı
  if (error?.code === 'PGRST202' && expectedTotal != null) ({ error } = await supabase.rpc('give_reward', base));
  fail(error);
}

// Fiyat değişti hatasından güncel toplam (yoksa null)
export const changedTotal = (e: unknown): number | null => {
  const x = e as { hint?: string; details?: string } | null;
  if (x?.hint !== 'price_changed') return null;
  const t = String(x.details ?? '').trim();
  if (!/^\d+$/.test(t)) return null;
  const n = Number(t);
  return Number.isSafeInteger(n) ? n : null;
};

export async function deductStones(childId: string, amount: number, note: string) {
  track('stones.deduct', { n: amount, reason: !!note.trim() });
  const penalty = { p_child_id: childId, p_amount: amount, p_note: note.trim() || null };
  let { error } = await sendWithId(retry, `deduct|${childId}|${amount}|${penalty.p_note ?? ''}`, (id) => supabase.rpc('deduct_sun_stones', { ...penalty, p_request_id: id }));
  if (error?.code === 'PGRST202') ({ error } = await supabase.rpc('deduct_sun_stones', penalty));
  fail(error);
}

export async function decideRequest(id: string, approve: boolean, note?: string) {
  const resolve = notificationResolver();
  track('reward.decide', { approve });
  const { error } = await supabase.rpc('decide_reward_request', { p_request_id: id, p_approve: approve, p_note: note?.trim() || null });
  fail(error);
  if (!error) resolve({ kind: 'reward', requestId: id });
}

export const moveLabel: Record<StoneMove['reason'], string> = {
  task: 'Adım onaylandı', task_undo: 'Onay geri alındı', reward: 'Ödül', penalty: 'Güneş Taşı düşüldü', adjust: 'Düzeltme', goal: 'Haftalık hedef',
};

// Bir çocuğun haftalık görev taşı kazancı: son 4 haftanın ortalaması; kayıtlar daha yeniyse ilk kayıttan bu yana geçen haftalara bölünür
export const weeklyEarned = (moves: StoneMove[], childId: string) => {
  const now = Date.now();
  const since = now - 28 * 864e5;
  const mine = moves.filter((m) => m.childId === childId && m.reason === 'task' && new Date(m.at).getTime() >= since);
  if (!mine.length) return 0;
  const first = Math.min(...mine.map((m) => new Date(m.at).getTime()));
  const weeks = Math.min(4, Math.max(1, (now - first) / (7 * 864e5)));
  return Math.round(mine.reduce((a, m) => a + m.amount, 0) / weeks);
};

export const rewardAvailableFor = (r: Reward, childId: string) => !r.childIds.length || r.childIds.includes(childId);

// Ailede etkin ödül var mı (Ben › İlk adımlar: "Bir ödül belirle")
export async function hasRewards(familyId: string): Promise<boolean> {
  const { count, error } = await supabase.from('rewards').select('id', { count: 'exact', head: true })
    .eq('family_id', familyId).eq('active', true);
  return !error && (count ?? 0) > 0;
}
