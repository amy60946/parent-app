import { stripPhotoMeta } from './lib/photoMeta';
import { notificationResolver } from './lib/notificationResolve';
import React, { createContext, useContext, useMemo, useState, useCallback, useEffect, useRef } from 'react';
import { Alert, AppState } from 'react-native';
import { Difficulty, difficultyMeta } from './theme';
import { appleDeleteStep, type AppleGrant } from './lib/deleteAccountCore';
import { mfaState } from './lib/mfa';
import { flagFresh } from './clientConfig';
import { Template, Category, templates as baseTemplates, toCategory, categorySkill, skillLabels } from './data/templates';
import { fromISO, toISO, todayISO } from './dates';
import { dropCached } from './lib/cacheCore';
import { cancelSessionReminderSync, refreshSessions } from './lib/sessions';
import { supabase, MAIL_BUCKET } from './lib/supabase';
import { uuid } from './lib/uuid';
import { fetchAll } from './lib/fetchAll';
import { isoStamp } from './lib/isoStamp';
import { mergeReload } from './lib/mergeReload';
import { createWriteGate, type WriteGate } from './lib/writeGate';
import { createCompletionSync, patchCompletions, type SyncEvent, type SyncRow } from './lib/completionSync';
import { createUrlCache } from './lib/urlCache';
import { track } from './lib/track';
import { readFileBytes, readRecording } from './lib/files';
import { TaskDayPart } from './data/dayParts';
import { AgeBand, toAgeBand } from './data/ageBands';
import { childAvatarId } from './data/avatars';
import { toAppError, errorText, AppError, NETWORK } from './lib/errors';
import { afterModal, SCREEN_MODAL_GAP } from './lib/modal';

export type Child = {
  id: string;
  name: string;
  avatar: string;
  gender?: 'kız' | 'erkek';
  birthday?: string; // ISO
  ageBand?: AgeBand; // ebeveynin bilerek seçtiği oyun yaş grubu (K/A/B/C); yoksa otomatik (doğum gününden)
  linked: boolean; // çocuk oyuna giriş kodunu kullandı (cihaz bağlı)
};

export type Parent = { id: string; nickname: string; name: string; avatar: string };

export type Assignment = { childId: string; difficulty: Difficulty; coins: number };

export type Task = {
  id: string;
  title: string;
  emoji: string;
  skill: string;
  description: string;
  assignments: Assignment[];
  startDate: string;
  recurring: boolean;
  repeatKind: RepeatKind; // recurring ise: her gün / haftanın günleri / ayın günleri
  repeatDays: number[]; // weekly: 1 = Pzt … 7 = Paz, monthly: 1 … 31
  endDate?: string;
  reminder?: string; // HH:MM
  dayPart?: TaskDayPart; // Sabah / Öğlen / Akşam; yoksa herhangi bir saat
  requiresReview: boolean;
  sortOrder: number; // Görevler ekranındaki sıra (küçük olan üstte)
  // Günlük rutin v2 (ortak akislar.md 5.4 adım 6, öneri 20261028200000_routines_v2): görev bir rutine bağlı olabilir.
  // Yalnız gruplama etiketi: onay, coin ve "Yaptım" görev görev kalır.
  routine?: TaskRoutine;
};
export type TaskRoutine = { id: string; title: string; icon?: string; position?: number };

export type RepeatKind = 'daily' | 'weekly' | 'monthly';

// Ebeveynin kendi şablonu: beceri kategoriden gelir
export type CustomTemplateInput = { title: string; emoji: string; category: Category; difficulty: Difficulty };

// pending: çocuk "yaptım" dedi · approved: onaylandı (coin verilir)
// declined: çocuk "yapamam" dedi · rejected: ebeveyn notla reddetti · retry: ebeveyn "tekrar dene" dedi (çocuk yeniden yapar)
export type CompletionStatus = 'pending' | 'approved' | 'declined' | 'rejected' | 'retry';
export type ReviewDecision = 'approved' | 'rejected' | 'retry';
// 'pending' = hızlı onayı geri al (İnceleme; sunucu inci ve Güneş Taşı'nı tetikleyiciyle geri alır)
export type ReviewStatus = ReviewDecision | 'pending';
// İnceleme ayrıntısı (ortak/sozlesme/akislar.md 3, 9c): motivasyon 1–5 (uzmana akar), taş 0–6 (boş = zorluğa göre), not oyunda görünür
// expected: kullanıcının karar verirken gördüğü durum (yoksa 'none'); sunucu bununla karşılaştırır
export type ReviewExtra = { note?: string; motivation?: number | null; stones?: number | null; expected?: CompletionStatus | 'none' };
// anahtar: `${taskId}|${childId}|${date}`
export type Completions = Record<string, CompletionStatus>;

export type MessageKind = 'text' | 'image' | 'audio' | 'sticker';
export type Message = {
  id: string;
  childId: string;
  text: string;
  at: string;
  sender: 'parent' | 'child';
  kind: MessageKind;
  mediaPath?: string; // Storage yolu
  mediaUrl?: string; // gösterim için (imzalı URL ya da gönderilirken yerel dosya)
  durationMs?: number; // sesli mesaj
  readAt?: string; // karşı taraf okudu
};

export type InviteCode = { code: string; createdAt: string; expiresAt?: string };
// Kodlar sunucuda üretilir: tek kullanımlık, 15 dakika geçerli
export type IssuedCode = { code: string; expiresAt: string };

type Store = {
  ready: boolean;
  familyId: string | null;
  // İlk kurulum bitti mi: açılışta okunan profilden (App ikinci kez okumasın; "Moyo Mercek: G2"). null = henüz okunmadı.
  // Profil yoksa bitmiş sayılır (intake.ts setupDone ile aynı kural); alan yanıtta yoksa null kalır, App eskisi gibi ayrıca okur.
  setupCompleted?: boolean | null;
  joinedFamily?: boolean; // davet koduyla var olan aileye katıldı (profiles.invited_by): kurulumda çocuk adımları sorulmaz
  parent: Parent;
  children: Child[];
  tasks: Task[];
  completions: Completions;
  messages: Message[];
  savedIds: string[];
  customTemplates: Template[];
  inviteCodes: InviteCode[];
  addChild: (c: Omit<Child, 'id' | 'linked'>) => Promise<string | null>; // sunucuya yazılınca çocuğun kimliği
  renameChild: (id: string, name: string) => void;
  setChildAvatar: (id: string, avatar: string) => void; // hazır simge ya da 'photo:<yol>'
  setChildAgeBand: (childId: string, band: AgeBand | null) => void;
  childBalance: (childId: string) => Promise<number>;
  unlinkChildDevice: (childId: string) => Promise<void>;
  saveNickname: (nickname: string, avatar: string) => Promise<boolean>;
  updateParent: (p: Partial<Parent>) => void;
  addTasks: (t: Omit<Task, 'id' | 'sortOrder'>[], onSaved?: (ids: string[]) => void, opt?: TaskSaveOpt) => Promise<boolean>; // yazıldı mı (yazılamazsa uyarıyı kendisi gösterir)
  reorderTasks: (orderedIds: string[]) => void; // verilen görevleri bu sırayla diz
  updateTask: (id: string, patch: Partial<Task>, opt?: TaskSaveOpt) => Promise<boolean>; // tekrarlayan görevde tek kayıt => tüm günlere yansır
  deleteTask: (id: string) => Promise<boolean>;
  review: (key: string, decision: ReviewStatus, extra?: ReviewExtra) => Promise<boolean>; // not çocuğa oyunda görünür
  toggleSaved: (templateId: string) => void;
  addCustomTemplate: (t: CustomTemplateInput) => string;
  allTemplates: Template[];
  sendMessage: (childId: string, text: string) => void;
  sendSticker: (childId: string, key: string) => void;
  markThreadRead: (childId: string) => void;
  sendPhoto: (childId: string, localUri: string, mimeType?: string) => Promise<void>;
  sendVoice: (childId: string, localUri: string, durationMs: number) => Promise<void>;
  createInviteCode: () => Promise<IssuedCode>;
  createChildCode: (childId: string) => Promise<IssuedCode>;
  joinFamily: (code: string) => Promise<void>;
  joinCount: number; // bu açılışta başka aileye geçildi (App: yeni çocukların oyun koşulları sorulur)
  currentFamily: () => Promise<string>; // sunucudaki üyelik; öteki cihazda değiştiyse ekran da yenilenir
  familyChildCount: () => Promise<number>; // sunucudan; okunamazsa hata verir (boş liste "çocuk yok" sayılmaz)
  refresh: () => Promise<unknown>;
  isOnlyParent: () => Promise<boolean>;
  leaveFamily: () => Promise<boolean>;
  deleteAccount: (uid: string, apple?: AppleGrant) => Promise<void>;
};

