import { Platform } from 'react-native';
import * as Notifications from 'expo-notifications';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ANDROID_CHANNEL, ensureAndroidChannel } from './notifications';
import { supabase } from './supabase';
import { isMissingRpc } from './clinic';
import { genitive } from './tr';
import { refreshCached, currentOwner } from './cacheCore';

// Seans planlama, ebeveyn tarafı (ortak/sozlesme/akislar.md 20 ParentApp 1–9; öneri 20261105100000_sessions.sql, durumlar.md P18).
// Uzmanım › <uzman> › Randevular. Sunucuda işlev yoksa (öneri uygulanmadı) null: bölüm görünmez.

export type SessionStatus = 'planned' | 'done' | 'no_show' | 'late_cancel' | 'cancelled' | 'postponed' | 'offered';
export type Session = {
  id: string; linkId: string; childId: string; child: string; clinician: string; clinic: string;
  startsAt: string; durationMin: number; kind: string; kindLabel: string; mode: 'in_person' | 'online' | 'home' | string;
  room: string | null; location: string | null; status: SessionStatus;
  familyResponse: 'ok' | 'unavailable' | null; familyNote: string | null; bookedBy: 'clinic' | 'family' | null;
  offerExpiresAt: string | null; series: boolean; reminders: number[];
  fee: number | null; // uzmanın yazdığı seans ücreti, TL (ortak akislar.md 27.1; eski sunucuda alan yok → null)
  // akislar.md 20.1 (yeni sunucu): kim iptal etti, uzmanın aileye notu, son değişiklik önerisi
  changeable: boolean; cancelledBy: 'clinic' | 'family' | null;
  clinicianNote: string | null; clinicianNoteAt: string | null; request: ChangeRequest | null;
};

const toRequest = (q: any): ChangeRequest | null => (!q || !q.id ? null : {
  id: q.id, status: q.status, options: Array.isArray(q.options) ? q.options.map((o: any) => ({ date: o.date, part: o.part ?? undefined, time: o.time ?? undefined })) : [],
  note: q.note ?? null, createdAt: q.created_at, expiresAt: q.expires_at,
  answerNote: q.answer_note ?? null, answeredAt: q.answered_at ?? null, newStartsAt: q.new_starts_at ?? null,
});
export type Slot = { startsAt: string; durationMin: number };

// Seans değişikliği (ortak akislar.md 20.1; öneri 20261201100000_session_changes.sql; kullanıcının 30 Kasım listesi Moyo Ebeveyn 5, 5.a, 5.a.i).
// Sunucuda işlevler yoksa family_sessions eski biçimde döner (changeable false) ve eski "Uygun değil" akışı kalır.
export type DayPart = 'morning' | 'afternoon' | 'evening';
export type ChangeOption = { date: string; part?: DayPart; time?: string };
export type ChangeStatus = 'pending' | 'accepted' | 'rescheduled' | 'kept' | 'cancelled' | 'withdrawn' | 'expired' | 'superseded';
export type ChangeRequest = {
  id: string; status: ChangeStatus; options: ChangeOption[]; note: string | null; createdAt: string; expiresAt: string;
  answerNote: string | null; answeredAt: string | null; newStartsAt: string | null;
};
export const PART_LABEL: Record<DayPart, string> = { morning: 'Sabah', afternoon: 'Öğleden sonra', evening: 'Akşam' };

const toSession = (r: any): Session => ({
  id: r.id, linkId: r.link_id, childId: r.child_id, child: r.child ?? '', clinician: r.clinician ?? '', clinic: r.clinic ?? '',
  startsAt: r.starts_at, durationMin: r.duration_min ?? 45, kind: r.kind ?? 'individual', kindLabel: r.kind_label ?? 'Seans',
  mode: r.mode ?? 'in_person', room: r.room ?? null, location: r.location ?? null, status: r.status,
  familyResponse: r.family_response ?? null, familyNote: r.family_note ?? null, bookedBy: r.booked_by ?? null,
  offerExpiresAt: r.offer_expires_at ?? null, series: !!r.series, reminders: Array.isArray(r.reminders) ? r.reminders : [1440, 120],
  fee: r.fee == null || r.fee === '' || !Number.isFinite(Number(r.fee)) ? null : Number(r.fee),
  changeable: r != null && typeof r === 'object' && ('request' in r || 'cancelled_by' in r),
  cancelledBy: r.cancelled_by ?? null, clinicianNote: r.clinician_note ?? null, clinicianNoteAt: r.clinician_note_at ?? null,
  request: toRequest(r.request),
});

