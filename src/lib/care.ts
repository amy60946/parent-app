import { useCallback, useEffect, useRef } from 'react';
import {
  ClinicLink, PendingInvite, Suggestion, listLinks, onSuggestionsChange, pendingInvites, pendingSuggestions,
} from './clinic';
import { peekCached, useCached } from './cached';
import { refreshCached, setCached } from './cacheCore';

// Uzman ilişkisinin özeti (Ben ve Uzmanım sekmeleri; kullanıcı isteği 28 Ekim 2026, Joon "Me" / "Care"):
// bağlı uzmanlar (çocuk başına paylaşım), bekleyen davetler, bekleyen görev önerileri. Hepsi mevcut ortak işlevlerle (akislar.md 10–12, 5.4); sunucuda işlev yoksa boş döner.
export type Clinician = { clinicId: string; name: string; clinic: string; title: string; links: ClinicLink[] };
export type CareState = { links: ClinicLink[]; invites: PendingInvite[]; suggestions: Suggestion[] };

export const clinicianName = (l: Pick<ClinicLink, 'clinician' | 'clinic'>) => l.clinician || l.clinic || 'Uzman';

// Aynı uzman (klinik) birden çok çocukla paylaşılmış olabilir: uzman başına grupla
export function groupClinicians(links: ClinicLink[]): Clinician[] {
  const map = new Map<string, Clinician>();
  for (const l of links) {
    const c = map.get(l.clinicId) ?? { clinicId: l.clinicId, name: clinicianName(l), clinic: l.clinic, title: l.title, links: [] };
    c.links.push(l);
    map.set(l.clinicId, c);
  }
  return [...map.values()];
}

// Önbellek anahtarları (yalnız bellekte; "Moyo Mercek: G2").
export const LINKS_KEY = 'clinic-links';
const baseKey = (familyId: string | null) => `care:${familyId ?? '-'}`;

// Paylaşımlar, davetler ve öneriler tek turda (öneriler paylaşım listesini yeniden okumaz). Paylaşımlar okunamazsa bütün okuma
// başarısız sayılır: eldeki özet durur, "uzmanın yok / kayıt yalnız ailede" denmez. Davet ve öneri okunamazsa eldeki parça kalır.
async function loadBase(familyId: string | null): Promise<CareState> {
  const linksP = refreshCached(LINKS_KEY, listLinks);
  const had = peekCached<CareState>(baseKey(familyId));
  const [links, invites, suggestions] = await Promise.all([
    linksP,
    pendingInvites().catch(() => had?.invites ?? ([] as PendingInvite[])),
    familyId ? pendingSuggestions(familyId, linksP).catch(() => had?.suggestions ?? ([] as Suggestion[])) : Promise.resolve([] as Suggestion[]),
  ]);
  return { links, invites, suggestions };
}

// Önce eldeki veri, ekran her öne geldiğinde arkada yenileme ("Moyo Mercek: G2"; paylaşım başka ekranda değişmiş olabilir).
// Ben, Uzmanım, uzman sayfası ve Davranış kaydı aynı belleği paylaşır: aynı anda tek istek. `care` null = henüz hiç okunmadı.
export function useCare(familyId: string | null) {
  const { data, reload, set, error, refreshing } = useCached(baseKey(familyId), () => loadBase(familyId));
  const care = data ?? null;
  // Ekran içi iyimser güncelleme (öneri karara bağlandı)
  const careRef = useRef(care);
  careRef.current = care;
  const setCare = useCallback((v: CareState | null | ((p: CareState | null) => CareState | null)) => {
    const cur = careRef.current;
    const next = typeof v === 'function' ? v(cur) : v;
    if (!next || !cur) return;
    careRef.current = next;
    set(next);
  }, [set]);
  // Öneriler başka yerde değişince (uzman gönderdi, eş kabul etti) ekran açıkken de yenilenir
  useEffect(() => (familyId ? onSuggestionsChange(familyId, () => { reload(); }) : undefined), [familyId, reload]);
  // İlk okuma başarısız: ekran bekleme göstergesinde kalmaz, "Tekrar dene" gösterir
  return { care, reload, setCare, failed: data === undefined && !!error && !refreshing, refreshing };
}