const Ctx = createContext<Store | null>(null);

export const completionKey = (taskId: string, childId: string, date: string) =>
  `${taskId}|${childId}|${date}`;

// Tekrar kuralı tek yerde (saf modül, testli): lib/taskSchedule.ts
export { taskOccursOn } from './lib/taskSchedule';

/* ---------- Veritabanı satırı <-> uygulama nesnesi ---------- */

type Row = Record<string, any>;

const toChild = (r: Row): Child => ({
  id: r.id,
  name: r.name,
  avatar: childAvatarId(r.avatar, r.gender), // eski hayvan kimliği → bugünkü karşılığı (veri değişmez)
  gender: r.gender ?? undefined,
  birthday: r.birthday ?? undefined,
  ageBand: toAgeBand(r.age_band),
  linked: !!r.user_id,
});

const toTask = (r: Row): Task => ({
  id: r.id,
  title: r.title,
  emoji: r.emoji,
  skill: r.skill,
  description: r.description,
  assignments: (r.task_assignments ?? []).map((a: Row) => ({
    childId: a.child_id, difficulty: a.difficulty, coins: a.coins,
  })),
  startDate: r.start_date,
  recurring: r.recurring,
  repeatKind: r.repeat_kind ?? 'daily',
  repeatDays: r.repeat_days ?? [],
  endDate: r.end_date ?? undefined,
  reminder: r.reminder ?? undefined,
  dayPart: r.day_part ?? undefined,
  requiresReview: r.requires_review,
  sortOrder: r.sort_order ?? new Date(r.created_at).getTime() / 1000,
  routine: r.routine_id ? { id: r.routine_id, title: r.routine_title ?? '', icon: r.routine_icon ?? undefined, position: r.routine_position ?? undefined } : undefined,
});

const bySortOrder = (a: Task, b: Task) => a.sortOrder - b.sortOrder;

const taskRow = (t: Partial<Task>) => {
  const r: Row = {};
  if (t.title !== undefined) r.title = t.title;
  if (t.emoji !== undefined) r.emoji = t.emoji;
  if (t.skill !== undefined) r.skill = t.skill;
  if (t.description !== undefined) r.description = t.description;
  if (t.startDate !== undefined) r.start_date = t.startDate;
  if (t.recurring !== undefined) r.recurring = t.recurring;
  if (t.repeatKind !== undefined) r.repeat_kind = t.repeatKind;
  if (t.repeatDays !== undefined) r.repeat_days = t.repeatDays;
  if (t.sortOrder !== undefined) r.sort_order = t.sortOrder;
  if ('endDate' in t) r.end_date = t.endDate ?? null;
  if ('reminder' in t) r.reminder = t.reminder ?? null;
  if ('dayPart' in t) r.day_part = t.dayPart ?? null;
  if (t.requiresReview !== undefined) r.requires_review = t.requiresReview;
  if (t.routine) {
    r.routine_id = t.routine.id;
    r.routine_title = t.routine.title.slice(0, 60);
    r.routine_icon = t.routine.icon ?? null;
    r.routine_position = t.routine.position ?? null;
  }
  return r;
};

// Sunucuda rutin sütunları yoksa (öneri uygulanmadı) yazma bu alanlar olmadan yinelenir
const missingRoutineColumn = (e: { code?: string; message?: string } | null) =>
  !!e && (e.code === 'PGRST204' || e.code === '42703') && /routine_/.test(e.message ?? '');
const withoutRoutine = (r: Row) => { const { routine_id, routine_title, routine_icon, routine_position, ...rest } = r; return rest; };

// Ebeveyn atamaları görevle birlikte (ortak akislar.md 18). `parentsSaved(ids, true)`: sunucu tek işlemde yazdı, yalnız yerel
// durum güncellenir; `false`: eski sunucu, atamalar ayrıca yazılmalı.
export type TaskSaveOpt = { parents?: { userId: string; difficulty: Difficulty }[];
  parentsOf?: (i: number) => { userId: string; difficulty: Difficulty }[]; // adıma göre değişiyorsa (farklı zorlukta şablonlar)
  parentsSaved?: (ids: string[], server: boolean) => void;
  // Yeni adımların kimliği: aynı işlem yeniden denenirse (yanıt kaybolduysa, uzun liste yarıda kaldıysa, öteki ebeveyn aynı öneriyi
  // kabul ettiyse) sunucu aynı kimliği günceller, adım çoğalmaz (family_tasks_save)
  ids?: string[];
  stay?: boolean; // ekran sonucu bekliyor (hata uyarısı ekran kapanmasını beklemez)
  also?: { id: string; patch: Partial<Task> }[] }; // aynı kayıtta değişen öteki adımlar (rutinin saatlerini kaydırma)

// Görev + çocuk + ebeveyn atamaları tek çağrıda, tek işlemde (family_tasks_save; çağrı başına en çok 50, daha uzun liste
// 50'lik parçalarla). İşlev sunucuda yoksa (yalnız PGRST202) null: eski yol. Başka hata kullanıcıya gider.
async function saveTasksAtomic(items: { id: string; task: Row; children?: Assignment[]; parents?: { userId: string; difficulty: Difficulty }[] }[]) {
  for (let i = 0; i < items.length; i += 50) {
    const r = await saveTasksChunk(items.slice(i, i + 50));
    if (r === null) return i === 0 ? null : { error: { message: 'Bazı adımlar kaydedilemedi.' } as { message: string } };
    if (r.error) return r;
  }
  return { error: null };
}
async function saveTasksChunk(items: { id: string; task: Row; children?: Assignment[]; parents?: { userId: string; difficulty: Difficulty }[] }[]) {
  const { error } = await supabase.rpc('family_tasks_save', {
    p_items: items.map((x) => ({
      id: x.id, task: x.task,
      ...(x.children ? { children: x.children.map((a) => ({ child_id: a.childId, difficulty: a.difficulty, coins: a.coins })) } : {}),
      ...(x.parents ? { parents: x.parents.map((a) => ({ user_id: a.userId, difficulty: a.difficulty })) } : {}),
    })),
  });
  if (error?.code === 'PGRST202') return null;
  return { error };
}

// Zaman metni → mikrosaniye (Postgres hassasiyeti; REST "…T…+00:00" ve Realtime "… …+00" biçimleri). Okunamazsa -1.
export const microsOf = (v: string) => {
  const m = /^(\d{4}-\d\d-\d\d)[T ](\d\d:\d\d:\d\d)(?:\.(\d+))?(Z|[+-]\d\d(?::?\d\d)?)?$/.exec(v.trim());
  if (!m) return -1;
  let tz = m[4] ?? 'Z';
  if (/^[+-]\d\d$/.test(tz)) tz += ':00'; else if (/^[+-]\d{4}$/.test(tz)) tz = `${tz.slice(0, 3)}:${tz.slice(3)}`;
  const sec = Date.parse(`${m[1]}T${m[2]}${tz}`);
  if (Number.isNaN(sec)) return -1;
  return sec * 1000 + Number((m[3] ?? '').padEnd(6, '0').slice(0, 6));
};

const assignmentRows = (familyId: string, taskId: string, list: Assignment[]) =>
  list.map((a) => ({ task_id: taskId, child_id: a.childId, family_id: familyId, difficulty: a.difficulty, coins: a.coins }));

const toMessage = (r: Row): Message => ({
  id: r.id,
  childId: r.child_id,
  text: r.body ?? '',
  at: isoStamp(r.created_at),
  sender: r.sender,
  kind: r.kind,
  mediaPath: r.media_path ?? undefined,
  durationMs: r.duration_ms ?? undefined,
  readAt: r.read_at ?? undefined,
});

const SIGNED_URL_SECONDS = 60 * 60 * 24; // gizli kovadaki dosyalar için geçici bağlantı
const mediaUrls = createUrlCache(SIGNED_URL_SECONDS * 1000 / 2); // yarı ömrüne kadar yeniden kullanılır; hesap değişince boşalır

// Medya mesajlarına görüntüleme bağlantısı ekle
async function withMediaUrls(list: Message[]): Promise<Message[]> {
  const paths = list.filter((m) => m.mediaPath && !m.mediaUrl).map((m) => m.mediaPath!);
  if (!paths.length) return list;
  // Süresi bitmemiş bağlantı yeniden kullanılır: her öne gelişte yeni bağlantı, bütün fotoğrafları baştan indirtiyordu
  const missing = mediaUrls.missing(paths);
  if (missing.length) {
    const { data } = await supabase.storage.from(MAIL_BUCKET).createSignedUrls(missing, SIGNED_URL_SECONDS);
    (data ?? []).forEach((d) => { if (d.path && d.signedUrl) mediaUrls.put(d.path, d.signedUrl); });
  }
  return list.map((m) => {
    const url = m.mediaPath ? mediaUrls.get(m.mediaPath) : undefined;
    return url ? { ...m, mediaUrl: url } : m;
  });
}

