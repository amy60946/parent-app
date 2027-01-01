import { supabase } from './supabase';
import { errorFetch } from './appErrors';
import { AppError } from './errors';
import { Difficulty } from '../theme';
import { categorySkill, skillLabels, toCategory } from '../data/templates';

// Uzman (ClinicApp) paylaşımı: sunucu kuralları ortak/supabase/migrations/20261019000000_clinic.sql
// Uzman yalnızca ebeveynin açık rızasıyla, yalnızca o çocuğun görev ve kayıtlarını okur. Posta ve coin paylaşılmaz.

export type ClinicLink = {
  linkId: string; clinicId: string; childId: string; clinic: string; clinician: string; title: string; consentAt: string;
  // uzman değişimi (akislar.md 11): önceki uzman kayıtları bu uzmana açık mı / açılabilecek kayıt var mı; belge rozeti (14)
  historyShared: boolean; historyAvailable: boolean;
};
import type { RepeatKind } from '../store';

// Öneri, ParentApp "Görev Oluştur" ile aynı alanları taşır (ortak/sozlesme/akislar.md 5.4, 3a)
export type Suggestion = {
  id: string; linkId: string; childId: string; title: string; emoji: string; skill: string; difficulty: Difficulty;
  recurring: boolean; note: string; clinic: string;
  description: string; coins?: number; startDate?: string; repeatKind: RepeatKind; repeatDays: number[];
  endDate?: string; reminder?: string; requiresReview: boolean;
  // Günlük rutin v2 (öneri 20261028200000_routines_v2): aynı routineGroup'lu öneriler tek paket.
  // Sütunlar sunucuda yoksa (select *) boş gelir: öneri tek başına gösterilir.
  routine?: { group: string; title: string; icon?: string; position: number };
  // Takip planı yeniden tasarımı (öneri 20261102100000_plan_redesign; akislar.md 12.1): 'change' = ailede ekli görevin
  // değişikliği (targetTaskId; yeni değerler reminder/repeat*/recurring/endDate; changeRemove = görevi bitir). Sütun yoksa 'new'.
  kind: 'new' | 'change'; targetTaskId?: string; changeRemove: boolean;
};

const fail = (e: { message: string } | null) => { if (e) throw new Error(e.message); };

// Sunucuda henüz olmayan işlev (öneri uygulanmadı): çağıran eski akışa sessizce düşer
export const isMissingRpc = (e: unknown) => {
  const x = e as { code?: string; message?: string } | null;
  return !!x && (x.code === 'PGRST202' || x.code === '42883' || /could not find the function/i.test(x.message ?? ''));
};

export async function listLinks(): Promise<ClinicLink[]> {
  const { data, error } = await supabase.rpc('family_clinic_links');
  fail(error);
  return (data ?? []).map((r: any) => ({
    // Kendi bireysel alanındaki uzman (independent, öneri 20261105090000_workspaces): klinik adı yok, yalnız unvan ve ad (kullanıcı kararı 5 Kasım 2026: ek etiket yok)
    linkId: r.link_id, clinicId: r.clinic_id, childId: r.child_id, clinic: r.independent ? '' : r.clinic, clinician: r.clinician, title: r.title, consentAt: r.consent_at,
    historyShared: !!r.history_shared, historyAvailable: !!r.history_available,
  }));
}

// Aynı uzmanla etkin paylaşım varsa yeni kod gerekmeden başka bir çocuğu da ekle
// Onay metninin sürümü kaydedilir (20261026300000); eski sunucuda 3 argümanlı işlev yoksa 2 argümanla
export async function addChildToClinic(clinicId: string, childId: string): Promise<string | undefined> {
  const r = await supabase.rpc('clinic_share_child', { p_clinic_id: clinicId, p_child_id: childId, p_consent_version: SHARE_CONSENT });
  if (r.error && isMissingRpc(r.error)) {
    const { data, error } = await supabase.rpc('clinic_share_child', { p_clinic_id: clinicId, p_child_id: childId });
    fail(error);
    return data?.link_id;
  }
  fail(r.error);
  return r.data?.link_id;
}

export async function stopSharing(linkId: string) {
  const { error } = await supabase.rpc('revoke_clinic_link', { p_link_id: linkId });
  fail(error);
}

