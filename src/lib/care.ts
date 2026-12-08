import { useCallback, useEffect, useMemo, useRef } from 'react';
import {
  ClinicLink, CareGoal, CareModule, CareRoutine, PendingInvite, Suggestion, carePlan, listLinks, onSuggestionsChange, pendingInvites, pendingSuggestions, todayLogs,
} from './clinic';
import { todayISO } from '../dates';
import { useFlag } from '../clientConfig';
import { useCached } from './cached';
import { fetchCached, refreshCached, setCached, snapshot } from './cacheCore';

// Uzman ilişkisinin özeti (Ben ve Uzmanım sekmeleri; kullanıcı isteği 28 Ekim 2026, Joon "Me" / "Care"):
// bağlı uzmanlar (çocuk başına paylaşım), bekleyen davetler, bekleyen görev önerileri, aile programının etkin modülleri ve
// bugün uygulandı mı. Hepsi mevcut ortak işlevlerle (akislar.md 10–12, 5.4); sunucuda işlev yoksa boş döner.
export type CareTodo = { linkId: string; childId: string; clinician: string; module: CareModule; doneToday: boolean };
export type Clinician = { clinicId: string; name: string; clinic: string; title: string; verifiedAs?: string; links: ClinicLink[] };
export type CarePlanData = { goals: CareGoal[]; modules: CareModule[]; routines: CareRoutine[] };
export type CareState = { links: ClinicLink[]; invites: PendingInvite[]; suggestions: Suggestion[]; todos: CareTodo[]; plans: Record<string, CarePlanData> };

export const clinicianName = (l: Pick<ClinicLink, 'clinician' | 'clinic'>) => l.clinician || l.clinic || 'Uzman';

// Aynı uzman (klinik) birden çok çocukla paylaşılmış olabilir: uzman başına grupla
export function groupClinicians(links: ClinicLink[]): Clinician[] {
  const map = new Map<string, Clinician>();
  for (const l of links) {
    const c = map.get(l.clinicId) ?? { clinicId: l.clinicId, name: clinicianName(l), clinic: l.clinic, title: l.title, verifiedAs: l.verifiedAs, links: [] };
    c.links.push(l);
    map.set(l.clinicId, c);
  }
  return [...map.values()];
}

// Takip Planı uzaktan ayar bayrağı `care_plan` arkasında (kullanıcı kararı 11 Kasım 2026, lansman odağı ebeveyn eğitimi;
// ortak akislar.md 12.2, admin.md): bayrak yoksa KAPALI. Kapalıyken plan hiç okunmaz: `plans` boş, `todos` boş kalır; böylece
// Ben › Programına devam et, "Bugün n uygulama", Uzmanım › Bugün yapılacaklar'daki program satırları, önerilerdeki davranış
// hedefi etiketi ve Davranış kaydındaki "Hangi davranış hedefiyle ilgili?" kendiliğinden görünmez. Veri ve işlevler durur.
export const CARE_PLAN_FLAG = 'care_plan';

// Önbellek anahtarları (yalnız bellekte; "Moyo Mercek: G2"). Paylaşım listesi ayrıca tutulur: Takip planı ekranı aynı yanıtı kullanır.
export const LINKS_KEY = 'clinic-links';
const baseKey = (familyId: string | null) => `care:${familyId ?? '-'}`;
const planKey = (familyId: string | null) => `care-plan:${familyId ?? '-'}`;

type CareBase = Pick<CareState, 'links' | 'invites' | 'suggestions'>;
type CarePlans = Pick<CareState, 'todos' | 'plans'>;

// Paylaşımlar, davetler ve öneriler tek turda (öneriler paylaşım listesini yeniden okumaz). Hata olursa ilgili parça boş.
async function loadBase(familyId: string | null): Promise<CareBase> {
  const linksP = refreshCached(LINKS_KEY, listLinks).catch(() => [] as ClinicLink[]);
  const [links, invites, suggestions] = await Promise.all([
    linksP,
    pendingInvites().catch(() => [] as PendingInvite[]),
    familyId ? pendingSuggestions(familyId, linksP).catch(() => [] as Suggestion[]) : Promise.resolve([] as Suggestion[]),
  ]);
  return { links, invites, suggestions };
}