// Açılamayan dosya için yeni bağlantı (süresi dolmuş olabilir)
export async function renewMediaUrl(path: string): Promise<string | undefined> {
  const { data } = await supabase.storage.from(MAIL_BUCKET).createSignedUrl(path, SIGNED_URL_SECONDS);
  if (data?.signedUrl) mediaUrls.put(path, data.signedUrl);
  return data?.signedUrl || undefined;
}

const extFor = (mime: string) =>
  ({ 'image/png': 'png', 'image/heic': 'heic', 'image/webp': 'webp' } as Record<string, string>)[mime] ?? 'jpg';

const emptyParent: Parent = { id: '', nickname: 'Ben', name: '', avatar: 'erkek' };

/* ---------- Sağlayıcı ---------- */

export function StoreProvider({ userId, children: kids }: { userId: string | null; children: React.ReactNode }) {
  const [ready, setReady] = useState(false);
  const [familyId, setFamilyId] = useState<string | null>(null);
  const [setupCompleted, setSetupCompleted] = useState<boolean | null>(null);
  const [joinedFamily, setJoinedFamily] = useState(false);
  const [joinCount, setJoinCount] = useState(0);
  const [parent, setParent] = useState<Parent>(emptyParent);
  const [children, setChildren] = useState<Child[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [completions, setCompletions] = useState<Completions>({});
  const [messages, setMessages] = useState<Message[]>([]);
  const [savedRows, setSavedRows] = useState<Row[]>([]);
  const [inviteCodes, setInviteCodes] = useState<InviteCode[]>([]);

  const fid = useRef<string | null>(null);
  const completionsRef = useRef<Completions>({});
  completionsRef.current = completions;
  const tasksRef = useRef<Task[]>([]);
  tasksRef.current = tasks;
  const childrenRef = useRef<Child[]>([]);
  childrenRef.current = children;
  const parentRef = useRef(parent);
  parentRef.current = parent;
  const messagesRef = useRef<Message[]>([]);
  messagesRef.current = messages;
  const sendingIds = useRef(new Set<string>()); // yüklenmekte olan medya mesajları

  /* --- okuma --- */

  // Okuma, sürerken yapılan bir yazmanın üstüne eski hâli yazmaz (lib/writeGate.ts, testli)
  const gates = useRef<{ children: WriteGate; tasks: WriteGate; saved: WriteGate; completions: WriteGate }>(undefined);
  const again = useRef<Record<'children' | 'tasks' | 'saved' | 'completions', (f: string) => void>>(undefined);
  const reread = (k: keyof NonNullable<typeof again.current>) => () => { if (fid.current) again.current?.[k](fid.current); };
  gates.current ??= { children: createWriteGate(reread('children')), tasks: createWriteGate(reread('tasks')),
    saved: createWriteGate(reread('saved')), completions: createWriteGate(reread('completions')) };
  const gate = gates.current;

  const loadChildren = useCallback(async (f: string) => {
    const mine = gate.children.begin();
    const { data, error } = await supabase.from('children').select('*').eq('family_id', f).order('created_at');
    if (!error && data && fid.current === f && gate.children.accept(mine)) setChildren(data.map(toChild));
    return !error;
  }, [gate]);

  const loadTasks = useCallback(async (f: string) => {
    const mine = gate.tasks.begin();
    const { data, error } = await supabase
      .from('tasks')
      .select('*, task_assignments(child_id, difficulty, coins)')
      .eq('family_id', f)
      .order('created_at');
    if (!error && data && fid.current === f && gate.tasks.accept(mine)) setTasks(data.map(toTask).sort(bySortOrder));
    return !error;
  }, [gate]);

  // Canlı olaylar satır satır işlenir, bütün geçmiş yeniden okunmaz (lib/completionSync.ts, testli)
  const sync = useRef<ReturnType<typeof createCompletionSync>>(undefined);
  sync.current ??= createCompletionSync();
  const applyQueued = useRef(() => {});   // toplanan canlı olaylar hemen işlensin (okumadan önceki olay, okumanın üstüne yazmasın)
  const loadCompletions = useCallback(async (f: string) => {
    applyQueued.current();
    const read = gate.completions.begin();
    const mine = sync.current!.begin();
    // Sayfa sayfa ve en yeni gün önce: tek istekte 1000 satırı aşan ailede yeni "Yaptım"lar listeden düşüyordu
    const { data, error } = await fetchAll<SyncRow>((from, to) =>
      supabase.from('completions').select('id, task_id, child_id, date, status').eq('family_id', f)
        .order('date', { ascending: false }).order('task_id').order('child_id').range(from, to));
    const next = sync.current!.finish(mine, error || fid.current !== f || !gate.completions.accept(read) ? null : data);
    if (next) setCompletions(next as Completions);
    return !error;
  }, [gate]);

  const messagesTicket = useRef(0);
  const loadMessages = useCallback(async (f: string) => {
    const ticket = ++messagesTicket.current;
    const initial = messagesRef.current;
    // Posta (oyundan çocuğun mesajları dahil) sayfa sayfa: tek istek 1000 satırda kesiliyor, eskiden yeniye sırada en yeni
    // mesajlar düşüyordu (fetchAll.ts). Sıra eskiden yeniye kalır; kimlik eşit zamanlı satırları ayırır.
    const { data, error } = await fetchAll<any>((from, to) =>
      supabase.from('messages').select('*').eq('family_id', f).order('created_at').order('id').range(from, to));
    if (!error && data) {
      const loaded = await withMediaUrls(data.map(toMessage));
      if (fid.current !== f || ticket !== messagesTicket.current) return; // bu arada hesap değişti ya da yeni okuma başladı
      // Okuma sürerken gelen ya da yazılan mesaj eski yanıtla silinmez
      setMessages((prev) => {
        const next = mergeReload(loaded, initial, prev);
        return [...next, ...prev.filter((m) => sendingIds.current.has(m.id) && !next.some((x) => x.id === m.id))];
      });
    }
  }, []);

  const loadSaved = useCallback(async (f: string) => {
    const mine = gate.saved.begin();
    const { data, error } = await supabase.from('saved_templates').select('*').eq('family_id', f).order('created_at');
    if (!error && data && fid.current === f && gate.saved.accept(mine)) setSavedRows(data);
  }, [gate]);
  again.current = { children: loadChildren, tasks: loadTasks, saved: loadSaved, completions: loadCompletions };

  const loadCodes = useCallback(async (f: string) => {
    const { data, error } = await supabase
      .from('invite_codes').select('code, created_at, expires_at').eq('family_id', f).eq('kind', 'parent').order('created_at');
    if (!error && data && fid.current === f) setInviteCodes(data.map((r) => ({ code: r.code, createdAt: r.created_at, expiresAt: r.expires_at })));
  }, []);

  // Oturum değişince yoldaki okuma eski hesabın verisini yeni hesaba yazmaz
  const uidRef = useRef(userId);
  uidRef.current = userId;
  // Bağlantı yokken her başarısız işlem ayrı bir yeniden deneme döngüsü başlatıyordu; artık tek zamanlayıcı
  const retry = useRef<ReturnType<typeof setTimeout>>(undefined);
  // Aile değişti: eski ailenin hiçbir verisi ekranda kalmaz (yeni okuma hata verse de)
  const forgetFamily = useCallback(() => {
    dropCached('');
    cancelSessionReminderSync(); // telefona kurulmuş seans hatırlatmaları hemen silinir; ardından yeni liste okunur
    setChildren([]); setTasks([]); setCompletions({}); setMessages([]); setSavedRows([]); setInviteCodes([]);
    sync.current!.reset(); mediaUrls.clear();
    Object.values(gate).forEach((g) => g.reset());
  }, [gate]);
  // Okunamayan parça artan aralıkla yeniden denenir (4, 8, 16 … en çok 60 sn); hesap açıkken altı denemeden sonra öne gelişe kalır
  const tries = useRef(0);
  const retryLater = (always = true) => {
    clearTimeout(retry.current);
    if (!always && tries.current >= 6) return;
    retry.current = setTimeout(() => { tries.current++; refreshRef.current(); }, Math.min(4000 * 2 ** tries.current, 60_000));
  };
  const turn = useRef(0); // geç gelen eski okuma, sonradan değişen aileyi geri yazmaz
  // false: bir parça okunamadı, birazdan kendiliğinden yeniden denenir
  const refresh = useCallback(async (): Promise<boolean> => {
    clearTimeout(retry.current);
    if (!userId) return true;
    let whole = true;
    const mine = ++turn.current;
    let { data: profile, error: pErr } = await supabase.from('profiles').select('*').eq('id', userId).maybeSingle();
    if (!profile) {
      // Kayıttan hemen sonra profil tetikleyicisi bir an gecikebilir.
      await new Promise((r) => setTimeout(r, 800));
      ({ data: profile, error: pErr } = await supabase.from('profiles').select('*').eq('id', userId).maybeSingle());
    }
    if (uidRef.current !== userId || mine !== turn.current) return true;
    // Okunamadı (ağ / sunucu): kurulum bitmiş sayılmaz; karar App'teki okumaya kalır, birazdan yeniden denenir
    if (pErr) { 
      setSetupCompleted(null); setReady(true);
      retryLater();
      return false;
    }
    if (!profile) { setSetupCompleted(true); setReady(true); return true; }
    // Alan yanıtta yoksa (eski sunucu, önizleme) karar App'teki ayrı okumaya kalır (null)
    setSetupCompleted('setup_completed_at' in profile ? !!(profile as any).setup_completed_at : null);
    setJoinedFamily(!!(profile as any).invited_by);
    setParent({ id: profile.id, nickname: profile.nickname, name: profile.name, avatar: profile.avatar });
    const f: string | null = profile.family_id;
    if (fid.current && f !== fid.current) forgetFamily();
    fid.current = f;
    setFamilyId(f);
    if (f) {
      const [kids, steps, marks] = await Promise.all([loadChildren(f), loadTasks(f), loadCompletions(f), loadMessages(f), loadSaved(f), loadCodes(f)]);
      if (uidRef.current !== userId) return true;
      whole = kids && steps && marks;
      if (whole) tries.current = 0;
      else retryLater(false);
    }
    setReady(true);
    return whole;
  }, [userId, forgetFamily, loadChildren, loadTasks, loadCompletions, loadMessages, loadSaved, loadCodes]);

  // Aile bilgisi yüklenemediyse (bağlantı, kayıttan hemen sonra gecikme) işlem sessizce kaybolmasın: uyar ve yeniden yükle
  // (geri bildirim 5 Kasım 2026: "Kaydet'e bastım, hiçbir şey olmadı")
  const refreshRef = useRef(refresh);
  refreshRef.current = refresh;
  const warnedAt = useRef(0);
  const noFamily = () => {
    refreshRef.current();
    if (Date.now() - warnedAt.current < 4000) return;
    warnedAt.current = Date.now();
    Alert.alert('Hesabın yüklenemedi', 'İnternet bağlantını kontrol edip birkaç saniye sonra tekrar dene.');
  };

  // Oturum değişince sıfırla ve yeniden yükle
  useEffect(() => {
    setReady(false); setSetupCompleted(null);
    setFamilyId(null); fid.current = null;
    setParent(emptyParent); setChildren([]); setTasks([]); setCompletions({});
    setMessages([]); setSavedRows([]); setInviteCodes([]);
    sync.current!.reset(); mediaUrls.clear();
    Object.values(gate).forEach((g) => g.reset());
    if (userId) refresh();
    return () => clearTimeout(retry.current);
  }, [userId, refresh, gate]);

  // Realtime: diğer ebeveynin ve çocuk uygulamasının değişiklikleri anında gelir
  useEffect(() => {
    if (!familyId) return;
    const f = familyId;
    const timers: Record<string, ReturnType<typeof setTimeout>> = {};
    const later = (name: string, fn: () => void) => {
      clearTimeout(timers[name]);
      timers[name] = setTimeout(fn, 250);
    };
    const filter = `family_id=eq.${f}`;
    let joined = false;
    // Art arda gelen "Yaptım" olayları tek çizimde işlenir
    let queue: SyncEvent[] = [];
    let batch: ReturnType<typeof setTimeout> | undefined;
    const applyNow = () => {
      clearTimeout(batch);
      const events = queue;
      queue = []; batch = undefined;
      const changes = events.length ? sync.current!.resolve(events) : [];
      if (changes.length) setCompletions((p) => patchCompletions(p, changes) as Completions);
    };
    applyQueued.current = applyNow;
    const onCompletion = (e: SyncEvent) => {
      sync.current!.note(e);
      queue.push(e);
      batch ??= setTimeout(applyNow, 120);
    };
    const channel = supabase
      .channel(`family:${f}`)
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'messages', filter }, async (p) => {
        const raw = toMessage(p.new as Row);
        // Kendi gönderdiğimiz mesaj zaten ekranda (yerel dosyayla); bağlantı imzalamaya gerek yok
        if (messagesRef.current.some((x) => x.id === raw.id)) return;
        const [m] = await withMediaUrls([raw]);
        if (fid.current !== f) return;   // bağlantı imzalanırken hesap değişti
        setMessages((prev) => (prev.some((x) => x.id === m.id) ? prev : [...prev, m]));
      })
      .on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'messages', filter }, (p) => {
        const r = p.new as Row;
        setMessages((prev) => prev.map((x) => (x.id === r.id ? { ...x, readAt: r.read_at ?? undefined } : x)));
      })
      .on('postgres_changes', { event: 'DELETE', schema: 'public', table: 'messages' }, (p) => {
        const id = (p.old as Row).id;
        setMessages((prev) => prev.filter((x) => x.id !== id));
      })
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'completions', filter }, (p) => onCompletion({ type: 'set', row: p.new as SyncRow }))
      .on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'completions', filter }, (p) => onCompletion({ type: 'set', row: p.new as SyncRow }))
      // Silme olayı süzgeçsiz gelir (yalnız id taşır): bilinmeyen kimlik başka ailenindir (okuma sürüyorsa bizim yeni satırımız olabilir)
      .on('postgres_changes', { event: 'DELETE', schema: 'public', table: 'completions' }, (p) => {
        const id = (p.old as Row)?.id;
        if (id && (sync.current!.knows(id) || queue.length || sync.current!.busy())) onCompletion({ type: 'delete', id });
      })
      .on('postgres_changes', { event: '*', schema: 'public', table: 'tasks', filter }, () => later('t', () => loadTasks(f)))
      .on('postgres_changes', { event: '*', schema: 'public', table: 'task_assignments', filter }, () => later('t', () => loadTasks(f)))
      .on('postgres_changes', { event: '*', schema: 'public', table: 'children', filter }, () => later('k', () => loadChildren(f)))
      .subscribe((status) => {
        if (status !== 'SUBSCRIBED') return;
        // Bağlantı koptuktan sonra yeniden kuruldu: arada kaçan olaylar için baştan oku
        if (joined) { loadMessages(f); loadCompletions(f); loadTasks(f); loadChildren(f); loadSaved(f); }
        joined = true;
      });
    return () => {
      clearTimeout(batch);
      applyQueued.current = () => {};
      Object.values(timers).forEach(clearTimeout);
      supabase.removeChannel(channel);
    };
  }, [familyId, loadMessages, loadCompletions, loadTasks, loadChildren, loadSaved]);

  // Ön plana dönünce eşitle (arka plandayken kaçan Realtime olayları, süresi dolan medya bağlantıları)
  useEffect(() => {
    if (!familyId) return;
    const f = familyId;
    let prev = AppState.currentState;
    const sub = AppState.addEventListener('change', (state) => {
      // Yalnızca gerçekten arka plandan dönünce (galeri/izin pencereleri 'inactive' yapar, onları sayma)
      if (state === 'active' && prev === 'background') {
        loadMessages(f); loadCompletions(f); loadTasks(f); loadChildren(f); loadSaved(f); // şablonlar canlı yayında yok: öteki cihazın eklediği öne gelince görünür
      }
      prev = state;
    });
    return () => sub.remove();
  }, [familyId, loadMessages, loadCompletions, loadTasks, loadChildren, loadSaved]);

  /* --- yazma --- */

  // Sunucu hatasında kullanıcıyı uyar ve ekranı sunucudaki gerçek veriyle eşitle.
  // afterScreen: işlemi başlatan ekran kendini kapatıyorsa (Adım ekle → popToTop) uyarı kapanma animasyonundan sonra gösterilir;
  // iOS'ta kapanan modal ekranın üstüne açılan uyarı görünmeden kaybolur ve kullanıcı "hiçbir şey olmadı" görür (geri bildirim 7 Aralık 2026).
  const run = useCallback(
    async (op: () => PromiseLike<{ error: { message: string; hint?: string | null } | null }>,
      opts?: { afterScreen?: boolean; gate?: keyof typeof gate; undo?: () => void }): Promise<boolean> => {
      const f = fid.current;
      const { error } = opts?.gate ? await gate[opts.gate].write(op) : await op();
      if (error) {
        // Yazılamadı: ekrandaki değişiklik geri alınır. Bağlantı da yoksa yeniden okuma onu düzeltemez, kaydedilmiş sanılırdı
        if (fid.current === f) opts?.undo?.();
        const show = () => {
          Alert.alert('Kaydedilemedi', errorText(error));
        };
        if (opts?.afterScreen) afterModal(show, SCREEN_MODAL_GAP); else show();
        refresh();
      }
      return !error;
    },
    [refresh, gate],
  );

  const addChild = useCallback(async (c: Omit<Child, 'id' | 'linked'>): Promise<string | null> => {
    track('child.add');
    const f = fid.current;
    if (!f) { noFamily(); return null; }
    const child: Child = { ...c, id: uuid(), linked: false };
    setChildren((p) => [...p, child]);
    let ok = false;
    await run(async () => {
      const ins = await supabase.from('children').insert({
        id: child.id, family_id: f, name: c.name, avatar: c.avatar, gender: c.gender ?? null, birthday: c.birthday ?? null,
      });
      ok = !ins.error;
      if (ins.error || !c.ageBand) return ins;
      return supabase.rpc('set_child_age_band', { p_child_id: child.id, p_band: c.ageBand });
    }, { gate: 'children', undo: () => { if (!ok) setChildren((p) => p.filter((x) => x.id !== child.id)); } });
    return ok ? child.id : null;
  }, [run]);

  // Çocuğun bir alanını ekranda değiştirir; dönen işlev eski değeri geri koyar
  const patchChild = useCallback(<K extends keyof Child>(id: string, key: K, value: Child[K]) => {
    const old = childrenRef.current.find((c) => c.id === id)?.[key];
    const put = (v: Child[K] | undefined) => setChildren((p) => p.map((c) => (c.id === id ? { ...c, [key]: v } : c)));
    put(value);
    return () => put(old);
  }, []);
  const renameChild = useCallback((id: string, name: string) => {
    const nm = name.trim();
    if (!nm) return;
    const undo = patchChild(id, 'name', nm);
    run(() => supabase.from('children').update({ name: nm }).eq('id', id), { gate: 'children', undo });
  }, [run, patchChild]);

  const setChildAvatar = useCallback((id: string, avatar: string) => {
    const undo = patchChild(id, 'avatar', avatar);
    run(() => supabase.from('children').update({ avatar }).eq('id', id), { gate: 'children', undo });
  }, [run, patchChild]);

  // null: otomatik (doğum gününden; durumlar.md §4)
  const setChildAgeBand = useCallback((childId: string, band: AgeBand | null) => {
    const undo = patchChild(childId, 'ageBand', band ?? undefined);
    run(() => supabase.rpc('set_child_age_band', { p_child_id: childId, p_band: band }), { gate: 'children', undo });
  }, [run, patchChild]);

  // Coin bakiyesi sunucuda (coin_ledger): yalnızca onaylanan görevlerle artar, oyunda harcanınca düşer.
  const childBalance = useCallback(async (childId: string) => {
    const { data, error } = await supabase.rpc('child_balance', { p_child_id: childId });
    if (error) throw new Error(error.message);
    return Number(data ?? 0);
  }, []);

  // Oyundaki cihaz bağlantısını kaldır: oyun "bağlantın kapatıldı" der, yeni giriş kodu gerekir.
  const unlinkChildDevice = useCallback(async (childId: string) => {
    const { error } = await supabase.rpc('unlink_child_device', { p_child_id: childId });
    if (error) throw new Error(error.message);
    setChildren((p) => p.map((c) => (c.id === childId ? { ...c, linked: false } : c)));
  }, []);

  const saveNickname = useCallback(async (nickname: string, avatar: string) => {
    if (!userId) return false;
    const ok = await run(() => supabase.from('profiles').update({ nickname, avatar }).eq('id', userId));
    if (ok) setParent((x) => ({ ...x, nickname, avatar }));
    return ok;
  }, [userId, run]);

  // Profil alanları her tuşta değişir; sunucuya kısa bir beklemeyle tek seferde yazılır.
  const parentPatch = useRef<Row>({});
  const parentTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const parentBefore = useRef<Parent | null>(null); // yazılmayı bekleyen değişiklikten önceki hâl
  const updateParent = useCallback((p: Partial<Parent>) => {
    parentBefore.current ??= parentRef.current;
    setParent((x) => ({ ...x, ...p }));
    if (!userId) return;
    const { nickname, name, avatar } = p;
    Object.assign(parentPatch.current, JSON.parse(JSON.stringify({ nickname, name, avatar })));
    clearTimeout(parentTimer.current);
    parentTimer.current = setTimeout(() => {
      const patch = parentPatch.current;
      parentPatch.current = {};
      const before = parentBefore.current;
      parentBefore.current = null;
      run(() => supabase.from('profiles').update(patch).eq('id', userId), {
        undo: () => { if (before) setParent((x) => (x.id === before.id ? { ...x, ...Object.fromEntries(Object.keys(patch).map((k) => [k, before[k as keyof Parent]])) } : x)); } });
    }, 600);
  }, [userId, run]);

  // onSaved: görevler sunucuya yazılınca kimlikleriyle çağrılır (ör. uzman önerisine task_id yazmak için)
  const addTasks = useCallback((list: Omit<Task, 'id' | 'sortOrder'>[], onSaved?: (ids: string[]) => void, opt: TaskSaveOpt = {}) => {
    track('task.create', { n: list.length });
    const f = fid.current;
    if (!f) { noFamily(); return Promise.resolve(false); }
    const now = Date.now() / 1000;
    const created: Task[] = list.map((x, i) => ({ ...x, id: opt.ids?.[i] ?? uuid(), sortOrder: now + i / 1000 }));
    const mine = new Set(created.map((t) => t.id));
    const had = tasksRef.current.filter((t) => mine.has(t.id));
    setTasks((p) => [...p.filter((t) => !mine.has(t.id)), ...created]);
    return run(async () => {
      const ids = created.map((t) => t.id);
      const atomic = await saveTasksAtomic(created.map((t, i) => ({ id: t.id, task: taskRow(t), children: t.assignments, parents: opt.parentsOf?.(i) ?? opt.parents })));
      if (atomic) {
        if (!atomic.error) { onSaved?.(ids); if (opt.parents) opt.parentsSaved?.(ids, true); }
        return atomic;
      }
      const rows0 = created.map((t) => ({ ...taskRow(t), id: t.id, family_id: f, created_by: userId }));
      let ins = await supabase.from('tasks').insert(rows0);
      if (missingRoutineColumn(ins.error)) ins = await supabase.from('tasks').insert(rows0.map(withoutRoutine));
      if (ins.error) return ins;
      // Yalnız ebeveyne atanan görevde çocuk ataması yok (ortak akislar.md 18)
      const rows = created.flatMap((t) => assignmentRows(f, t.id, t.assignments));
      const a = rows.length ? await supabase.from('task_assignments').insert(rows) : { error: null };
      if (!a.error) { onSaved?.(ids); if (opt.parents) opt.parentsSaved?.(ids, false); }
      return a;
    }, { afterScreen: !opt.stay, gate: 'tasks', undo: () => setTasks((p) => [...p.filter((t) => !mine.has(t.id)), ...had]) });
  }, [run, userId]);

  const updateTask = useCallback((id: string, patch: Partial<Task>, opt: TaskSaveOpt = {}) => {
    const f = fid.current;
    if (!f) { noFamily(); return Promise.resolve(false); }
    const also = opt.also ?? [];
    const patches: Record<string, Partial<Task>> = { ...Object.fromEntries(also.map((x) => [x.id, x.patch])), [id]: patch };
    // Yalnız değişen alanların eski değeri: bu sırada gelen başka değişiklik geri alınmaz
    const before = Object.fromEntries(tasksRef.current.filter((t) => t.id in patches)
      .map((t) => [t.id, Object.fromEntries(Object.keys(patches[t.id]).map((k) => [k, t[k as keyof Task]]))]));
    setTasks((p) => p.map((t) => (t.id in patches ? { ...t, ...patches[t.id] } : t)));
    return run(async () => {
      const row = taskRow(patch);
      const atomic = await saveTasksAtomic([{ id, task: row, children: patch.assignments, parents: opt.parents }, ...also.map((x) => ({ id: x.id, task: taskRow(x.patch) }))]);
      if (atomic) {
        if (!atomic.error && opt.parents) opt.parentsSaved?.([id], true);
        return atomic;
      }
      if (Object.keys(row).length) {
        const up = await supabase.from('tasks').update(row).eq('id', id);
        if (up.error) return up;
      }
      for (const x of also) {
        const up = await supabase.from('tasks').update(taskRow(x.patch)).eq('id', x.id);
        if (up.error) return up;
      }
      if (patch.assignments) {
        const keep = patch.assignments.map((a) => a.childId);
        let del = supabase.from('task_assignments').delete().eq('task_id', id);
        if (keep.length) del = del.not('child_id', 'in', `(${keep.join(',')})`);
        const d = await del;
        if (d.error) return d;
        // Yalnız ebeveyne atanan görevde çocuk satırı yok: boş yazma yapılmaz
        const u = patch.assignments.length
          ? await supabase.from('task_assignments').upsert(assignmentRows(f, id, patch.assignments)) : { error: null };
        if (!u.error && opt.parents) opt.parentsSaved?.([id], false);
        return u;
      }
      if (opt.parents) opt.parentsSaved?.([id], false);
      return { error: null };
    }, { afterScreen: !opt.stay, gate: 'tasks', undo: () => setTasks((p) => p.map((t) => (t.id in before ? { ...t, ...before[t.id] } : t))) });
  }, [run]);

  // Sürükle-bırak: bu görevlerin mevcut sıra değerleri yeni sıraya göre yeniden dağıtılır;
  // listede olmayan (başka günlerdeki) görevlerin yeri değişmez.
  const reorderTasks = useCallback((orderedIds: string[]) => {
    const current = tasksRef.current;
    const slots = orderedIds
      .map((id) => current.find((t) => t.id === id)?.sortOrder)
      .filter((x): x is number => x !== undefined)
      .sort((a, b) => a - b);
    if (slots.length !== orderedIds.length) return;
    // Aynı değer varsa ayır
    for (let i = 1; i < slots.length; i++) if (slots[i] <= slots[i - 1]) slots[i] = slots[i - 1] + 0.001;
    const next: Record<string, number> = {};
    orderedIds.forEach((id, i) => { next[id] = slots[i]; });
    const changed = orderedIds.filter((id) => current.find((t) => t.id === id)!.sortOrder !== next[id]);
    if (!changed.length) return;
    const was = Object.fromEntries(current.filter((t) => t.id in next).map((t) => [t.id, t.sortOrder]));
    setTasks((p) => p.map((t) => (t.id in next ? { ...t, sortOrder: next[t.id] } : t)).sort(bySortOrder));
    run(async () => {
      const results = await Promise.all(
        changed.map((id) => supabase.from('tasks').update({ sort_order: next[id] }).eq('id', id)),
      );
      return results.find((r) => r.error) ?? { error: null };
    }, { gate: 'tasks', undo: () => setTasks((p) => p.map((t) => (t.id in was ? { ...t, sortOrder: was[t.id] } : t)).sort(bySortOrder)) });
  }, [run]);

  const deleteTask = useCallback((id: string) => {
    track('task.delete');
    const task = tasksRef.current.find((t) => t.id === id);
    const marks = Object.fromEntries(Object.entries(completionsRef.current).filter(([k]) => k.startsWith(`${id}|`)));
    setTasks((p) => p.filter((t) => t.id !== id));
    setCompletions((p) => {
      const n: Completions = {};
      Object.entries(p).forEach(([k, v]) => { if (!k.startsWith(`${id}|`)) n[k] = v; });
      return n;
    });
    return run(() => supabase.from('tasks').delete().eq('id', id), { gate: 'tasks', undo: () => {
      if (task) setTasks((p) => (p.some((t) => t.id === id) ? p : [...p, task].sort(bySortOrder)));
      setCompletions((p) => ({ ...marks, ...p }));
    } });
  }, [run]);

  const review = useCallback(async (key: string, decision: ReviewStatus, extra: ReviewExtra = {}) => {
    if (decision === 'pending') track('task.review_undo');
    else track('task.review', { approve: decision === 'approved', decision, ...(extra.motivation ? { motivation: extra.motivation } : {}) });
    const [taskId, childId, date] = key.split('|');
    if (!tasksRef.current.some((t) => t.id === taskId)) return false; // hesap değişti ya da adım silindi: kalan toplu onaylar gitmez
    const resolve = notificationResolver();
    const prev = completionsRef.current[key];
    setCompletions((p) => ({ ...p, [key]: decision }));
    // Onay da ret de aynı RPC ile (ortak/sozlesme/durumlar.md D2). Ret kaydı silinmez: çocuk oyunda "reddedildi" ve notu görür.
    const base = { p_task_id: taskId, p_child_id: childId, p_date: date, p_status: decision, p_note: extra.note?.trim() || null };
    const more = extra.motivation != null || extra.stones != null;
    const full = more ? { ...base, p_motivation: extra.motivation ?? null, p_stones: decision === 'approved' ? extra.stones ?? null : null } : base;
    // Ekranın gördüğü durum (yoksa 'none') sunucuya gider: adım bu arada geri çekildiyse ya da öteki ebeveyn karar verdiyse
    // sunucu reddeder (ipucu review_conflict). Sunucu bu alanı henüz bilmiyorsa (PGRST202) eski çağrıya düşülür.
    const { error } = await gate.completions.write(async () => {
      let res = await supabase.rpc('review_completion', { ...full, p_expected: extra.expected ?? prev ?? 'none' });
      if (res.error?.code === 'PGRST202') res = await supabase.rpc('review_completion', full);
      // Sunucu henüz eski (öneri 20261027130000 uygulanmadı): motivasyon/taş olmadan yeniden dene; "Tekrar dene" yok
      if (res.error?.code === 'PGRST202' && more && decision !== 'retry') res = await supabase.rpc('review_completion', base);
      return res;
    });
    if (error?.hint === 'review_conflict') {
      setCompletions((p) => { const n = { ...p }; if (prev) n[key] = prev; else delete n[key]; return n; });
      Alert.alert('Adımın durumu değişti', 'Liste yenileniyor. Güncel durumuna bakıp yeniden karar verebilirsin.');
      refreshRef.current?.();
      return false;
    }
    if (!error) {
      if (decision === 'pending') return true; // geri alma: kapanan bildirim yok
      const pending = Object.entries(completionsRef.current).some(([k, status]) =>
        k !== key && status === 'pending' && k.endsWith(`|${childId}|${date}`));
      resolve({ kind: 'review', taskId, childId, date, pending });
      return true;
    }
    setCompletions((p) => { const n = { ...p }; if (prev) n[key] = prev; else delete n[key]; return n; });
    const old = decision === 'retry' && (error.code === 'PGRST202' || /Geçersiz durum|completions_status_check/.test(error.message));
    Alert.alert('Kaydedilemedi',
      old ? '"Tekrar dene" şu an kullanılamıyor. Şimdilik onaylayabilir ya da reddedebilirsin.' : errorText(error));
    return false;
  }, []);

  const toggleSaved = useCallback((templateId: string) => {
    const f = fid.current;
    if (!f) { noFamily(); return; }
    const row = savedRows.find((r) => r.template_key === templateId);
    if (row?.is_custom) {
      const saved = !row.saved;
      const put = (v: boolean) => setSavedRows((p) => p.map((r) => (r.id === row.id ? { ...r, saved: v } : r)));
      put(saved);
      run(() => supabase.from('saved_templates').update({ saved }).eq('id', row.id), { gate: 'saved', undo: () => put(!saved) });
    } else if (row) {
      setSavedRows((p) => p.filter((r) => r.id !== row.id));
      run(() => supabase.from('saved_templates').delete().eq('id', row.id), { gate: 'saved', undo: () => setSavedRows((p) => (p.some((r) => r.id === row.id) ? p : [...p, row])) });
    } else {
      const r = { id: uuid(), family_id: f, template_key: templateId, is_custom: false, saved: true, created_by: userId };
      setSavedRows((p) => [...p, r]);
      run(() => supabase.from('saved_templates').insert(r), { gate: 'saved', undo: () => setSavedRows((p) => p.filter((x) => x.id !== r.id)) });
    }
  }, [savedRows, run, userId]);

  const addCustomTemplate = useCallback((t: CustomTemplateInput) => {
    track('template.custom');
    const f = fid.current;
    const id = uuid();
    if (!f) { noFamily(); return id; }
    const r = {
      id, family_id: f, template_key: id, is_custom: true, saved: true, created_by: userId,
      title: t.title, emoji: t.emoji, category: t.category, difficulty: t.difficulty, skill: categorySkill[t.category],
    };
    setSavedRows((p) => [...p, r]);
    run(() => supabase.from('saved_templates').insert(r), { gate: 'saved', undo: () => setSavedRows((p) => p.filter((x) => x.id !== id)) });
    return id;
  }, [run, userId]);

  const sendMessage = useCallback((childId: string, text: string) => {
    track('message.send', { kind: 'text' });
    const f = fid.current;
    if (!f || !userId) { noFamily(); return; }
    const m: Message = { id: uuid(), childId, text, at: new Date().toISOString(), sender: 'parent', kind: 'text' };
    setMessages((p) => [...p, m]);
    run(() => supabase.from('messages').insert({
      id: m.id, family_id: f, child_id: childId, sender: 'parent', sender_id: userId, kind: 'text', body: text,
    }));
  }, [run, userId]);

  const sendSticker = useCallback((childId: string, key: string) => {
    track('message.send', { kind: 'sticker' });
    const f = fid.current;
    if (!f || !userId) { noFamily(); return; }
    const m: Message = { id: uuid(), childId, text: key, at: new Date().toISOString(), sender: 'parent', kind: 'sticker' };
    setMessages((p) => [...p, m]);
    run(() => supabase.from('messages').insert({
      id: m.id, family_id: f, child_id: childId, sender: 'parent', sender_id: userId, kind: 'sticker', body: key,
    }));
  }, [run, userId]);

  // Sohbet açılınca çocuğun mesajları okundu (çocuk oyunda "görüldü"yü görebilir)
  const markThreadRead = useCallback((childId: string) => {
    const resolve = notificationResolver();
    resolve({ kind: 'thread', childId });
    const unread = messagesRef.current.filter((m) => m.childId === childId && m.sender === 'child' && !m.readAt);
    if (!unread.length) return;
    // Yalnız ekranda gösterilen en yeni iletiye kadar (sunucudan gelen created_at metni): çağrı sürerken gelen ileti
    // görülmeden okundu sayılmaz. Sunucu p_until'i bilmiyorsa (PGRST202) eskisi gibi.
    // Biçimler (REST / Realtime) farklı olabilir: zamanla karşılaştır, sunucunun metnini aynen gönder
    const until = unread.reduce((x, m) => (microsOf(m.at) > microsOf(x) ? m.at : x), unread[0].at);
    const shown = new Set(unread.map((m) => m.id));
    const at = new Date().toISOString();
    setMessages((p) => p.map((m) => (shown.has(m.id) ? { ...m, readAt: at } : m)));
    (async () => {
      const { error } = await supabase.rpc('mark_messages_read', { p_child_id: childId, p_until: until });
      if (error?.code === 'PGRST202') await supabase.rpc('mark_messages_read', { p_child_id: childId });
    })().catch(() => {});
  }, []);

  // Fotoğraf / ses: önce Storage'a yükle, sonra mesaj kaydını ekle.
  // Ekranda yerel dosya hemen görünür; hata olursa mesaj geri alınır.
  const sendMedia = useCallback(async (
    childId: string, localUri: string, kind: 'image' | 'audio', imageType: string | undefined, durationMs?: number,
  ) => {
    track('message.send', { kind });
    const f = fid.current;
    if (!f || !userId) { noFamily(); return; }
    const id = uuid();
    const m: Message = {
      id, childId, text: '', at: new Date().toISOString(), sender: 'parent', kind,
      mediaUrl: localUri, durationMs,
    };
    setMessages((p) => [...p, m]);
    sendingIds.current.add(id);
    try {
      const { body, extension, contentType } = kind === 'audio'
        ? await readRecording(localUri)
        : { body: stripPhotoMeta(await readFileBytes(localUri)), extension: extFor(imageType ?? ''), contentType: imageType ?? 'image/jpeg' };
      let path = `${f}/${id}.${extension}`;
      setMessages((p) => p.map((x) => x.id === id ? { ...x, mediaPath: path } : x));
      const up = await supabase.storage.from(MAIL_BUCKET).upload(path, body, { contentType, upsert: false });
      if (up.error) throw up.error;
      const insert = () => supabase.from('messages').insert({
        id, family_id: f, child_id: childId, sender: 'parent', sender_id: userId, kind,
        media_path: path, duration_ms: durationMs ?? null,
      });
      let ins = await insert();
      // Dosya bu arada temizlik kuyruğuna girdiyse (ipucu media_gone) yeni adla bir kez yeniden yüklenir
      if (ins.error && (ins.error as { hint?: string }).hint === 'media_gone') {
        path = `${f}/${id}-${Date.now()}.${extension}`;
        const again = await supabase.storage.from(MAIL_BUCKET).upload(path, body, { contentType, upsert: false });
        if (again.error) throw again.error;
        setMessages((p) => p.map((x) => x.id === id ? { ...x, mediaPath: path } : x));
        ins = await insert();
      }
      if (ins.error) {
        await supabase.storage.from(MAIL_BUCKET).remove([path]);
        throw toAppError(ins.error);
      }
    } catch (e) {
      setMessages((p) => p.filter((x) => x.id !== id));
      Alert.alert('Gönderilemedi', errorText(e));
    } finally {
      sendingIds.current.delete(id);
    }
  }, [userId]);

  const sendPhoto = useCallback(
    (childId: string, localUri: string, mimeType?: string) =>
      sendMedia(childId, localUri, 'image', mimeType?.startsWith('image/') ? mimeType : 'image/jpeg'),
    [sendMedia],
  );

  const sendVoice = useCallback(
    (childId: string, localUri: string, durationMs: number) =>
      sendMedia(childId, localUri, 'audio', undefined, Math.round(durationMs)),
    [sendMedia],
  );

  const issueCode = useCallback(async (kind: 'parent' | 'child', childId?: string): Promise<IssuedCode> => {
    track('invite.create', { kind });
    const { data, error } = await supabase.rpc('create_invite_code', { p_kind: kind, p_child_id: childId ?? null });
    const row = Array.isArray(data) ? data[0] : data;
    if (error) throw toAppError(error);
    if (!row) throw new Error('Kod üretilemedi');
    return { code: row.code, expiresAt: row.expires_at };
  }, []);

  const createInviteCode = useCallback(async () => {
    const c = await issueCode('parent');
    setInviteCodes((p) => [...p, { code: c.code, createdAt: new Date().toISOString(), expiresAt: c.expiresAt }]);
    return c;
  }, [issueCode]);

  const createChildCode = useCallback((childId: string) => issueCode('child', childId), [issueCode]);

  // İkinci ebeveyn: davet koduyla aileye katıl
  const joinFamily = useCallback(async (code: string) => {
    track('family.join');
    // Kod hatası (süresi doldu / kullanıldı / çok deneme) açık metinle gelir: ortak/sozlesme/durumlar.md 11
    const before = fid.current;
    // Onay penceresi açıkken başka sekmeden hesap değişmiş olabilir: istek o hesabın ailesini değiştirirdi
    const { data: now0 } = await supabase.auth.getSession();
    if (!now0.session) throw new Error('network');
    if (now0.session.user.id !== userId) throw new AppError('Bu sırada başka bir hesaba geçildi. Kodu o hesapta yeniden yaz.', 'account_changed');
    const { data, error } = await supabase.rpc('join_family', { p_code: code.trim().toUpperCase() });
    // Ret yanıtı 400 ile gelir; gövdeyle dönerse de başarı sayılmaz
    const r = data as { family_id?: string; message?: string; hint?: string } | null;
    let now = r?.family_id;
    if (error || !r?.family_id) {
      const refused = error ? toAppError(error) : toAppError({ message: r?.message ?? 'Aileye katılamadın. Yeni kod iste ve yeniden dene.', hint: r?.hint });
      // Yanıt yolda kaybolduysa (ya da ikinci denemede "kullanıldı" denirse) katılma olmuş olabilir: üyelik okunur
      if (!NETWORK.test(refused.message) && refused.hint !== 'used') throw refused;
      const { data: p } = await supabase.from('profiles').select('family_id, invited_by').eq('id', userId!).maybeSingle();
      if (!before || !p?.invited_by || p.family_id === before) throw refused;
      now = p.family_id;
    }
    if (uidRef.current !== userId) return; // yanıt beklerken hesap değişti: o hesabın verisine dokunulmaz
    if (now !== before) { forgetFamily(); fid.current = now!; setFamilyId(now!); }
    tries.current = 0;
    // Katılma bitti: buradaki okuma hatası "katılamadın" diye görünmez, birazdan yeniden okunur
    try {
      for (let n = 0; n < 3 && !(await refresh()); n++) await new Promise((r) => setTimeout(r, 1200));
    } catch { retryLater(); }
    refreshSessions().catch(() => {});
    setJoinCount((n) => n + 1);
  }, [refresh, forgetFamily, userId]);

  // Aynı hesap başka cihazda aile değiştirmiş olabilir: bellekteki kimlikle sorulan çocuk sayısı boş döner, onay atlanırdı
  const currentFamily = useCallback(async () => {
    const { data, error } = await supabase.from('profiles').select('family_id').eq('id', userId!).maybeSingle();
    if (error || !data?.family_id) throw new Error('network');
    if (data.family_id !== fid.current) await refreshRef.current();
    if (data.family_id !== fid.current) throw new Error('network');
    return data.family_id as string;
  }, [userId]);

  const familyChildCount = useCallback(async () => {
    const f = fid.current;
    if (!f) { refreshRef.current(); throw new Error('network'); } // aile bilgisi okunmadan karar verilmez
    const { data, error } = await supabase.from('children').select('id').eq('family_id', f);
    if (error || !data) throw new Error('network');
    return data.length;
  }, []);

  // Ailede başka ebeveyn var mı?
  const isOnlyParent = useCallback(async () => {
    const f = fid.current;
    if (!f) return true;
    const { count, error } = await supabase.from('profiles').select('id', { count: 'exact', head: true }).eq('family_id', f);
    if (error) throw new Error(error.message || 'network'); // HEAD yanıtında ileti boş gelir
    return (count ?? 0) <= 1;
  }, []);

  // Aileden ayrıl: yalnız kendi üyeliği biter, sunucu yeni boş aile verir. Tek ebeveynse sunucu reddeder.
  // true = ayrıldı; false = yanıt yolda kayboldu, sonuç da okunamadı ("ayrılamadın" denmez, ayrılmış olabilir)
  const leaveFamily = useCallback(async () => {
    track('family.leave');
    const before = fid.current;
    const { data, error } = await supabase.rpc('family_leave');
    let left = !error && !!(data as { family_id?: string } | null)?.family_id;
    if (!left) {
      const refused = toAppError(error ?? { message: 'Aileden ayrılamadın. Birazdan yeniden dene.' });
      if (refused.hint === 'mfa_required') throw refused;
      // Üyelik okunur: aile değiştiyse işlem olmuştur (kaybolan yanıt ya da ikinci deneme). Sunucu hiç yanıt vermediyse iş
      // sürüyor olabilir, birkaç kez bakılır.
      const lost = !refused.code;
      let family: string | null | undefined;
      for (let n = 0; n < (lost ? 3 : 1) && !left; n++) {
        if (n) await new Promise((r) => setTimeout(r, 1500));
        const { data: p } = await supabase.from('profiles').select('family_id').eq('id', userId!).maybeSingle();
        family = p?.family_id;
        left = !!family && family !== before;
      }
      if (!left && (family || !lost)) throw refused;
    }
    // Eski ailenin verisi ekranda bir an bile kalmasın
    forgetFamily();
    refreshSessions().catch(() => {});
    setReady(false); setSetupCompleted(null); // App, profili yeniden okuyunca başlangıcı (ayrılmadıysa sekmeleri) açar
    // Ayrılma bitti: buradaki okuma hatası "ayrılamadın" diye görünmez, birazdan yeniden okunur
    try { await refresh(); } catch { retryLater(); }
    return left;
  }, [refresh, forgetFamily, userId]);

  // Hesabı ve (tek ebeveynse) ailenin tüm verisini kalıcı olarak sil
  // Klasörü alt klasörleriyle birlikte boşalt (Storage listesinde klasörlerin id'si yoktur)
  const removeFolder = async (bucketName: string, prefix: string): Promise<void> => {
    const bucket = supabase.storage.from(bucketName);
    for (;;) {
      const { data, error } = await bucket.list(prefix, { limit: 100 });
      if (error) throw new Error(error.message);
      const files = (data ?? []).filter((o: any) => o.id);
      const folders = (data ?? []).filter((o: any) => !o.id);
      for (const d of folders) await removeFolder(bucketName, `${prefix}/${d.name}`);
      if (!files.length) break;
      const rm = await bucket.remove(files.map((o) => `${prefix}/${o.name}`));
      if (rm.error) throw new Error(rm.error.message);
      if (!rm.data?.length) break; // silinemeyen dosya kaldıysa döngüye girme
    }
  };

  const deleteAccount = useCallback(async (uid: string, apple?: AppleGrant) => {
    const f = fid.current;
    // Silme isteğinden hemen önce: beklerken hesap değiştiyse yeni hesap silinmez
    const same = async () => {
      if ((await supabase.auth.getSession()).data.session?.user.id !== uid) throw new AppError('Bu arada başka bir hesapla giriş yapılmış. Hesabın silinmedi.');
    };
    // Sunucu medyayı kendisi temizliyorsa (bayrak account_media_purge): önce hesap silinir, uygulama dosya silmez; silme
    // reddedilirse hiçbir dosya gitmez. Bayrak kapalıyken (eski sunucu) dosyalar önce silinir, yoksa temizlenmeden kalırdı.
    let purge: boolean;
    try { purge = await flagFresh('account_media_purge'); }
    catch { throw new AppError('Bağlantı kurulamadı. Hesabın silinmedi; biraz sonra yeniden dene.'); }
    await same();
    const removeMedia = !purge && f && (await isOnlyParent());
    if (apple?.code) {
      const state = await mfaState();
      const current = (await supabase.auth.getSession()).data.session?.user.id;
      const step = appleDeleteStep(uid, current, state, Date.now() - apple.receivedAt);
      if (step === 'changed') throw new AppError('Bu arada başka bir hesapla giriş yapılmış. Hesabın silinmedi.');
      if (step === 'error') throw new AppError('Güvenlik bilgileri okunamadı. Tekrar dene.');
      if (step === 'verify') throw new AppError('Doğrulama kodunu gir.', 'mfa_required');
      if (step === 'restart') throw new AppError('Apple ile yeniden giriş yapıp tekrar dene.', 'recent_login_required');
      // Tek kullanımlık kodu isteği beklemeden tüket. İzin kaldırılamasa da silme sürer (TN3194).
      const code = apple.code;
      apple.code = '';
      await supabase.functions.invoke('apple-revoke', { body: { app: 'com.parentapp.ios', code } }).catch(() => {});
    }
    if (removeMedia && f) {
      await same();
      // Storage dosyaları veritabanından silinemez; önce Storage API ile silinir:
      // mesaj medyası ve çocuk fotoğrafları ('mail', alt klasör avatars/ dahil), zor an sesleri ('abc')
      await removeFolder(MAIL_BUCKET, f);
      await removeFolder('abc', f);
    }
    await same();
    const { error } = await supabase.rpc('delete_account');
    if (error) throw toAppError(error); // ipucu (ör. recent_login_required) ekranda kullanılır
  }, [isOnlyParent]);

  const savedIds = useMemo(() => savedRows.filter((r) => r.saved).map((r) => r.template_key as string), [savedRows]);

  const customTemplates = useMemo<Template[]>(
    () => savedRows.filter((r) => r.is_custom).map((r) => ({
      id: r.template_key, title: r.title, emoji: r.emoji ?? '⭐', category: toCategory(r.category),
      categories: [toCategory(r.category)], difficulty: r.difficulty as Difficulty,
      coins: difficultyMeta[r.difficulty as Difficulty]?.coins ?? 5,
      // Eski kayıtta serbest metin olabilir; anahtar değilse kategorinin becerisi
      skill: r.skill && r.skill in skillLabels ? r.skill : categorySkill[toCategory(r.category)], sort: -1, custom: true,
    })),
    [savedRows],
  );

  const allTemplates = useMemo(() => [...customTemplates, ...baseTemplates], [customTemplates]);

  const value: Store = {
    ready, familyId, setupCompleted, joinedFamily, joinCount, currentFamily, familyChildCount,
    parent, children, tasks, completions, messages, savedIds, customTemplates, inviteCodes,
    addChild, renameChild, setChildAvatar, setChildAgeBand, childBalance, unlinkChildDevice, saveNickname, updateParent, addTasks, reorderTasks, updateTask, deleteTask, review,
    toggleSaved, addCustomTemplate, allTemplates, sendMessage, sendSticker, markThreadRead, sendPhoto, sendVoice, createInviteCode, createChildCode, joinFamily, refresh,
    isOnlyParent, leaveFamily, deleteAccount,
  };
  return <Ctx.Provider value={value}>{kids}</Ctx.Provider>;
}

export const useStore = () => {
  const v = useContext(Ctx);
  if (!v) throw new Error('StoreProvider eksik');
  return v;
};

export { fromISO, toISO, todayISO };