export async function familySessions(): Promise<Session[] | null> {
  const { data, error } = await supabase.rpc('family_sessions');
  if (error) { if (isMissingRpc(error)) return null; throw new Error(error.message); }
  return ((data as any[]) ?? []).map(toSession);
}

// Randevular tek önbellekte ("Moyo Mercek: G2"): Uzmanım › Randevular, bildirimden açılan uzman sayfası ve cihazdaki hatırlatmalar
// aynı yanıtı kullanır, aynı anda tek istek gider. Her okumadan sonra cihazdaki hatırlatmalar yeniden kurulur.
export const SESSIONS_KEY = 'family-sessions';
// Hesap değişirse (çıkış / başka hesap) geç dönen yanıtla eski hesabın hatırlatması kurulmaz
export const readSessions = () => {
  const who = currentOwner();
  return familySessions().then((l) => { if (currentOwner() === who) syncSessionReminders(l); return l; });
};
export const refreshSessions = () => refreshCached(SESSIONS_KEY, readSessions);

export async function respondSession(id: string, response: 'ok' | 'unavailable', note?: string) {
  const { error } = await supabase.rpc('family_session_respond', { p_id: id, p_response: response, p_note: note ?? null });
  if (error) throw new Error(error.message);
}

// Yeni gün / saat önerisi: en çok 3 farklı gün, her birinde günün bölümü ya da tam saat (akislar.md 20.1 adım 1)
export async function requestSessionChange(id: string, options: ChangeOption[], note?: string): Promise<{ id: string; expiresAt: string }> {
  const { data, error } = await supabase.rpc('family_session_change_request', { p_id: id, p_options: options, p_note: note ?? null });
  if (error) throw new Error(error.message);
  return { id: (data as any)?.id, expiresAt: (data as any)?.expires_at };
}

export async function withdrawSessionChange(requestId: string) {
  const { error } = await supabase.rpc('family_session_change_withdraw', { p_request: requestId });
  if (error) throw new Error(error.message);
}

// Doğrudan iptal: seans başlamadan önce her zaman; uzmana hemen bildirim (akislar.md 20.1 adım 2)
export async function cancelSessionByFamily(id: string, note?: string) {
  const { error } = await supabase.rpc('family_session_cancel', { p_id: id, p_note: note ?? null });
  if (error) throw new Error(error.message);
}

export async function respondOffer(id: string, accept: boolean): Promise<string> {
  const { data, error } = await supabase.rpc('family_offer_respond', { p_id: id, p_accept: accept });
  if (error) throw new Error(error.message);
  return data as string;
}

export async function bookingSlots(linkId: string): Promise<Slot[]> {
  const { data, error } = await supabase.rpc('family_booking_slots', { p_link_id: linkId });
  if (error) { if (isMissingRpc(error)) return []; throw new Error(error.message); }
  return ((data as any[]) ?? []).map((s) => ({ startsAt: s.starts_at, durationMin: s.duration_min ?? 45 }));
}

export async function bookSlot(linkId: string, startsAt: string): Promise<string> {
  const { data, error } = await supabase.rpc('family_book_slot', { p_link_id: linkId, p_starts_at: startsAt });
  if (error) throw new Error(error.message);
  return data as string;
}

// Sunucu hata kodu iletide (durumlar.md P18 "Hatalar")
export function sessionError(e: unknown): string {
  const m = (e as Error | undefined)?.message ?? '';
  if (m.includes('slot_not_available')) return 'Bu saat az önce doldu. Başka bir saat seç.';
  if (m.includes('too_many_bookings')) return 'En çok 2 randevu alabilirsin. Önce yaklaşan randevunu bekle ya da uzmanınla konuş.';
  if (m.includes('offer_expired')) return 'Bu teklifin süresi doldu.';
  if (m.includes('offer_not_found') || m.includes('session_not_found')) return 'Bu randevu artık yok.';
  if (m.includes('session_closed')) return 'Bu randevu için artık yanıt verilemiyor.';
  if (m.includes('link_not_active')) return 'Bu uzmanla paylaşım kapalı.';
  if (m.includes('request_too_late')) return 'Seansa 3 saatten az kaldı; yeni saat önerilemez. İstersen randevuyu iptal edebilirsin.';
  if (m.includes('request_pending')) return 'Bu randevu için uzmanında bekleyen bir önerin var. Yenisini göndermeden önce onu geri al.';
  if (m.includes('too_many_requests')) return 'Bu randevu için son 24 saatte 3 öneri gönderdin. Biraz sonra tekrar dene ya da uzmanınla konuş.';
  if (m.includes('bad_options')) return 'Seçtiğin günlerden biri uygun değil: önümüzdeki 60 gün içinde, birbirinden farklı günler olmalı; tam saat en az 3 saat sonrası olmalı.';
  if (m.includes('request_not_pending') || m.includes('request_not_found')) return 'Bu öneri artık beklemiyor.';
  return 'Şu an kaydedilemedi. İnternet bağlantını kontrol edip tekrar dene.';
}