// Uzmanı kaldırma: bütün çocukların paylaşımı tek işlemde biter, ya hepsi ya hiçbiri (ortak 20261227260000). İşlev sunucuda
// yoksa (yalnız PGRST202) tek tek; o yolda her duran paylaşım `stopped` ile bildirilir, yarıda kalırsa ekran hangisinin durduğunu söyler.
export async function stopSharingAll(linkIds: string[], stopped: (linkId: string) => void) {
  const { error } = await supabase.rpc('family_links_revoke', { p_link_ids: linkIds });
  if (error?.code === 'PGRST202') {
    for (const id of linkIds) { await stopSharing(id); stopped(id); }
    return;
  }
  fail(error);
  linkIds.forEach(stopped);
}

// `known`: çağıran paylaşımları zaten okuyorsa (Uzmanım özeti) aynı yanıt kullanılır, ikinci kez okunmaz ("Moyo Mercek: G2").
// Öneriler ve paylaşımlar aynı anda istenir (önce sırayla gidiyordu).
export async function pendingSuggestions(familyId: string, known?: ClinicLink[] | Promise<ClinicLink[]>): Promise<Suggestion[]> {
  const [{ data, error }, links] = await Promise.all([
    supabase.from('clinic_task_suggestions').select('*').eq('family_id', familyId).eq('status', 'pending').order('created_at'),
    known ?? listLinks().catch(() => [] as ClinicLink[]),
  ]);
  fail(error);
  return (data ?? [])
    // Paylaşım durdurulduysa eski öneriler gösterilmez
    .filter((r: any) => links.some((l) => l.linkId === r.link_id))
    .map((r: any) => ({
      // Beceri anahtarı; uzman eski serbest metin yazdıysa kategorinin becerisi
      id: r.id, linkId: r.link_id, childId: r.child_id, title: r.title, emoji: r.emoji, difficulty: r.difficulty,
      skill: r.skill && r.skill in skillLabels ? r.skill : categorySkill[toCategory(r.category)],
      recurring: r.recurring, note: r.note ?? '', clinic: links.find((l) => l.linkId === r.link_id)?.clinician || links.find((l) => l.linkId === r.link_id)?.clinic || 'Uzman',
      description: r.description ?? '', coins: r.coins ?? undefined, startDate: r.start_date ?? undefined,
      repeatKind: (['daily', 'weekly', 'monthly'].includes(r.repeat_kind) ? r.repeat_kind : 'daily') as RepeatKind,
      repeatDays: (r.repeat_days ?? []).map(Number), endDate: r.end_date ?? undefined, reminder: r.reminder ?? undefined,
      requiresReview: r.requires_review !== false,
      routine: r.routine_group ? { group: r.routine_group, title: r.routine_title ?? 'Rutin', icon: r.routine_icon ?? undefined, position: Number(r.routine_position ?? 0) } : undefined,
      kind: (r.kind === 'change' ? 'change' : 'new') as Suggestion['kind'], targetTaskId: r.target_task_id ?? undefined, changeRemove: !!r.change_remove,
    }));
}

// Öneri sayıları ve metni tek yerden (kullanıcı isteği 3 Kasım 2026: Bugün ile Görevler aynı sayıyı göstersin).
// tasks: yeni görev önerileri (rutin paketindeki her görev ayrı sayılır), changes: ekli görevlerde değişiklik önerileri.
export type SuggestionCounts = { tasks: number; changes: number };
export const countSuggestions = (list: Pick<Suggestion, 'kind'>[]): SuggestionCounts => ({
  tasks: list.filter((s) => s.kind === 'new').length,
  changes: list.filter((s) => s.kind === 'change').length,
});
// "4 görev önerisi · 1 değişiklik önerisi" (boşsa '')
export const suggestionsLabel = (c: SuggestionCounts) =>
  [c.tasks ? `${c.tasks} adım önerisi` : '', c.changes ? `${c.changes} değişiklik önerisi` : ''].filter(Boolean).join(' · ');

// Canlı eşitleme: uzman öneri gönderince ya da öneri (bu cihazda, eşte, uzmanda) karara bağlanınca haber verir.
// Tablo Realtime yayınında (migrations/20261021300000…: clinic_links, clinic_task_suggestions, abc_events). Olaylar 300 ms toplanır.
let sugChannelSeq = 0;
export function onSuggestionsChange(familyId: string, fn: () => void): () => void {
  let t: ReturnType<typeof setTimeout> | undefined;
  const ch = supabase
    .channel(`suggestions:${familyId}:${++sugChannelSeq}`)
    .on('postgres_changes', { event: '*', schema: 'public', table: 'clinic_task_suggestions', filter: `family_id=eq.${familyId}` },
      () => { clearTimeout(t); t = setTimeout(fn, 300); })
    .subscribe();
  return () => { clearTimeout(t); supabase.removeChannel(ch); };
}

