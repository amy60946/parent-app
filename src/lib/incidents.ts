import { useCallback } from 'react';
import { supabase } from './supabase';
import { isMissingRpc } from './clinic';
import { peekCached, useCached } from './cached';
import type { IncidentRow } from './incidentForm';

// Davranış olayı bildir (kullanıcı isteği 9 Kasım 2026: rakibin "Target behaviors & reported incidents" aile ekranlarına sadık;
// ortak akislar.md 24, veritabani.md 33, durumlar.md P22, öneri 20261110110000_target_behaviors.sql). Mevcut "Davranış kaydı"
// (abc.ts, abc_events) ile BİRLEŞTİRİLMEDİ. Uzman ClinicApp'te hedef davranış kurar (kayıt türü: sıklık / ABC / süre);
// ebeveyn olayı bildirir, uzmana behavior_incident bildirimi gider. Sunucuda işlev yoksa null: giriş satırları görünmez.

export type LogType = 'frequency' | 'abc' | 'duration';
// logTypes: uzmanın seçtiği kayıt türleri, sabit sırada (23 Kasım 2026, ortak öneri 20261123100000; eski sunucuda yalnız log_type)
// antecedentOptions / consequenceOptions: uzmanın tetikleyici ve sonuç listesi (rapor Aşama 2, 2 Aralık 2026; ortak akislar.md 24 adım 6,
// veritabani.md 48). Doluysa olay formunda çipler + "Diğer" (Diğer seçilince serbest metin); boşsa (ya da eski sunucu) serbest metin.
export type TargetBehavior = {
  id: string; title: string; description: string; strategies: string[]; logType: LogType; logTypes: LogType[];
  antecedentOptions: string[]; consequenceOptions: string[];
};
// Ebeveyne her zaman sunulan seçenek; sunucu listede tutmaz (behavior_choice_of)
export const OTHER_CHOICE = 'Diğer';
const options = (v: unknown) => (Array.isArray(v) ? [...new Set(v.filter((x): x is string => typeof x === 'string' && !!x.trim() && x !== OTHER_CHOICE))].slice(0, 10) : []);
const ORDER: LogType[] = ['frequency', 'abc', 'duration'];
const typesOf = (b: any): LogType[] => {
  const list = Array.isArray(b.log_types) ? b.log_types : [b.log_type];
  const set = ORDER.filter((t) => list.includes(t));
  return set.length ? set : ['frequency'];
};
export type BehaviorLink = { linkId: string; childId: string; childName: string; clinicId: string; behaviors: TargetBehavior[] };
// Çocuğun tepkisi: ebeveynin gözlemi, puan değil (durumlar.md P22)
export const RESPONSES = [
  { value: 1, label: 'Kötü' }, { value: 2, label: 'Zayıf' }, { value: 3, label: 'Orta' }, { value: 4, label: 'İyi' }, { value: 5, label: 'Çok iyi' },
];

export async function familyTargetBehaviors(): Promise<BehaviorLink[] | null> {
  const { data, error } = await supabase.rpc('family_target_behaviors');
  if (error) { if (isMissingRpc(error)) return null; throw new Error(error.message); }
  return ((data ?? []) as any[]).map((l) => ({
    linkId: l.link_id, childId: l.child_id, childName: l.child_name ?? '', clinicId: l.clinic_id,
    behaviors: (l.behaviors ?? []).map((b: any) => ({ id: b.id, title: b.title, description: b.description ?? '',
      strategies: Array.isArray(b.strategies) ? b.strategies.filter((x: unknown) => typeof x === 'string' && x.trim()) : [],
      logType: typesOf(b)[0], logTypes: typesOf(b),
      antecedentOptions: options(b.antecedent_options), consequenceOptions: options(b.consequence_options) })),
  }));
}

