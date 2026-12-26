// Çocuğa bildirim ayarı (K7 B; ortak akislar.md "Çocuğa push", veritabani.md child_push_settings / parent_set_child_push).
// Varsayılan KAPALI; yalnız ebeveyn açar (çocuk başına). Açıkken Moyo Oyun iOS izni ister; sessiz saatlerde bildirim gitmez.
// Saf dosya: testi tests/childPush.test.mjs. Sessiz saat kuralı sunucudaki child_push_quiet ile aynı (Türkiye saati).

// Hatırlatma (ortak akislar.md "Çocuğa hatırlatma", öneri 20261219130000_child_reminders.sql): günlük sınır 1–3 (vars. 2),
// duraklatma (tarih dahil). remindersReady: sunucuda bu sütunlar var mı (öneri uygulanmadan ayar gösterilmez).
export type ChildPush = {
  enabled: boolean; quietFrom: string; quietTo: string; schoolQuiet: boolean;
  reminderCap: 1 | 2 | 3; pausedUntil: string | null; remindersReady: boolean;
};

export const CHILD_PUSH_DEFAULT: ChildPush = {
  enabled: false, quietFrom: '20:30', quietTo: '08:00', schoolQuiet: true, reminderCap: 2, pausedUntil: null, remindersReady: true,
};
export const PAUSE_MAX_DAYS = 90;
export const SCHOOL_FROM = '08:00';
export const SCHOOL_TO = '15:30';

/** '20:30:00' → '20:30' */
export const hhmm = (t?: string | null) => (t ? t.slice(0, 5) : undefined);

type Row = {
  enabled?: boolean | null; quiet_from?: string | null; quiet_to?: string | null; school_quiet?: boolean | null;
  reminder_cap?: number | null; reminders_paused_until?: string | null;
};
/** Tablo satırı (yoksa null) → ayar; satır yoksa kapalı (sunucu da öyle sayar; her çocuğun satırı açık olarak sunucuda yazılır) */
export function fromRow(r: Row | null, remindersReady = true): ChildPush {
  if (!r) return { ...CHILD_PUSH_DEFAULT, remindersReady };
  const cap = r.reminder_cap === 1 || r.reminder_cap === 2 || r.reminder_cap === 3 ? r.reminder_cap : CHILD_PUSH_DEFAULT.reminderCap;
  return {
    enabled: !!r.enabled,
    quietFrom: hhmm(r.quiet_from) ?? CHILD_PUSH_DEFAULT.quietFrom,
    quietTo: hhmm(r.quiet_to) ?? CHILD_PUSH_DEFAULT.quietTo,
    schoolQuiet: r.school_quiet ?? CHILD_PUSH_DEFAULT.schoolQuiet,
    reminderCap: cap,
    pausedUntil: r.reminders_paused_until ? r.reminders_paused_until.slice(0, 10) : null,
    remindersReady,
  };
}

/** Duraklatma bugün sürüyor mu (tarih dahil; geçmiş tarih = duraklatma bitmiş) */
export function isPaused(pausedUntil: string | null, today: string): boolean {
  return !!pausedUntil && pausedUntil >= today;
}

/** Bu saatte hatırlatma sessiz saate düşen çocuklar (yalnız bildirimi açık olanlar). weekday: adım hafta içi de olabilir mi */
export function quietConflicts<T extends { name: string; push?: ChildPush }>(time: string, kids: T[], weekday: boolean): string[] {
  return kids.filter((k) => k.push?.enabled && inQuiet(time, k.push, weekday)).map((k) => k.name);
}

/** Sunucunun reddedeceği aralık (başlangıç = bitiş) için kısa metin */
export function quietProblem(from: string, to: string): string | null {
  return from === to ? 'Sessiz saatlerin başlangıcı ile bitişi aynı olamaz.' : null;
}

/** Saat 'HH:MM' sessiz aralıkta mı (weekday: Pazartesi–Cuma). Gece aralığı gece yarısını aşabilir. */
export function inQuiet(time: string, s: Pick<ChildPush, 'quietFrom' | 'quietTo' | 'schoolQuiet'>, weekday: boolean): boolean {
  const t = time.slice(0, 5);
  const night = s.quietFrom > s.quietTo ? t >= s.quietFrom || t < s.quietTo : t >= s.quietFrom && t < s.quietTo;
  const school = s.schoolQuiet && weekday && t >= SCHOOL_FROM && t < SCHOOL_TO;
  return night || school;
}

/** Kısa özet: "20:30–08:00 · hafta içi okul saatleri" */
export function quietSummary(s: ChildPush): string {
  return `${s.quietFrom}–${s.quietTo}${s.schoolQuiet ? ` · hafta içi ${SCHOOL_FROM}–${SCHOOL_TO}` : ''}`;
}