// Kabul edilen önerinin hangi göreve dönüştüğü (uzman takip eder)
export async function linkSuggestionTask(id: string, taskId: string) {
  const { error } = await supabase.from('clinic_task_suggestions').update({ task_id: taskId }).eq('id', id).eq('status', 'pending');
  fail(error);
}

// Bir öneriye ya da paketin bütün adımlarına karar verildikten sonra BİR KEZ (ortak akislar.md 7.1, Moyo Mercek 4): uzmana tek
// "karar" bildirimi hemen gider. İşlev yoksa (öneri 20261201110000 uygulanmadı) ya da hata olursa sessiz: sunucu ~2 dakikada gönderir.
export function suggestionsDecided() {
  supabase.rpc('family_suggestions_decided').then(() => {}, () => {});
}

// Eklemeden / değiştirmeden hemen önce: öteki ebeveyn bu arada yanıtladıysa adım ikinci kez eklenmez, değişiklik yeniden uygulanmaz
export async function pendingIds(ids: string[]): Promise<Set<string>> {
  const { data, error } = await supabase.from('clinic_task_suggestions').select('id, status').in('id', ids);
  fail(error);
  return new Set((data ?? []).filter((r: any) => r.status === 'pending').map((r: any) => r.id));
}
export const DECIDED = { title: 'Öneri yanıtlanmış', body: 'Bu öneriyi öteki ebeveyn az önce yanıtladı. Rutinler güncelleniyor.' };

export async function decideSuggestion(id: string, accepted: boolean) {
  const { error } = await supabase
    .from('clinic_task_suggestions').update({ status: accepted ? 'accepted' : 'declined', decided_at: new Date().toISOString() })
    .eq('id', id).eq('status', 'pending'); // verilmiş kararın (öteki ebeveyn) üstüne yazılmaz
  fail(error);
}

/* ---------- Uzman daveti (ortak/sozlesme/akislar.md 10–14; öneri 20261026100000_family_invite_links.sql) ---------- */

// Onay metinlerinin sürümleri: metin değişirse sürüm de değişir (hukuk_notlari.md 3B, 3F)
export const SHARE_CONSENT = 'uzman-paylasim-v5';
export const HISTORY_CONSENT = 'uzman-gecis-v2';

export type InviteAgeGroup = 'K' | 'A' | 'B' | 'C';
export type PendingInvite = {
  code: string; clinic: string; clinician: string; title: string;
  childName?: string; childAgeGroup?: InviteAgeGroup;
};

const toInvite = (r: any): PendingInvite => ({
  code: r.code, clinic: r.independent ? '' : r.clinic ?? '', clinician: r.clinician ?? '', title: r.title ?? '', // bireysel alan: yalnız unvan ve ad
  childName: r.child_name ?? undefined, childAgeGroup: ['K', 'A', 'B', 'C'].includes(r.child_age_group) ? r.child_age_group : undefined,
});

// Davet artık kullanılamaz (sunucu reason → hint; 20261026300000 ile accepted / declined / revoked da gelir): bekleyen bağlantı silinir
export const INVITE_FINAL = ['expired', 'used', 'not_found', 'accepted', 'declined', 'revoked'];
export const inviteErrorTitle = (hint?: string) => (hint === 'accepted' ? 'Bu daveti zaten kabul ettin' : 'Davet kullanılamadı');

// Davet hatası: sunucu nedeni (reason → hint) ve açık metni taşır
function inviteError(e: { message: string; hint?: string | null }) {
  return new AppError(e.message || 'Davet bulunamadı. Kodu kontrol et ya da uzmanından yeni davet iste.', e.hint);
}

// Ailenin bağlı ama henüz çocuk paylaşılmamış davetleri. Eski sunucuda boş liste.
export async function pendingInvites(): Promise<PendingInvite[]> {
  const { data, error } = await supabase.rpc('family_pending_invites');
  if (error) { if (isMissingRpc(error)) return []; throw new Error(error.message); }
  return (data ?? []).map(toInvite);
}