export type IncidentInput = {
  linkId: string; behaviorId?: string; occurredAt: string; count?: number; durationMin?: number;
  antecedent?: string; consequence?: string; strategy?: string; response?: number; otherBehavior?: string;
  antecedentChoice?: string; consequenceChoice?: string;
};
export async function reportIncident(v: IncidentInput): Promise<string> {
  // Seçim parametreleri yalnız seçim varsa gider: eski sunucuda seçenek listesi hiç gelmez, çağrı eski imzayla aynı kalır
  const { data, error } = await supabase.rpc('family_incident_report', {
    p_link: v.linkId, p_behavior: v.behaviorId ?? null, p_occurred_at: v.occurredAt, p_count: v.count ?? null,
    p_duration_min: v.durationMin ?? null, p_antecedent: v.antecedent ?? '', p_consequence: v.consequence ?? '',
    p_strategy: v.strategy ?? '', p_response: v.response ?? null, p_other_behavior: v.otherBehavior ?? '',
    ...(v.antecedentChoice ? { p_antecedent_choice: v.antecedentChoice } : {}),
    ...(v.consequenceChoice ? { p_consequence_choice: v.consequenceChoice } : {}),
  });
  if (error) throw new Error(error.message);
  return data as string;
}

// Bildirilen olaylar (son 30 gün, en yeni üstte): aile kendi satırlarını okur ("olay: aile okur"). Davranışın adı kayıttaki addır:
// uzman davranışı sonradan kaldırsa ya da adını değiştirse de geçmiş okunur.
const INCIDENTS_KEY = 'incidents:reported';
export async function loadIncidents(): Promise<IncidentRow[]> {
  const from = new Date(); from.setDate(from.getDate() - 30);
  const { data, error } = await supabase.from('behavior_incidents')
    .select('id, child_id, behavior_id, behavior_title, other_behavior, occurred_at, count, duration_min, antecedent, consequence, antecedent_choice, consequence_choice, strategy, response, reporter_name')
    .gte('occurred_at', from.toISOString()).order('occurred_at', { ascending: false });
  if (error) throw new Error(error.message);
  const side = (choice: unknown, text: unknown) => { const c = String(choice ?? ''), x = String(text ?? '').trim(); return c && c !== OTHER_CHOICE ? [c, x].filter(Boolean).join(', ') : x; };
  return ((data ?? []) as any[]).map((r) => ({
    id: r.id, childId: r.child_id, behaviorId: r.behavior_id ?? null, title: r.behavior_title || r.other_behavior || 'Davranış olayı', occurredAt: r.occurred_at,
    count: r.count ?? null, durationMin: r.duration_min ?? null, before: side(r.antecedent_choice, r.antecedent), after: side(r.consequence_choice, r.consequence),
    strategy: r.strategy ?? '', response: r.response ?? null, reporter: r.reporter_name ?? '',
  }));
}
export const useIncidents = (enabled: boolean) => useCached<IncidentRow[]>(enabled ? INCIDENTS_KEY : null, loadIncidents);
export const knownIncidents = () => new Set((peekCached<IncidentRow[]>(INCIDENTS_KEY) ?? []).map((r) => r.id));

// Yanıtı gelmeyen gönderim sunucuya ulaşmış olabilir: yeniden göndermeden önce aynı çocuk, davranış ve saatteki yeni kayda bakılır.
export async function sentIncident(v: IncidentInput, known: Set<string>): Promise<boolean> {
  const { data, error } = await supabase.from('behavior_incidents').select('id, behavior_id, other_behavior')
    .eq('link_id', v.linkId).eq('occurred_at', v.occurredAt);
  if (error) throw new Error(error.message);
  return ((data ?? []) as any[]).some((r) => !known.has(r.id) && (v.behaviorId ? r.behavior_id === v.behaviorId : !r.behavior_id && r.other_behavior === v.otherBehavior));
}