/* ---------- Gösterim ---------- */
const DAYS = ['Pazar', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi'];
const MONTHS = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
const pad = (n: number) => String(n).padStart(2, '0');
export const hhmm = (iso: string) => { const d = new Date(iso); return `${pad(d.getHours())}:${pad(d.getMinutes())}`; };
const sameDay = (a: Date, b: Date) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
export function dayLabel(iso: string, now = new Date()) {
  const d = new Date(iso);
  const tomorrow = new Date(now); tomorrow.setDate(now.getDate() + 1);
  if (sameDay(d, now)) return 'Bugün';
  if (sameDay(d, tomorrow)) return 'Yarın';
  return `${d.getDate()} ${MONTHS[d.getMonth()]} ${DAYS[d.getDay()]}`;
}
export const whenLabel = (iso: string) => `${dayLabel(iso)} · ${hhmm(iso)}`;
const SHORT_DAYS = ['Paz', 'Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt'];
// "2026-12-08" → "Pzt 8 Aralık" (yerel gün; saat dilimi kaymasın diye öğlen)
export const shortDate = (date: string) => { const d = new Date(`${date}T12:00:00`); return `${SHORT_DAYS[d.getDay()]} ${d.getDate()} ${MONTHS[d.getMonth()]}`; };
export const optionLabel = (o: ChangeOption) => `${shortDate(o.date)}, ${o.time ?? (o.part ? PART_LABEL[o.part].toLocaleLowerCase('tr-TR') : '')}`;
// Seans ücreti (akislar.md 27.1 adım 3): "450 TL", kuruş varsa "450,50 TL", binlik ayırıcı nokta. İptal edilen randevuda yok.
export function feeLabel(s: Pick<Session, 'fee' | 'status'>): string | null {
  if (s.fee == null || s.fee < 0 || s.status === 'cancelled') return null;
  const kurus = Math.round(s.fee * 100);
  const lira = String(Math.floor(kurus / 100)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  const rest = kurus % 100;
  return `Seans ücreti: ${lira}${rest ? `,${String(rest).padStart(2, '0')}` : ''} TL`;
}
export const FEE_NOTE = 'Ücretleri uzmanınız belirler; ödeme Moyo üzerinden alınmaz.';

export const placeLabel = (s: Pick<Session, 'mode' | 'room' | 'location'>) =>
  s.mode === 'online' ? 'Online' : s.mode === 'home' ? 'Ev ziyareti' : [s.room, s.location].filter(Boolean).join(' · ') || 'Yüz yüze';

export const STATUS_LABEL: Record<SessionStatus, string> = {
  planned: 'Planlandı', done: 'Yapıldı', no_show: 'Gelmedi', late_cancel: 'Geç iptal', cancelled: 'İptal', postponed: 'Ertelendi', offered: 'Teklif',
};

/* ---------- Cihazda hatırlatma (akislar.md 20 ParentApp 3) ---------- */
const PREFIX = 'session-reminder:';
const OFF_KEY = 'push-off'; // lib/notifications ile aynı: kullanıcı bildirimi kapattıysa hatırlatma da kurulmaz

function reminderText(s: Session, minutes: number) {
  const lead = minutes % 1440 === 0 ? (minutes === 1440 ? 'Yarın' : `${minutes / 1440} gün sonra`)
    : minutes % 60 === 0 ? `${minutes / 60} saat sonra` : `${minutes} dakika sonra`;
  const who = s.child ? `${genitive(s.child)} seansı` : 'Seans';
  return { title: `${lead} ${hhmm(s.startsAt)} ${who}`, body: [s.kindLabel, s.clinician || s.clinic, placeLabel(s)].filter(Boolean).join(' · ') };
}

// Eski hatırlatmaları silip gelecekteki planlı seanslar için yeniden kurar. Web'de yok.
// Her çağrı bir nesil; sonra gelen çağrı ya da hesap değişimi öncekini geçersiz kılar (eski hesabın hatırlatması kurulmaz).
let syncGen = 0;
// Çıkışta: süren eşitleme durur ve kurulu seans hatırlatmaları silinir
export function cancelSessionReminderSync() {
  syncGen++;
  if (Platform.OS === 'web') return;
  Notifications.getAllScheduledNotificationsAsync()
    .then((all) => Promise.all(all.filter((n) => n.identifier.startsWith(PREFIX)).map((n) => Notifications.cancelScheduledNotificationAsync(n.identifier))))
    .catch(() => {});
}
export async function syncSessionReminders(list?: Session[] | null) {
  if (Platform.OS === 'web') return;
  const gen = ++syncGen;
  const who = currentOwner();
  const live = () => gen === syncGen && who != null && currentOwner() === who;
  try {
    const sessions = list === undefined ? await familySessions() : list;
    if (gen !== syncGen) return;
    const all = await Notifications.getAllScheduledNotificationsAsync();
    if (gen !== syncGen) return; // sonraki çağrı kendi siler ve kurar; onun yeni kurduğunu silme
    await Promise.all(all.filter((n) => n.identifier.startsWith(PREFIX)).map((n) => Notifications.cancelScheduledNotificationAsync(n.identifier)));
    // Silme her zaman yapılır; yeniden kurma yalnız aynı hesap için
    if (!sessions || !live() || (await AsyncStorage.getItem(OFF_KEY)) === '1') return;
    const perm = await Notifications.getPermissionsAsync();
    if (!perm.granted || !live()) return;
    if (Platform.OS === 'android') await ensureAndroidChannel();
    const now = Date.now();
    for (const s of sessions) {
      if (s.status !== 'planned' || s.familyResponse === 'unavailable') continue;
      for (const m of s.reminders) {
        const at = new Date(s.startsAt).getTime() - m * 60e3;
        if (at <= now + 60e3) continue;
        const t = reminderText(s, m);
        if (!live()) return;
        await Notifications.scheduleNotificationAsync({
          identifier: `${PREFIX}${s.id}:${m}`,
          content: { title: t.title, body: t.body, data: { kind: 'session_reminder', session_id: s.id } },
          trigger: {
            type: Notifications.SchedulableTriggerInputTypes.DATE, date: new Date(at),
            ...(Platform.OS === 'android' ? { channelId: ANDROID_CHANNEL } : {}),
          },
        });
      }
    }
  } catch { /* hatırlatma kurulamazsa uygulama akışı sürer */ }
}

/* ---------- Takvime ekle (.ics; akislar.md 20 ParentApp 4) ---------- */
const icsDate = (d: Date) => `${d.getUTCFullYear()}${pad(d.getUTCMonth() + 1)}${pad(d.getUTCDate())}T${pad(d.getUTCHours())}${pad(d.getUTCMinutes())}00Z`;
const icsText = (t: string) => t.replace(/\\/g, '\\\\').replace(/([,;])/g, '\\$1').replace(/\n/g, '\\n');
// Takvim kaydının alanları (.ics dosyası ve Android'de takvimin "yeni etkinlik" ekranı aynı bilgiyi taşır)
export function sessionEvent(s: Session) {
  const start = new Date(s.startsAt);
  return {
    title: `${s.kindLabel}${s.child ? ` · ${s.child}` : ''}`,
    description: [s.clinician, s.clinic].filter(Boolean).join(' · '),
    location: placeLabel(s),
    start, end: new Date(start.getTime() + s.durationMin * 60e3),
  };
}

export function sessionIcs(s: Session) {
  const e = sessionEvent(s);
  return [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Moyo//Randevu//TR', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH',
    'BEGIN:VEVENT', `UID:${s.id}@parentapp`, `DTSTAMP:${icsDate(new Date())}`, `DTSTART:${icsDate(e.start)}`, `DTEND:${icsDate(e.end)}`,
    `SUMMARY:${icsText(e.title)}`, `DESCRIPTION:${icsText(e.description)}`,
    `LOCATION:${icsText(e.location)}`, 'END:VEVENT', 'END:VCALENDAR', '',
  ].join('\r\n');
}