// Bağlantı anahtarı (32) ya da 6 haneli kodla daveti bu aileye bağla. Eski sunucuda null (çağıran eski kod akışına düşer).
export async function claimInvite(key: string): Promise<PendingInvite | null> {
  const { data, error } = await supabase.rpc('claim_clinic_invite', { p_key: key });
  if (error) { if (isMissingRpc(error)) return null; throw inviteError(error); }
  if (data?.error) throw inviteError({ message: data.message, hint: data.reason ?? data.hint });
  return toInvite(data);
}

// Bağlantı/kod: daveti bağla, hâlâ bekliyorsa davet ekranı için döndür. Sunucu aynı ailenin daha önce kabul ettiği daveti de
// başarıyla bağlar (bekleyen listede yer almaz): o zaman 'done' — ekran yeniden açılmaz, ebeveyne Uzmanım gösterilir.
export async function openInvite(key: string): Promise<{ kind: 'old' } | { kind: 'pending' | 'done'; invite: PendingInvite }> {
  const invite = await claimInvite(key);
  if (!invite) return { kind: 'old' };
  const pending = (await pendingInvites()).find((i) => i.code === invite.code);
  return pending ? { kind: 'pending', invite: pending } : { kind: 'done', invite };
}

export type NewChild = {
  name: string; age_group?: InviteAgeGroup; birthday?: string; gender?: 'kız' | 'erkek'; avatar?: string; allow_duplicate?: boolean;
};
export type AcceptResult =
  | { ok: true; linkIds: string[]; childIds: string[] }
  | { ok: false; duplicate: { childId: string; name: string; message: string } };

// "Onayla ve paylaş": önerilen çocuk sunucuda oluşur + seçilen çocuklarla paylaşılır (tek çağrı)
export async function acceptInvite(key: string, child: NewChild | null, childIds: string[], shareHistory: boolean): Promise<AcceptResult> {
  const { data, error } = await supabase.rpc('family_accept_invite', {
    p_key: key, p_child: child, p_child_ids: childIds.length ? childIds : null, p_share_history: shareHistory,
    p_consent_version: SHARE_CONSENT, p_history_version: shareHistory ? HISTORY_CONSENT : null,
  });
  if (error) throw inviteError(error);
  if (data?.error === 'duplicate_child') {
    return { ok: false, duplicate: { childId: data.child_id, name: data.name, message: data.message } };
  }
  if (data?.error) throw inviteError({ message: data.message, hint: data.reason ?? data.hint });
  return { ok: true, linkIds: data?.link_ids ?? [], childIds: data?.child_ids ?? [] };
}

export async function declineInvite(key: string) {
  const { error } = await supabase.rpc('family_decline_invite', { p_key: key });
  fail(error);
}

// Daha önce bir uzmanla paylaşılıp durdurulmuş çocuklar: davet ekranındaki "Önceki uzmanın kayıtları" seçeneği yalnız bunlarda görünür
export async function childrenWithPastClinician(): Promise<string[]> {
  const { data, error } = await supabase.from('clinic_links').select('child_id').neq('status', 'active');
  fail(error);
  return [...new Set((data ?? []).map((r: { child_id: string }) => r.child_id))];
}

// Önceki uzman kayıtlarının bu uzmana aktarımı (geri alınabilir rıza)
export async function setHistoryShared(linkId: string, on: boolean) {
  const { error } = await supabase.rpc('clinic_link_history_set', { p_link_id: linkId, p_on: on, p_consent_version: on ? HISTORY_CONSENT : null });
  fail(error);
}

// Kayıttan önce (oturum yok) davet bilgisi: Edge Function invite-info (herkese açık, yalnız bağlantı anahtarıyla)
export type InviteInfo = { status: 'open' | 'used' | 'expired' | 'revoked' | 'not_found' | 'error'; clinic?: string; clinician?: string; title?: string; code?: string };
export async function inviteInfo(token: string): Promise<InviteInfo | null> {
  const url = process.env.EXPO_PUBLIC_SUPABASE_URL;
  const key = process.env.EXPO_PUBLIC_SUPABASE_KEY;
  if (!url || !/^[0-9a-f]{32}$/i.test(token)) return null;
  try {
    const r = await errorFetch(`${url}/functions/v1/invite-info?t=${token.toLowerCase()}`, { headers: key ? { apikey: key } : {} });
    if (!r.ok) return null;
    const j = await r.json();
    return { status: j.status, clinic: j.independent ? undefined : j.clinic, clinician: j.clinician, title: j.title, code: j.code };
  } catch {
    return null;
  }
}