export function incidentError(e: unknown): string {
  const m = (e as Error | undefined)?.message ?? '';
  if (/link_not_found/.test(m)) return 'Bu çocuğun uzmanla paylaşımı açık değil.';
  if (/behavior_not_found/.test(m)) return 'Uzmanın bu davranışı listeden kaldırmış. Geri dönüp yeniden seç.';
  if (/date_out_of_range/.test(m)) return 'Olay tarihi bugünden ileri ya da 30 günden eski olamaz.';
  if (/count_required/.test(m)) return 'Kaç kez olduğunu yaz.';
  if (/abc_required/.test(m)) return 'Olaydan önce ve sonra ne olduğunu seç ya da yaz.';
  if (/antecedent_choice_invalid|consequence_choice_invalid/.test(m)) return 'Uzmanın seçenekleri değişmiş. Geri dönüp yeniden seç.';
  if (/duration_required/.test(m)) return 'Ne kadar sürdüğünü yaz.';
  if (/behavior_required/.test(m)) return 'Ne olduğunu yaz.';
  return 'Şu an gönderilemedi. İnternet bağlantını kontrol edip tekrar dene.';
}

// Önce eldeki liste, arkada yenileme ("Moyo Mercek: G2", 7 Aralık 2026: olay bildirme ekranı geç açılıyordu; liste her açılışta
// baştan okunuyor, gelene kadar boş ekran dönüyordu). Ben, Uzmanım ve olay ekranı aynı listeyi paylaşır; ekran öne geldikçe arkada
// yenilenir (uygulama Ben sekmesiyle açıldığı için liste olay ekranından önce hazır olur). null = sunucuda yok,
// undefined = henüz hiç okunmadı (yalnız ilk açılışta). İlk okuma başarısızsa boş liste.
const BEHAVIORS_KEY = 'incidents:behaviors';
const DAYS_KEY = 'incidents:days';
export function useTargetBehaviorsState() {
  const { data, error, refreshing, reload } = useCached<BehaviorLink[] | null>(BEHAVIORS_KEY, familyTargetBehaviors);
  const failed = data === undefined && !!error; // okunamadı: "uzmanın davranış eklemedi" denmez
  return { list: failed ? [] : data, refreshing, failed, reload };
}
export const useTargetBehaviors = () => useTargetBehaviorsState().list;
// Olay bildirilebilecek paylaşımlar: uzmanın ebeveyn kaydını açtığı en az bir hedef davranış (yoksa giriş satırı görünmez)
export const reportable = (list: BehaviorLink[] | null | undefined) => (list ?? []).filter((l) => l.behaviors.length > 0);

// "Bugün olmadı" (rapor Aşama 2, 2 Aralık 2026; ortak akislar.md 24 adım 7, veritabani.md 48): ebeveyn, kaydı açık bir hedef
// davranışın o gün hiç olmadığını tek dokunuşla işaretler (bugün ve son 7 gün; geri alınabilir). Uzmanın grafiğinde "kayıt yok" ile
// "olmadı" böylece ayrılır. O gün olay bildirilirse işaret sunucuda kendiliğinden kalkar. Ailenin kaydıdır, ailede kalır.
export type NoneDay = { behaviorId: string; childId: string; day: string };
const isMissingTable = (e: { code?: string; message?: string } | null) =>
  !!e && (e.code === 'PGRST205' || e.code === '42P01' || /could not find the table|does not exist/i.test(e.message ?? ''));

// null = sunucuda tablo yok (öneri uygulanmadı): "Bugün olmadı" görünmez
export async function loadNoneDays(since: string): Promise<NoneDay[] | null> {
  const { data, error } = await supabase.from('behavior_none_days').select('behavior_id, child_id, day').gte('day', since);
  if (error) { if (isMissingTable(error)) return null; throw new Error(error.message); }
  return ((data ?? []) as any[]).filter((r) => r.behavior_id).map((r) => ({ behaviorId: r.behavior_id, childId: r.child_id, day: r.day }));
}

export async function setBehaviorNone(linkId: string, behaviorId: string, day: string, on: boolean): Promise<boolean> {
  const { data, error } = await supabase.rpc('family_behavior_none', { p_link: linkId, p_behavior: behaviorId, p_day: day, p_on: on });
  if (error) throw new Error(error.message);
  return !!data;
}