// Takip planı parçası (yalnız bayrak açıkken): paylaşımlar için özetin okunmasını bekler; özet o an okunuyorsa aynı istek beklenir,
// değilse 15 saniyeden yeni özet kullanılır (bayrak sonradan gelince özet ikinci kez okunmaz).
async function loadPlans(familyId: string | null): Promise<CarePlans> {
  const k = baseKey(familyId);
  const base = snapshot<CareBase>(k).refreshing ? await refreshCached(k, () => loadBase(familyId)) : await fetchCached(k, () => loadBase(familyId), 15_000);
  const plans = await Promise.all(base.links.filter((l) => l.planReady).map(async (l) => ({ l, p: await carePlan(l.linkId).catch(() => null) })));
  const active = plans.flatMap(({ l, p }) => (p?.modules ?? []).filter((m) => m.status === 'active')
    .map((m) => ({ linkId: l.linkId, childId: l.childId, clinician: clinicianName(l), module: m })));
  const logs = await todayLogs(active.map((a) => a.module.id), todayISO()).catch(() => []);
  const todos = active.map((a) => ({ ...a, doneToday: logs.some((x) => x.moduleId === a.module.id && x.practiced) }));
  const byLink: Record<string, CarePlanData> = {};
  for (const { l, p } of plans) if (p) byLink[l.linkId] = p;
  return { todos, plans: byLink };
}

// Önce eldeki veri, ekran her öne geldiğinde arkada yenileme ("Moyo Mercek: G2"; başka ekranda "Bugün uyguladım" ya da paylaşım
// değişmiş olabilir). Ben, Uzmanım, uzman sayfası ve Davranış kaydı aynı belleği paylaşır: aynı anda tek istek.
// `care` null = henüz hiç okunmadı (yükleniyor). Plan parçası henüz gelmediyse plan ve program satırları boş görünür.
export function useCare(familyId: string | null) {
  const planOn = useFlag(CARE_PLAN_FLAG);
  const base = useCached(baseKey(familyId), () => loadBase(familyId));
  const plan = useCached(planOn ? planKey(familyId) : null, () => loadPlans(familyId));
  const care = useMemo<CareState | null>(() => (base.data === undefined ? null
    : { ...base.data, todos: planOn ? plan.data?.todos ?? [] : [], plans: planOn ? plan.data?.plans ?? {} : {} }), [base.data, plan.data, planOn]);
  const reloadBase = base.reload;
  const reloadPlan = plan.reload;
  const reload = useCallback(async () => { await Promise.all([reloadBase(), planOn ? reloadPlan() : undefined]); }, [reloadBase, reloadPlan, planOn]);
  // Ekran içi iyimser güncelleme (öneri karara bağlandı, "Bugün uyguladım"): parçalar ayrı ayrı belleğe yazılır
  const careRef = useRef(care);
  careRef.current = care;
  const planLoaded = useRef(false);
  planLoaded.current = plan.data !== undefined;
  const setBase = base.set;
  const setPlan = plan.set;
  const setCare = useCallback((v: CareState | null | ((p: CareState | null) => CareState | null)) => {
    const cur = careRef.current;
    const next = typeof v === 'function' ? v(cur) : v;
    if (!next || !cur) return;
    careRef.current = next;
    // Yalnız değişen parça yazılır (yazmak o parçanın süren okumasını geçersiz kılar); plan henüz okunmadıysa boşla doldurulmaz
    if (next.links !== cur.links || next.invites !== cur.invites || next.suggestions !== cur.suggestions) {
      setBase({ links: next.links, invites: next.invites, suggestions: next.suggestions });
    }
    if (planOn && planLoaded.current && (next.todos !== cur.todos || next.plans !== cur.plans)) setPlan({ todos: next.todos, plans: next.plans });
  }, [setBase, setPlan, planOn]);
  // Öneriler başka yerde değişince (uzman gönderdi, eş kabul etti) ekran açıkken de yenilenir (öneriler özet parçasında)
  useEffect(() => (familyId ? onSuggestionsChange(familyId, () => { reloadBase(); }) : undefined), [familyId, reloadBase]);
  return { care, reload, setCare };
}