export function noneError(e: unknown): string {
  const m = (e as Error | undefined)?.message ?? '';
  if (/incident_exists/.test(m)) return 'O gün bu davranış için olay bildirmişsin; o güne "olmadı" yazılamaz.';
  if (/date_out_of_range/.test(m)) return 'Bu gün işaretlenemiyor. Yalnız bugün ve son 7 gün, uzmanın davranışı eklediği günden sonrası işaretlenir.';
  if (/behavior_not_found/.test(m)) return 'Uzmanın bu davranışı listeden kaldırmış.';
  if (/link_not_found/.test(m)) return 'Bu çocuğun uzmanla paylaşımı açık değil.';
  return 'Şu an kaydedilemedi. İnternet bağlantını kontrol edip tekrar dene.';
}

// Ana ekrandaki "Hedef davranışlar" kartı (kullanıcı kararı 2 Aralık 2026: ana ekranda kart, düğme bütün gün): son 7 günün
// işaretleri. 'none' = "olmadı" işareti, 'incident' = o gün olay bildirilmiş (işaret konamaz), yok = kayıt yok.
// Günler cihazın yerel gününe göre (uygulamanın geri kalanı gibi); sunucu Türkiye gününe göre denetler.
export type DayMark = 'none' | 'incident';
export type BehaviorDays = Record<string, Record<string, DayMark>>; // davranış kimliği → gün (YYYY-AA-GG) → işaret
export const NONE_STRIP_DAYS = 7;
const isoDay = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export const stripDays = (today = new Date()) =>
  Array.from({ length: NONE_STRIP_DAYS }, (_, i) => { const d = new Date(today); d.setDate(d.getDate() - (NONE_STRIP_DAYS - 1 - i)); return isoDay(d); });

// null = sunucuda "bugün olmadı" yok: kart görünmez
export async function loadBehaviorDays(): Promise<BehaviorDays | null> {
  const days = stripDays();
  const from = new Date(); from.setDate(from.getDate() - (NONE_STRIP_DAYS - 1)); from.setHours(0, 0, 0, 0);
  // İki okuma birlikte gider (önce sırayla gidiyordu: kart iki istek süresi bekliyordu)
  const [none, { data, error }] = await Promise.all([
    loadNoneDays(days[0]),
    supabase.from('behavior_incidents').select('behavior_id, occurred_at').gte('occurred_at', from.toISOString()),
  ]);
  if (none === null) return null;
  if (error) throw new Error(error.message);
  const out: BehaviorDays = {};
  for (const n of none) (out[n.behaviorId] ??= {})[n.day] = 'none';
  for (const r of (data ?? []) as any[]) if (r.behavior_id) (out[r.behavior_id] ??= {})[isoDay(new Date(r.occurred_at))] = 'incident';
  return out;
}

// Önce eldeki işaretler, ekran öne geldikçe arkada yenileme (olay bildirip dönünce şerit güncel). undefined = henüz hiç okunmadı,
// null = sunucuda yok (ilk okuma başarısızsa da null: kart görünmez).
export function useBehaviorDays(enabled: boolean) {
  const { data, error, reload, set } = useCached<BehaviorDays | null>(enabled ? DAYS_KEY : null, loadBehaviorDays);
  const days = data === undefined && error ? null : data;
  // İşaret koy / kaldır: önce ekranda, sunucu reddederse geri alınır (hata çağırana döner)
  const mark = useCallback(async (linkId: string, behaviorId: string, day: string, on: boolean) => {
    const prev = peekCached<BehaviorDays | null>(DAYS_KEY);
    set((x) => { const next = { ...(x ?? {}) }; const row = { ...(next[behaviorId] ?? {}) }; if (on) row[day] = 'none'; else delete row[day]; next[behaviorId] = row; return next; });
    try { await setBehaviorNone(linkId, behaviorId, day, on); }
    catch (e) { if (prev !== undefined) set(prev); reload(); throw e; }
  }, [reload, set]);
  return { days: enabled ? days : undefined, mark, reload };
}
