// ÖNİZLEME İÇİN DENEME VERİTABANI
// Web önizlemesi derlenirken src/lib/supabase.ts yerine bu dosya kullanılır
// (bkz. preview/build.sh). Supabase istemcisinin uygulamada kullanılan kısmını
// taklit eder; veriler tarayıcıda (localStorage) saklanır. Uygulamanın
// gerçek sürümünde kullanılmaz.

import type { SupabaseClient } from '@supabase/supabase-js';
import { TRAINING_TABLES, seedTraining } from './demo-training';
import { BEHAVIOR_TABLES, seedBehaviors } from './demo-behaviors';

type Row = Record<string, any>;
type Err = { message: string; code?: string } | null;
type Db = { users: Row[]; blobs: Record<string, string>; sessions: Record<string, Row | null> } & Record<string, any>;

// ParentApp ve ClinicApp önizlemeleri aynı sayfada (aynı tarayıcı deposunda) birlikte çalışabilir:
// veri ortak, oturum her uygulamaya ayrı. Uygulama adını paketleyici yazar (window.__PREVIEW_APP__).
const APP: string = (globalThis as any).__PREVIEW_APP__ ?? 'parent';
const KEY = 'pofi-onizleme-v14';
// Klinik önizlemesine (ClinicApp penceresinin "ClinicApp Önizleme" sayfası, uzman + ebeveyn yan yana) konan app.html
// `PREVIEW_SHARED=1 bash preview/build.sh` ile derlenir: depo anahtarı ClinicApp'inkiyle aynı olur ve seans örnek verisini
// ClinicApp kurar (onunki daha zengin: oda, paket, çalışma saatleri). Tek başına önizlemede false.
const SHARED_WITH_CLINIC = false;
const TABLES = ['profiles', 'families', 'children', 'tasks', 'task_assignments', 'completions', 'messages', 'saved_templates', 'invite_codes',
  'clinics', 'clinicians', 'clinic_invites', 'clinic_links', 'clinic_notes', 'clinic_goals', 'goal_ratings', 'abc_events',
  'clinic_task_suggestions', 'family_subscriptions', 'notifications', 'push_tokens', 'rewards', 'reward_requests', 'sun_stone_ledger',
  'care_modules', 'care_module_logs', 'clinic_link_history', 'intake_answers',
  'parent_assignments', 'parent_completions', 'parent_stone_ledger', 'gift_items', 'child_gifts',
  'legal_documents', 'legal_acceptances', 'kvkk_requests',
  'parent_lessons', 'parent_lesson_assignments', 'parent_lesson_progress', 'parent_lesson_practice', 'clinic_sessions',
  'behavior_none_days', ...TRAINING_TABLES, ...BEHAVIOR_TABLES];

const uuid = () =>
  'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    return (c === 'x' ? r : (r & 0x3) | 0x8).toString(16);
  });
const now = () => new Date().toISOString();
const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const day = (n: number) => { const d = new Date(); d.setDate(d.getDate() + n); return iso(d); };
const ago = (min: number) => new Date(Date.now() - min * 60e3).toISOString();
// Çocuğa bildirim açık gelir (ortak öneri 20261227100000_child_push_default_on.sql): çocuk eklenince satırı yazılır
const childPushOn = (c: Row): Row => ({ child_id: c.id, family_id: c.family_id, enabled: true, quiet_from: '20:30:00', quiet_to: '07:00:00',
  school_quiet: true, reminder_cap: 2, reminders_paused_until: null, updated_by: null, updated_at: now() });

/* ---------- Örnek ebeveyn dersleri (yalnız önizleme; gerçek içerik sonra, ortak akislar.md 22) ---------- */
const DEMO_LESSONS = [
  { key: 'fark_et', title: 'Fark et ve söyle', summary: 'İstediğin davranışı görünce adıyla söyle.', minutes: 4, position: 1,
    try_text: 'Bu hafta günde üç kez, çocuğun istediğin bir şeyi yaptığı anı yakala ve ne yaptığını söyle: "Ayakkabılarını rafa koymuşsun."',
    body_md: '## Neden işe yarar?\nÇocuklar en çok ilgi gören davranışı tekrar eder. "Aferin" yerine **ne yaptığını** söylemek, hangi davranışı beğendiğini açıkça gösterir.\n\n## Nasıl?\n- Davranışı gördüğün anda söyle, sonraya bırakma.\n- Kısa ve somut ol: "Kardeşine sıra verdin."\n- Abartma; sakin ve içten bir ses yeter.\n\n## Dikkat\nÖvgüyü bir istekle bitirme ("…ama keşke hep böyle yapsan"). Övgü kendi başına kalsın.' },
  { key: 'kisa_net', title: 'Kısa ve net iste', summary: 'Tek adımlı, yakından ve olumlu cümleyle iste.', minutes: 3, position: 2,
    try_text: 'Bir isteği çocuğunun yanına gidip göz hizasında, tek cümleyle söyle: "Çantanı kapının yanına koy."',
    body_md: '## Neden işe yarar?\nUzak, uzun ya da soru biçimindeki istekler ("Odanı toplar mısın artık?") kolayca duyulmaz.\n\n## Nasıl?\n- Yanına git, adını söyle, göz göze gel.\n- **Ne yapmasını** istediğini söyle; ne yapmamasını değil.\n- Bir seferde tek adım.\n- Sonra birkaç saniye bekle.' },
  { key: 'once_sonra', title: 'Önce–sonra', summary: 'Sevdiği etkinliği yapılacak işin arkasına koy.', minutes: 4, position: 3,
    try_text: 'Günün zor bir geçişinde dene: "Önce dişlerini fırçala, sonra masal okuyalım."',
    body_md: '## Neden işe yarar?\nSıra açık olunca pazarlık azalır; çocuk ne olacağını bilir.\n\n## Nasıl?\n- "Sonra"yı gerçekten olacak, küçük bir şey seç.\n- Önce gelen işi kısa tut.\n- İş bitince sözünü hemen tut.' },
  { key: 'sakin_bekle', title: 'Sakin kal, kısa konuş', summary: 'Zor anda az söz, sakin ses.', minutes: 5, position: 4,
    try_text: 'Bu hafta zor bir anda konuşmayı tek cümleye indir ve önce kendi nefesini yavaşlat.',
    body_md: '## Neden işe yarar?\nZor anda uzun açıklama çocuğa ulaşmaz; sakin bir yetişkin ortamı da sakinleştirir.\n\n## Nasıl?\n- Önce dur, bir nefes al.\n- Tek cümle: "Kızgınsın. Yanındayım."\n- Konuşmayı sakinleşince yap.' },
];
// Örnek randevular (öneri 20261105100000_sessions.sql; ParentApp yalnız family_* işlevleriyle görür)
// Rapor Aşama 2 (ortak öneri 20261202110000_report_phase2): ABC davranışına uzmanın tetikleyici / sonuç listesi. Davranış verisi ClinicApp
// önizlemesiyle ortak (demo-behaviors.ts kopya); alan yoksa burada bir kez eklenir, ClinicApp önizlemesi bilinmeyen alanı yok sayar.
function seedBehaviorOptions(x: Db) {
  x.behavior_none_days = x.behavior_none_days ?? [];
  // "Bugün olmadı" örnek günleri (ana ekrandaki şerit boş, ✓ ve ● üçünü de göstersin); bir kez
  if (!x.noneSeeded) {
    x.noneSeeded = true;
    const link = (x.clinic_links ?? []).find((l: Row) => l.id === 'demo-link');
    const list = (x.clinic_target_behaviors ?? []).filter((r: Row) => r.link_id === 'demo-link' && !r.archived && r.parent_logging);
    const offs: Record<string, number[]> = { abc: [2, 3], frequency: [1, 2, 3, 5], duration: [1] };
    if (link) for (const t of list) for (const n of offs[t.log_type] ?? []) {
      const d = new Date(); d.setDate(d.getDate() - n);
      const day = iso(d);
      const busy = (x.behavior_incidents ?? []).some((i: Row) => i.behavior_id === t.id && iso(new Date(i.occurred_at)) === day);
      if (!busy) x.behavior_none_days.push({ id: uuid(), behavior_id: t.id, behavior_title: t.title, day, link_id: link.id, family_id: link.family_id,
        child_id: link.child_id, created_by: 'demo-parent', created_at: new Date().toISOString() });
    }
  }
  const b = (x.clinic_target_behaviors ?? []).find((r: Row) => r.link_id === 'demo-link' && r.log_type === 'abc' && !r.archived);
  if (!b || b.antecedent_options !== undefined) return;
  b.antecedent_options = ['Ekran süresi bitti', 'Oyunun ortasında kapatıldı', 'Yemek ya da banyo saati geldi', 'Kardeşi tableti istedi'];
  b.consequence_options = ['Ek süre verildi', 'Sakince bekledik', 'Başka bir etkinliğe geçtik', 'Ayrıcalık kaldırıldı'];
}

function seedSessions(x: Db) {
  if (x.sessions_seeded || x.sessionsSeeded || SHARED_WITH_CLINIC) return; // sessionsSeeded: ClinicApp önizlemesi kurdu
  x.sessions_seeded = true;
  const link = (x.clinic_links ?? []).find((l: Row) => l.id === 'demo-link' && l.status === 'active');
  if (!link) return;
  const at = (days: number, h: number, m = 0) => { const d = new Date(); d.setDate(d.getDate() + days); d.setHours(h, m, 0, 0); return d.toISOString(); };
  const base = { link_id: link.id, clinic_id: link.clinic_id, clinician_id: link.clinician_id, duration_min: 45, kind: 'individual', mode: 'in_person',
    room: 'Oda 2', location: 'Kadıköy', family_response: null, family_note: null, booked_by: 'clinic', offer_expires_at: null, series: true };
  x.clinic_sessions.push(
    { ...base, id: 'demo-ses-1', starts_at: at(-14, 15), status: 'done' },
    { ...base, id: 'demo-ses-2', starts_at: at(-7, 15), status: 'late_cancel' },
    { ...base, id: 'demo-ses-3', starts_at: at(1, 15), status: 'planned' },
    { ...base, id: 'demo-ses-4', starts_at: at(8, 15), status: 'planned', family_response: 'ok' },
    { ...base, id: 'demo-ses-5', starts_at: at(3, 11), status: 'offered', series: false, offer_expires_at: at(2, 12), kind: 'parent', mode: 'online', room: null, location: null },
  );
}
function seedLessons(x: Db) {
  if (x.lessons_seeded) return;
  x.lessons_seeded = true;
  x.parent_lessons = DEMO_LESSONS.map((l) => ({ ...l, domain: 'general', sources: '', status: 'published', updated_at: now() }));
  const link = (x.clinic_links ?? []).find((l: Row) => l.id === 'demo-link' && l.status === 'active');
  if (link) x.parent_lesson_assignments.push({ id: 'demo-lesson-asg', clinic_id: link.clinic_id, link_id: link.id, family_id: link.family_id,
    lesson_key: 'kisa_net', note: 'Sabah hazırlığında deneyelim; haftaya konuşuruz.', status: 'active', assigned_by: link.clinician_id, created_at: ago(1440) });
}

/* ---------- Örnek aile ---------- */

function seed(): Db {
  const U = 'demo-user', F = 'demo-family';
  const db: Db = { users: [], blobs: {}, sessions: {} };
  TABLES.forEach((t) => { db[t] = []; });
  db.users.push({ id: U, email: 'demo@parentapp.app', password: '12345678' });
  db.families.push({ id: F, name: 'Ailem', created_at: now(), trial_started_at: ago(2 * 1440) });
  // Abonelik anahtarı (sunucuda app_config.billing). Önizlemede tarayıcı konsolundan değiştirilebilir.
  db.billing = { enforce: false, trial_days: 14, free_max_tasks: 3, free_max_children: 1 };
  db.profiles.push({ id: U, family_id: F, nickname: 'Anne', name: 'Ayşe', avatar: 'kadın', created_at: now(), setup_completed_at: now() });
  db.children.push(
    { id: 'c-nazli', family_id: F, name: 'Nazlı', avatar: 'flamingo', gender: 'kız', birthday: '2018-04-12', age_band: 'A', user_id: 'demo-child', coins_spent: 15, created_at: ago(9000) },
    { id: 'c-arven', family_id: F, name: 'Arven', avatar: 'keçi', gender: 'erkek', birthday: '2020-09-03', user_id: null, created_at: ago(8000) },
  );
  db.child_push_settings = db.children.map(childPushOn);
  const task = (id: string, title: string, emoji: string, skill: string, start: number, recurring: boolean, reminder: string | null, review: boolean, kids: [string, string, number][]) => {
    db.tasks.push({
      id, family_id: F, title, emoji, skill, description: '', start_date: day(start), recurring, end_date: null, reminder,
      requires_review: review, created_at: ago(5000 - db.tasks.length), repeat_kind: 'daily', repeat_days: [], sort_order: db.tasks.length,
    });
    kids.forEach(([child_id, difficulty, coins]) => db.task_assignments.push({ task_id: id, child_id, family_id: F, difficulty, coins }));
  };
  task('k-yatak', 'Yatağını topla', '🛏️', 'Takım Çalışması', -14, true, '08:00', true, [['c-nazli', 'easy', 5], ['c-arven', 'easy', 5]]);
  task('k-kitap', '15 dakika kitap oku', '📖', 'Odaklanma', -10, true, null, true, [['c-nazli', 'medium', 10]]);
  task('k-dis', 'Dişlerini fırçala', '🪥', 'Öz Bakım', -20, true, '21:00', false, [['c-nazli', 'easy', 5], ['c-arven', 'easy', 5]]);
  task('k-cicek', 'Çiçekleri sula', '🪴', 'Sorumluluk', 0, false, null, true, [['c-arven', 'easy', 5]]);
  // Çocuğun "Yaptım" dediği an: görevin hatırlatma saatine göre biraz önce ya da sonra
  const at = (d: number, hhmm: string, jitterMin: number) => {
    const [h, m] = hhmm.split(':').map(Number);
    const x = new Date(); x.setDate(x.getDate() + d); x.setHours(h, m + jitterMin, 0, 0);
    return x.toISOString();
  };
  const done = (task_id: string, child_id: string, d: number, status = 'approved', hhmm = '18:00', jitter = 0, decline_reason: string | null = null) =>
    db.completions.push({
      id: uuid(), family_id: F, task_id, child_id, date: day(d), status, created_at: now(),
      child_done_at: at(d, hhmm, jitter), decline_reason,
    });
  done('k-dis', 'c-nazli', 0, 'approved', '21:00', -10);
  done('k-yatak', 'c-nazli', 0, 'pending', '08:00', 15);
  done('k-kitap', 'c-nazli', 0, 'declined', '19:00', 0, 'hard'); // Bugün › Yapılamayan satırı önizlemede görünsün
  done('k-kitap', 'c-nazli', -1, 'pending', '19:00', 0);
  // Ebeveyn görevleri ve hediye dükkânı (ortak 20261027140000): ailece görev + yalnız Anne'nin görevi, birkaç taş
  task('k-yuruyus', 'Ailece akşam yürüyüşü', '🚶', 'kindness', -3, true, '19:30', true, [['c-nazli', 'medium', 10]]);
  task('k-kendime', 'Kendime 15 dakika ayır', '☕', 'stamina', -3, true, null, false, []);
  db.parent_assignments.push(
    { task_id: 'k-yuruyus', user_id: U, family_id: F, difficulty: 'medium', created_at: ago(4000) },
    { task_id: 'k-kendime', user_id: U, family_id: F, difficulty: 'easy', created_at: ago(4000) },
  );
  [[-2, 'k-yuruyus', 2], [-1, 'k-yuruyus', 2], [-1, 'k-kendime', 1]].forEach(([d, t, n], i) => {
    db.parent_completions.push({ task_id: t, user_id: U, date: day(d as number), family_id: F, done_at: ago(1440 * -(d as number)) });
    db.parent_stone_ledger.push({ id: i + 1, family_id: F, user_id: U, amount: n, reason: 'task', ref: `${t}|${day(d as number)}:${i}`, created_at: ago(1440 * -(d as number)) });
  });
  ([['glasses_round', 2], ['glasses_sun', 2], ['hat_cap', 2], ['hat_straw', 3], ['hat_crown', 4], ['headphones', 4], ['shirt_stripes', 3],
    ['hoodie_soft', 5], ['cape_hero', 5], ['backpack_small', 3], ['home_bed', 6], ['home_lamp', 5], ['home_aquarium', 10],
    ['decor_sandcastle', 3], ['decor_palm', 5]] as [string, number][]).forEach(([item_id, stones], sort) => db.gift_items.push({ item_id, stones, sort }));
  // Yasal metinler (ortak 20261027200000_legal.sql; başlıklar canlıdaki 20261123220000_legal_seed.sql ile aynı; taslaklar). Demo ebeveyn henüz onaylamadı: açılışta onay ekranı görünür.
  ([
    ['kosullar-parentapp', 'Moyo Ebeveyn Kullanım Koşulları', ['parent'], true],
    ['aydinlatma-ebeveyn', 'Moyo Ebeveyn Aydınlatma Metni', ['parent'], true],
    ['kosullar-gameapp', 'Moyo Oyun Kullanım Koşulları', ['child'], true],
    ['aydinlatma-cocuk', 'Moyo Oyun Aydınlatma Metni (Veli ve Çocuk)', ['child'], true],
    ['gizlilik', 'Gizlilik Politikası', ['parent', 'child', 'web'], false],
    ['alt-isleyenler', 'Hizmet Sağlayıcılar (Alt İşleyenler) Listesi', ['parent', 'web'], false],
    ['kvkk-basvuru', 'KVKK Başvuru Usulü', ['parent', 'child', 'web'], false],
  ] as [string, string, string[], boolean][]).forEach(([key, title, apps, requires_acceptance]) =>
    db.legal_documents.push({ key, version: 'v1', title, apps, requires_acceptance, status: 'draft', summary: null, published_at: null }));
  // Nazlı: ilk haftalarda düzensiz, son haftalarda belirgin şekilde daha düzenli (uzman paneli grafikleri için)
  for (let n = 1; n <= 56; n++) {
    const early = n > 28;
    const r = (n * 37) % 100; // tekrarlanabilir sözde rastgele
    if (!early || r < 60) done('k-dis', 'c-nazli', -n, 'approved', '21:00', (r % 50) - 20);
    if (r < (early ? 35 : 75)) done('k-yatak', 'c-nazli', -n, 'approved', '08:00', (r % 130) - 30);
    if (n <= 10 && r < 70) done('k-kitap', 'c-nazli', -n, 'approved', '19:00', r % 60);
    else if (n <= 10) done('k-kitap', 'c-nazli', -n, 'declined', '19:00', 0, n % 2 ? 'hard' : 'no_time');
    if (n <= 12 && n % 3) done('k-dis', 'c-arven', -n);
  }
  const msg = (child_id: string, sender: string, body: string, min: number) =>
    db.messages.push({ id: uuid(), family_id: F, child_id, sender, sender_id: sender === 'parent' ? U : null, kind: 'text', body, media_path: null, duration_ms: null, created_at: ago(min) });
  msg('c-nazli', 'parent', 'Bugün kitabını okudun mu?', 180);
  msg('c-nazli', 'child', 'Evet anne, 2 bölüm okudum!', 150);
  msg('c-nazli', 'parent', 'Harikasın! Akşam birlikte devam edelim.', 140);
  db.saved_templates.push({ id: uuid(), family_id: F, template_key: 't1', is_custom: false, saved: true, created_at: now() });
  db.messages.push({ id: uuid(), family_id: F, child_id: 'c-nazli', sender: 'child', sender_id: 'demo-child', kind: 'sticker', body: 'love_you', media_path: null, duration_ms: null, created_at: ago(20), read_at: null });
  db.messages.forEach((m: Row) => { if (m.sender === 'parent' || m.created_at < ago(100)) m.read_at = m.read_at ?? ago(90); });

  // Güneş Taşı ve ödüller
  const stone = (child_id: string, amount: number, reason: string, min: number, note: string | null = null) =>
    db.sun_stone_ledger.push({ id: db.sun_stone_ledger.length + 1, family_id: F, child_id, amount, reason, ref: uuid(), note, created_at: ago(min) });
  [3, 1, 2, 1, 1, 2, 1, 3, 1, 1].forEach((n, i) => stone('c-nazli', n, 'task', 6000 - i * 500));
  stone('c-nazli', -5, 'reward', 2000, 'Parkta 30 dakika');
  stone('c-nazli', -1, 'penalty', 900, 'Kardeşiyle kavga');
  stone('c-nazli', 2, 'task', 60);
  [1, 1, 1, 2].forEach((n, i) => stone('c-arven', n, 'task', 3000 - i * 400));
  const rw = (id: string, title: string, cost: number, icon: string, child_ids: string[] = [], unit: string | null = null, unit_amount: number | null = null) =>
    db.rewards.push({ id, family_id: F, title, kind: unit ? 'exchange' : 'item', cost, unit, unit_amount, child_ids, icon, active: true, created_at: ago(7000 - db.rewards.length) });
  rw('r-ekran', 'Ekran süresi', 1, 'phone-portrait', [], 'minute', 10);
  rw('r-park', 'Parkta 30 dakika', 5, 'football');
  rw('r-film', 'Film gecesi', 12, 'film');
  rw('r-bisiklet', 'Bisiklet turu', 20, 'bicycle', ['c-arven']);
  db.reward_requests.push({ id: 'rq-1', family_id: F, child_id: 'c-nazli', reward_id: 'r-film', title: 'Film gecesi', cost: 12, source: 'child', status: 'pending', note: null, created_at: ago(35) });
  // Tekrarlayan görevlerin başlangıcı 8 haftalık geçmişe yayılır (uzman paneli)
  db.tasks.forEach((t: Row) => { if (t.recurring && t.id !== 'k-kitap') t.start_date = day(-60); });

  // Örnek klinik: uzman hesabı + Nazlı için ebeveyn rızası
  const K = 'demo-clinic', D = 'demo-clinician', L = 'demo-link';
  db.users.push({ id: D, email: 'uzman@clinicapp.app', password: '12345678' });
  db.clinics.push({ id: K, name: 'Mavi Çocuk ve Aile Merkezi', plan: 'trial', seat_limit: 3, trial_ends_at: new Date(Date.now() + 11 * 864e5).toISOString(), created_by: D, created_at: ago(5 * 1440) });
  db.clinicians.push({ id: D, clinic_id: K, name: 'Dr. Elif Kaya', title: 'Klinik Psikolog', role: 'owner', created_at: ago(5 * 1440) });
  db.clinicians.push({ id: 'demo-clinician-2', clinic_id: K, name: 'Mert Aydın', title: 'Ergoterapist', role: 'member', created_at: ago(4 * 1440) });
  db.clinic_links.push({ id: L, clinic_id: K, clinician_id: D, family_id: F, child_id: 'c-nazli', label: 'Sabah rutini', status: 'active', consent_by: U, consent_at: ago(40 * 1440), revoked_at: null, created_at: ago(40 * 1440) });
  // Uzman daveti önizlemesi (20261026100000_family_invite_links.sql): paylaşılan hedefler + aile programı, önceki uzman,
  // bu aileye bağlanmış bekleyen davet (çocuk önerisi: Efe, 6–8)
  const K2 = 'demo-clinic-2', D2 = 'demo-clinician-3', K0 = 'demo-clinic-0';
  db.clinics.push({ id: K2, name: 'Deniz Gelişim Merkezi', plan: 'trial', seat_limit: 3, trial_ends_at: new Date(Date.now() + 11 * 864e5).toISOString(), created_by: D2, created_at: ago(3 * 1440) });
  db.clinicians.push({ id: D2, clinic_id: K2, name: 'Dr. Can Demir', title: 'Çocuk Gelişimci', role: 'owner', created_at: ago(3 * 1440) });
  db.clinics.push({ id: K0, name: 'Eski Klinik', plan: 'trial', seat_limit: 3, trial_ends_at: ago(30 * 1440), created_by: 'demo-clinician-0', created_at: ago(300 * 1440) });
  db.clinic_links.push({ id: 'demo-link-0', clinic_id: K0, clinician_id: 'demo-clinician-0', family_id: F, child_id: 'c-nazli', label: '', status: 'revoked', consent_by: U, consent_at: ago(200 * 1440), revoked_at: ago(60 * 1440), created_at: ago(200 * 1440) });
  db.clinic_invites.push({ code: 'DVT7K2', token: '0123456789abcdef0123456789abcdef', kind: 'family', clinic_id: K2, clinician_id: D2, label: '', child_name: 'Efe', child_age_group: 'A',
    created_at: ago(60), expires_at: new Date(Date.now() + 47 * 3600e3).toISOString(), used_at: null, used_by: null, claimed_at: ago(30), claimed_family: F, revoked_at: null });
  // "Kodun var mı?" önizlemesi: bağlanmamış uzman daveti (UZM4N8) ve eşin aile kodu (ESIM42)
  db.clinic_invites.push({ code: 'UZM4N8', token: 'fedcba9876543210fedcba9876543210', kind: 'family', clinic_id: K2, clinician_id: D2, label: '', child_name: 'Deniz', child_age_group: 'K',
    created_at: now(), expires_at: new Date(Date.now() + 48 * 3600e3).toISOString(), used_at: null, used_by: null, claimed_at: null, claimed_family: null, revoked_at: null });
  db.invite_codes.push({ code: 'ESIM42', family_id: F, kind: 'parent', child_id: null, created_by: U, created_at: now(), expires_at: new Date(Date.now() + 24 * 3600e3).toISOString(), used_at: null });
  db.care_modules.push(
    { id: 'm-rutin', link_id: L, clinic_id: K, title: 'Görsel sabah rutini', aim: 'Sabah adımlarını hatırlatmasız başlatmak.', practice: 'Kartları sırayla göster, her adımdan sonra kısaca öv.', checklist: ['Kartları göz hizasına astım', 'Yalnız kartı gösterdim, sözle tekrar etmedim', 'Bitince birlikte kutladık'], status: 'active', position: 0, created_at: ago(30 * 1440) },
    { id: 'm-gecis', link_id: L, clinic_id: K, title: 'Ekran kapatma geçişi', aim: 'Ekran sonrası geçişi sakin yapmak.', practice: '5 dakika önce haber ver, zamanlayıcıyı birlikte kurun.', checklist: ['5 dakika önce haber verdim', 'Zamanlayıcıyı birlikte kurduk'], status: 'active', position: 1, created_at: ago(30 * 1440) },
  );
  db.care_module_logs.push({ id: uuid(), module_id: 'm-rutin', family_id: F, day: day(-1), practiced: true, difficulty: 3, barrier: null, created_by: U, created_at: ago(1440) },
    { id: uuid(), module_id: 'm-rutin', family_id: F, day: day(-2), practiced: true, difficulty: 2, barrier: null, created_by: U, created_at: ago(2880) });
  const monday = (w: number) => { const d = new Date(); d.setDate(d.getDate() - ((d.getDay() + 6) % 7) - 7 * w); return iso(d); };
  db.clinic_goals.push(
    { id: 'g-sabah', link_id: L, clinic_id: K, title: 'Sabah rutinini hatırlatmasız başlatır', description: '-2: hiç başlatmaz · 0: haftada 3 gün · +2: her gün', archived: false, created_by: D, created_at: ago(40 * 1440),
      shared: true, status: 'active', target: 'Haftada 5 gün', home_support: 'Kart panosunu kapının yanına as; adımı yalnız kartla göster.' },
    { id: 'g-gecis', link_id: L, clinic_id: K, title: 'Ekran kapatma geçişinde sakin kalır', description: 'Ekran süresi bitince ağlama, bağırma ya da eşyaya vurma olmadan tableti bırakır.', archived: false, created_by: D, created_at: ago(40 * 1440),
      shared: true, status: 'active' },
  );
  [-2, -1, -1, 0, 0, 1].forEach((r, i) => db.goal_ratings.push({ goal_id: 'g-sabah', clinic_id: K, week: monday(5 - i), rating: r, note: '', rated_by: D, created_at: now() }));
  [-1, -1, 0, 0, 1, 1].forEach((r, i) => db.goal_ratings.push({ goal_id: 'g-gecis', clinic_id: K, week: monday(5 - i), rating: r, note: '', rated_by: D, created_at: now() }));
  db.clinic_notes.push(
    { id: uuid(), link_id: L, clinic_id: K, author_id: D, body: 'İlk görüşme. Aile sabah rutini ve ekran geçişlerinde zorlandığını belirtti. Hedefler birlikte belirlendi.', created_at: ago(40 * 1440) },
    { id: uuid(), link_id: L, clinic_id: K, author_id: D, body: 'Yatak toplama hatırlatmayla düzenli hale geliyor. Kitap okumada "zor" yanıtları var; süre 5 dakikaya inebilir.', created_at: ago(9 * 1440) },
  );
  const abc = (d: number, a: string, b: string, c: string, intensity: number) =>
    db.abc_events.push({ id: uuid(), family_id: F, child_id: 'c-nazli', occurred_at: at(-d, '19:30', 0), antecedent: a, behavior: b, consequence: c, intensity, day_part: 'evening', group_id: null, created_by: U, created_at: now() });
  abc(38, 'Tablet süresi bitti', 'Ağladı, tableti bırakmadı', 'Tablet elinden alındı', 5);
  abc(33, 'Tablet süresi bitti', 'Bağırdı, kapıyı çarptı', 'Odasına gitti', 4);
  abc(27, 'Ödev zamanı geldi', 'Masaya oturmayı reddetti', 'Ödev ertelendi', 3);
  abc(20, 'Tablet süresi bitti', 'Söylendi ama kapattı', 'Övgü aldı', 2);
  abc(12, 'Tablet süresi bitti', 'Biraz itiraz etti, 2 dakikada kapattı', 'Birlikte oyun oynandı', 2);
  db.abc_events[db.abc_events.length - 1].goal_id = 'g-gecis'; // hedefe bağlı örnek kayıt (ortak 20261103120000_abc_goal)
  abc(4, 'Kardeşi oyuncağını aldı', 'Kardeşine vurdu', 'Sakinleşme köşesine gitti', 3);
  db.clinic_task_suggestions.push({
    id: uuid(), link_id: L, clinic_id: K, family_id: F, child_id: 'c-nazli', title: 'Kıyafetini akşamdan hazırla', emoji: '👕',
    skill: 'Planlama', difficulty: 'easy', recurring: true, note: 'Sabah rutinini kısaltmak için.', status: 'pending', created_by: D, created_at: ago(300), decided_at: null,
    description: 'Yatmadan önce yarın giyeceklerini sandalyeye hazırla.', coins: 8, repeat_kind: 'weekly', repeat_days: [1, 2, 3, 4, 5], reminder: '19:30', requires_review: true,
  });

  // Günlük rutin v2 paketi (proposed/20261028200000_routines_v2): aynı routine_group'lu üç öneri, hedefe bağlı
  const RG = '9a7b0c1d-0000-4000-8000-00000000a001';
  ([['Uyan, yatağını topla', '🛏️', '07:00'], ['Dişlerini fırçala', '🪥', '07:10'], ['Kahvaltını yap', '🥣', '07:20']] as const).forEach(([title, emoji, time], i) => {
    db.clinic_task_suggestions.push({
      id: uuid(), link_id: L, clinic_id: K, family_id: F, child_id: 'c-nazli', title, emoji, skill: 'Öz bakım', difficulty: 'easy', recurring: true, note: '',
      status: 'pending', created_by: D, created_at: ago(200), decided_at: null, description: '', coins: 5, repeat_kind: 'weekly', repeat_days: [1, 2, 3, 4, 5],
      reminder: time, requires_review: true, routine_group: RG, routine_title: 'Sabah rutini', routine_icon: 'sunny-outline', routine_position: i,
      routine_key: 'morning', goal_id: db.clinic_goals[0]?.id ?? null,
    });
  });

  // Değişiklik önerisi (12.1): ailede ekli "15 dakika kitap oku" için saat ve gün değişikliği
  db.clinic_task_suggestions.push({
    id: uuid(), link_id: L, clinic_id: K, family_id: F, child_id: 'c-nazli', title: '15 dakika kitap oku', emoji: '📖', skill: 'Odaklanma', difficulty: 'medium',
    recurring: true, note: 'Okul günlerinde akşam yemeğinden sonra daha kolay.', status: 'pending', created_by: D, created_at: ago(90), decided_at: null, description: '',
    coins: 10, repeat_kind: 'weekly', repeat_days: [1, 2, 3, 4, 5], reminder: '19:45', requires_review: true, kind: 'change', target_task_id: 'k-kitap', change_remove: false,
  });

  // Örnek bildirimler (gerçekte sunucu tetikleyicileri yazar)
  const note = (id: number, kind: string, title: string, body: string, min: number, data: Row, read = false) =>
    db.notifications.push({ id, user_id: U, app: 'parent', kind, title, body, data, child_id: data.child_id ?? null, created_at: ago(min), read_at: read ? ago(min - 1) : null });
  note(1, 'clinic_suggestion', 'Uzmanın Nazlı için görev önerdi', '👕 Kıyafetini akşamdan hazırla', 300, { child_id: 'c-nazli' });
  note(2, 'task_done', 'Nazlı görevi yaptı: 15 dakika kitap oku', 'Onayını bekliyor.', 45, { child_id: 'c-nazli', task_id: 'k-kitap', date: day(-1) });
  note(3, 'message', 'Nazlı mesaj gönderdi', 'Anne bugün çok eğlendim!', 1500, { child_id: 'c-nazli' }, true);
  note(4, 'reward_request', 'Nazlı bir ödül istiyor', 'Film gecesi · 12 Güneş Taşı', 35, { child_id: 'c-nazli', request_id: 'rq-1' });
  note(5, 'message', 'Nazlı mesaj gönderdi', 'Çıkartma gönderdi', 20, { child_id: 'c-nazli' });
  note(6, 'task_done', 'Nazlı adımı tamamladı: Yatağını topla', 'Onayını bekliyor.', 10, { child_id: 'c-nazli', task_id: 'k-yatak', date: day(0) });

  // İki uygulama aynı anda ilk kez açılabilir: hangisi kurarsa kursun her ikisinin hazır oturumu olsun
  db.sessions = {
    clinic: { user: { id: D, email: 'uzman@clinicapp.app' }, access_token: 'demo' },
    // created_at: Ben › İlk adımlar yalnız yeni hesapta (ilk 30 gün) görünür
    parent: { user: { id: U, email: 'demo@parentapp.app', created_at: now() }, access_token: 'demo' },
  };
  seedLessons(db);
  seedSessions(db);
  TRAINING_TABLES.concat(BEHAVIOR_TABLES).forEach((t) => { db[t] = db[t] ?? []; });
  seedTraining(db);
  seedBehaviors(db);
  seedBehaviorOptions(db);
  return db;
}

function load(): Db {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const x = JSON.parse(raw);
      TABLES.forEach((t) => { x[t] = x[t] ?? []; });
      seedLessons(x);
      seedSessions(x);
      seedTraining(x);
      seedBehaviors(x);
      seedBehaviorOptions(x);
      // Veriyi ClinicApp önizlemesi kurduysa (eski kopya) örnek ebeveynin ilk kurulumu tamam sayılır; yoksa kurulum ekranı açılır
      const demoParent = (x.profiles ?? []).find((p: Row) => p.id === 'demo-user');
      if (demoParent && demoParent.setup_completed_at === undefined) demoParent.setup_completed_at = demoParent.created_at ?? now();
      x.sessions = x.sessions ?? {};
      return x;
    }
  } catch { /* depolama kapalıysa her açılışta örnek aile */ }
  return seed();
}

let db = load();
// Aynı sayfadaki öteki uygulama yazmış olabilir: her işlemden önce depodan tazele
const sync = () => {
  try { if (localStorage.getItem(KEY)) db = load(); } catch { /* yok say */ }
  if (deriveParentNotifications(db)) save();
};
// Hedef davranış eklenince aileye bildirim (ortak öneri 20261207200000_target_behavior_notify; "Moyo Mercek: G1"). Gerçekte sunucu tetikleyicisi
// yazar; önizlemede Mercek penceresinin eklediği satırdan türetilir. Kural aynı: davranış aileye ilk kez görünür olunca (ebeveyn kaydı açık,
// arşivli değil, paylaşım açık) ailenin her ebeveynine tek bildirim; okunmamış ve 10 dakikadan yeni bildirim varsa yenisi onun üstüne yazılır;
// metinde davranışın adı yok. İlk çalışmada örnek verinin (bir saatten eski) davranışları bildirilmiş sayılır.
function deriveParentNotifications(x: Db): boolean {
  const list: Row[] = x.clinic_target_behaviors ?? [];
  let changed = false;
  if (!x.behaviorNotifySeeded) {
    x.behaviorNotifySeeded = true;
    list.forEach((b) => { if (b.family_notified_at == null && Date.parse(b.created_at) < Date.now() - 3600e3) b.family_notified_at = b.created_at; });
    changed = true;
  }
  let nextId = (x.notifications ?? []).reduce((a: number, n: Row) => Math.max(a, Number(n.id) || 0), 0) + 1;
  for (const b of list) {
    if (b.family_notified_at != null || b.archived || !b.parent_logging) continue;
    const l = (x.clinic_links ?? []).find((k: Row) => k.id === b.link_id);
    if (!l || l.status !== 'active') continue;
    const child = (x.children ?? []).find((c: Row) => c.id === l.child_id)?.name ?? 'Çocuk';
    for (const p of (x.profiles ?? []).filter((r: Row) => r.family_id === l.family_id)) {
      const open = [...x.notifications].reverse().find((n: Row) => n.user_id === p.id && n.app === 'parent' && n.kind === 'target_behavior_added'
        && !n.read_at && Date.parse(n.created_at) > Date.now() - 600e3 && n.data?.link_id === b.link_id);
      if (open) {
        const ids = [...(open.data.behavior_ids ?? []), b.id];
        open.title = `Uzmanın ${child} için ${ids.length} hedef davranış ekledi`;
        open.data = { ...open.data, behavior_ids: ids, count: ids.length };
      } else {
        x.notifications.push({ id: nextId++, user_id: p.id, app: 'parent', kind: 'target_behavior_added',
          title: `Uzmanın ${child} için bir hedef davranış ekledi`, body: "Olay olduğunda Moyo'dan bildirebilirsin.",
          data: { behavior_id: b.id, behavior_ids: [b.id], link_id: b.link_id, count: 1 }, family_id: l.family_id, child_id: l.child_id,
          created_at: now(), read_at: null });
      }
    }
    b.family_notified_at = now();
    changed = true;
  }
  return changed;
}
const sess = () => db.sessions[APP] ?? null;
const setSess = (s: Row | null) => { db.sessions[APP] = s; };
const save = () => {
  try { localStorage.setItem(KEY, JSON.stringify(db)); } catch { /* sığmazsa (ör. büyük fotoğraflar) yalnızca bu oturumda kalır */ }
};
// Tanıtım sayfasından (site/public: "Ücretsiz başla" / "Giriş yap") gelindiyse oturumsuz başla: kayıt ve giriş denenebilsin
try {
  if (APP === 'parent' && /^#(kayit|giris)$/.test((globalThis as any).location?.hash ?? '')) { db.sessions.parent = null; save(); }
} catch { /* yok say */ }

/* ---------- Tablo sorguları ---------- */

const PK: Record<string, string[]> = {
  task_assignments: ['task_id', 'child_id'],
  completions: ['task_id', 'child_id', 'date'],
  parent_assignments: ['task_id', 'user_id'],
  parent_completions: ['task_id', 'user_id', 'date'],
  gift_items: ['item_id'],
  invite_codes: ['code'],
  clinic_invites: ['code'],
  goal_ratings: ['goal_id', 'week'],
  family_subscriptions: ['family_id'],
};

function cascade(table: string, removed: Row[]) {
  const ids = new Set(removed.map((r) => r.id));
  if (table === 'tasks') {
    ['task_assignments', 'completions', 'parent_assignments', 'parent_completions'].forEach((t) => { db[t] = db[t].filter((r: Row) => !ids.has(r.task_id)); });
  }
  if (table === 'children') {
    ['task_assignments', 'completions', 'messages', 'invite_codes'].forEach((t) => { db[t] = db[t].filter((r: Row) => !ids.has(r.child_id)); });
  }
  if (table === 'families') {
    TABLES.filter((t) => t !== 'families' && t !== 'profiles').forEach((t) => { db[t] = db[t].filter((r: Row) => !ids.has(r.family_id)); });
    db.profiles.forEach((p: Row) => { if (ids.has(p.family_id)) p.family_id = null; });
  }
  if (table === 'clinic_goals') db.goal_ratings = db.goal_ratings.filter((r: Row) => !ids.has(r.goal_id));
}

// Ücretsiz plan sınırları (sunucudaki tetikleyicilerle aynı); yalnız ödeme anahtarı açık ve deneme bitmişse
function premiumBlock(table: string, adding: number): { message: string; hint: string } | null {
  const me = db.profiles.find((p: Row) => p.id === db.sessions[APP]?.user.id);
  const fam = db.families.find((f: Row) => f.id === me?.family_id);
  const cfg = { enforce: false, trial_days: 14, free_max_tasks: 3, free_max_children: 1, ...(db.billing ?? {}) };
  if (!fam || !cfg.enforce) return null;
  const sub = db.family_subscriptions.find((x: Row) => x.family_id === fam.id);
  if (sub?.plan === 'premium' && (!sub.period_end || sub.period_end > now())) return null;
  if (fam.trial_started_at && new Date(fam.trial_started_at).getTime() + cfg.trial_days * 864e5 > Date.now()) return null;
  const today = iso(new Date());
  if (table === 'tasks') {
    const n = db.tasks.filter((t: Row) => t.family_id === fam.id && (!t.end_date || t.end_date >= today) && (t.recurring || t.start_date >= today)).length;
    return n + adding > cfg.free_max_tasks ? { message: `Ücretsiz planda en çok ${cfg.free_max_tasks} etkin görev olabilir`, hint: 'premium_required' } : null;
  }
  if (table === 'children') {
    const n = db.children.filter((c: Row) => c.family_id === fam.id).length;
    return n + adding > cfg.free_max_children ? { message: `Ücretsiz planda en çok ${cfg.free_max_children} çocuk eklenebilir`, hint: 'premium_required' } : null;
  }
  return { message: 'Bu özellik Premium üyelikte', hint: 'premium_required' };
}

class Query implements PromiseLike<{ data: any; error: Err; count?: number }> {
  private filters: ((r: Row) => boolean)[] = [];
  private op: 'select' | 'insert' | 'upsert' | 'update' | 'delete' = 'select';
  private payload: any;
  private cols = '*';
  private one = false;
  private head = false;
  private conflict?: string[];
  private rng?: [number, number];

  constructor(private table: string) {}

  select(cols = '*', opts?: { head?: boolean }) { this.cols = cols; if (opts?.head) this.head = true; return this; }
  eq(k: string, v: any) { this.filters.push((r) => r[k] === v); return this; }
  match(m: Row) { Object.entries(m).forEach(([k, v]) => this.eq(k, v)); return this; }
  lt(k: string, v: any) { this.filters.push((r) => r[k] < v); return this; }
  neq(k: string, v: any) { this.filters.push((r) => r[k] !== v); return this; }
  in(k: string, vals: any[]) { this.filters.push((r) => vals.includes(r[k])); return this; }
  is(k: string, v: any) { this.filters.push((r) => (v === null ? r[k] == null : r[k] === v)); return this; }
  gte(k: string, v: any) { this.filters.push((r) => String(r[k] ?? '') >= String(v)); return this; }
  lte(k: string, v: any) { this.filters.push((r) => String(r[k] ?? '') <= String(v)); return this; }
  limit() { return this; }
  not(k: string, op: string, list: string | null) {
    if (op === 'is') { this.filters.push((r) => r[k] != null); return this; } // .not(k, 'is', null)
    const vals = String(list).replace(/[()]/g, '').split(',');
    this.filters.push((r) => !vals.includes(String(r[k])));
    return this;
  }
  order() { return this; }
  range(from: number, to: number) { this.rng = [from, to]; return this; } // sayfa sayfa okuma (lib/fetchAll)
  maybeSingle() { this.one = true; return this; }
  insert(p: any) { this.op = 'insert'; this.payload = p; return this; }
  upsert(p: any, o?: { onConflict?: string }) { this.op = 'upsert'; this.payload = p; this.conflict = o?.onConflict?.split(','); return this; }
  update(p: Row) { this.op = 'update'; this.payload = p; return this; }
  delete() { this.op = 'delete'; return this; }

  private run() {
    sync();
    const rows: Row[] = db[this.table] ?? (db[this.table] = []);
    const hit = (r: Row) => this.filters.every((f) => f(r));
    if (this.op === 'select') {
      let out = rows.filter(hit).map((r) => ({ ...r }));
      if (this.table === 'tasks' && this.cols.includes('task_assignments(')) {
        out = out.map((t) => ({ ...t, task_assignments: db.task_assignments.filter((a: Row) => a.task_id === t.id) }));
      }
      out.sort((a, b) => String(a.created_at ?? '').localeCompare(String(b.created_at ?? '')));
      if (this.head) return { data: null, error: null, count: out.length };
      const count = out.length;
      if (this.rng) out = out.slice(this.rng[0], this.rng[1] + 1);
      return { data: this.one ? out[0] ?? null : out, error: null, count };
    }
    if ((this.op === 'insert') && ['tasks', 'children', 'rewards', 'messages', 'abc_events'].includes(this.table)) {
      const blocked = premiumBlock(this.table, Array.isArray(this.payload) ? this.payload.length : 1);
      if (blocked) return { data: null, error: blocked };
    }
    if (this.op === 'insert' || this.op === 'upsert') {
      const list: Row[] = (Array.isArray(this.payload) ? this.payload : [this.payload]).map((r: Row) => ({
        ...(PK[this.table] ? {} : { id: uuid() }), created_at: now(), ...r,
        // tanışma yanıtları: kişi ve aile kimliği sunucudan (20261027100000)
        ...(this.table === 'intake_answers' ? { user_id: sess()?.user.id, family_id: myProfile()?.family_id, child_id: r.child_id ?? null } : {}),
      }));
      const key = this.conflict ?? PK[this.table] ?? ['id'];
      for (const r of list) {
        const i = rows.findIndex((x) => key.every((k) => x[k] === r[k]));
        if (i >= 0 && this.op === 'upsert') rows[i] = { ...rows[i], ...r };
        else if (i >= 0) return { data: null, error: { message: 'Bu kayıt zaten var.' } };
        else rows.push(r);
        if (this.table === 'children' && i < 0) (db.child_push_settings ??= []).push(childPushOn(r));
      }
    }
    if (this.op === 'update') rows.filter(hit).forEach((r) => Object.assign(r, this.payload));
    if (this.op === 'delete') {
      const removed = rows.filter(hit);
      db[this.table] = rows.filter((r) => !hit(r));
      cascade(this.table, removed);
    }
    save();
    return { data: null, error: null };
  }

  then<A = any, B = never>(ok?: ((v: any) => A | PromiseLike<A>) | null, fail?: ((e: any) => B | PromiseLike<B>) | null) {
    return new Promise((r) => setTimeout(r, 60)).then(() => {
      const ad = `${this.table}:${this.op}`;
      const r = kesik(ad) ? { data: null, error: NET } : this.run();
      kaydet('tablo', ad, r.error?.message);
      return r;
    }).then(ok, fail);
  }
}

/* ---------- Oturum ---------- */

type Listener = (event: string, session: Row | null) => void;
const listeners: Listener[] = [];
const emit = (event: string) => listeners.forEach((l) => l(event, sess()));
const fail = (message: string, code?: string) => ({ data: { session: null, user: null }, error: { message, code } });
const myProfile = () => db.profiles.find((p: Row) => p.id === sess()?.user.id);
const myClinician = () => db.clinicians.find((m: Row) => m.id === sess()?.user.id);

function newFamilyFor(userId: string, name: string) {
  const fid = uuid();
  db.families.push({ id: fid, name: 'Ailem', created_at: now(), trial_started_at: now() });
  db.profiles.push({ id: userId, family_id: fid, nickname: 'Ben', name, avatar: 'erkek', created_at: now() });
}

const googleSess = (u: any) => ({ access_token: `x.${btoa(JSON.stringify({ amr: [{ method: 'oauth', timestamp: Math.floor(Date.now() / 1000) }] }))}.x`,
  user: { id: u.id, email: u.email, app_metadata: u.google ? { provider: 'google', providers: ['google'] } : { provider: 'email', providers: ['email', 'google'] }, user_metadata: u.meta ?? {} } });

const auth = {
  async getSession() { sync(); return { data: { session: sess() }, error: null }; },
  onAuthStateChange(cb: Listener) {
    listeners.push(cb);
    return { data: { subscription: { unsubscribe() { listeners.splice(listeners.indexOf(cb), 1); } } } };
  },
  async signInWithPassword({ email, password }: { email: string; password: string }) {
    sync();
    const u = db.users.find((x) => x.email.toLowerCase() === email.toLowerCase() && x.password === password);
    if (!u) return fail('Invalid login credentials', 'invalid_credentials');
    setSess({ user: { id: u.id, email: u.email }, access_token: 'demo' });
    save(); emit('SIGNED_IN');
    return { data: { session: sess() }, error: null };
  },
  async signUp({ email, password, options }: { email: string; password: string; options?: { data?: Row } }) {
    sync();
    if (db.users.some((x) => x.email.toLowerCase() === email.toLowerCase())) return fail('User already registered', 'user_already_exists');
    const id = uuid();
    const meta = options?.data ?? {};
    // Sunucudaki handle_new_user ile aynı: uzman hesabı aile açmaz, klinik açar ya da ekibe katılır
    if (meta.account === 'clinician') {
      let cid: string;
      let role = 'owner';
      if (String(meta.team_code ?? '').trim()) {
        const inv = db.clinic_invites.find((i: Row) => i.code === String(meta.team_code).trim().toUpperCase() && i.kind === 'clinician' && !i.used_at && i.expires_at > now());
        if (!inv) return fail('Ekip kodu geçersiz ya da süresi dolmuş');
        const clinic = db.clinics.find((c: Row) => c.id === inv.clinic_id);
        if (db.clinicians.filter((m: Row) => m.clinic_id === inv.clinic_id).length >= clinic.seat_limit) return fail('Kliniğin uzman koltuğu dolu');
        inv.used_at = now(); inv.used_by = id;
        cid = inv.clinic_id; role = 'member';
      } else {
        cid = uuid();
        db.clinics.push({ id: cid, name: String(meta.clinic_name || 'Kliniğim'), plan: 'trial', seat_limit: 3, trial_ends_at: new Date(Date.now() + 14 * 864e5).toISOString(), created_by: id, created_at: now() });
      }
      db.clinicians.push({ id, clinic_id: cid, name: meta.name ?? '', title: meta.title ?? '', role, created_at: now() });
    } else {
      newFamilyFor(id, meta.name ?? '');
    }
    db.users.push({ id, email, password });
    setSess({ user: { id, email }, access_token: 'demo' });
    save(); emit('SIGNED_IN');
    return { data: { session: sess(), user: sess()!.user }, error: null };
  },
  // Google ile giriş (akislar.md 33): önizlemede Google sayfası açılmaz. localStorage 'demo-google': yeni (varsayılan) |
  // uzman | başka e-posta (o adresle kayıtlı hesap varsa ona bağlanır, sunucudaki kural)
  async signInWithOAuth() {
    sync();
    const pick = (typeof localStorage !== 'undefined' && localStorage.getItem('demo-google')) || 'yeni';
    const email = pick === 'yeni' ? 'yeni.ebeveyn@gmail.com' : pick === 'uzman' ? 'yeni.uzman@gmail.com' : pick;
    let u = db.users.find((x) => x.email.toLowerCase() === email.toLowerCase());
    if (!u) { u = { id: uuid(), email, password: '', google: true, meta: { full_name: 'Deniz Yılmaz' } } as any; db.users.push(u as any); }
    if (pick === 'uzman' && !db.clinicians.some((m: Row) => m.id === u!.id)) db.clinicians.push({ id: u!.id, clinic_id: db.clinics[0]?.id, name: 'Uzman', title: '', role: 'owner', created_at: now() });
    setSess(googleSess(u));
    save(); emit('SIGNED_IN');
    return { data: { url: '' }, error: null };
  },
  async signInWithIdToken() { return fail('Apple önizlemede yok'); },
  async refreshSession() {
    const u: any = db.users.find((x) => x.id === sess()?.user.id);
    if (u?.google) setSess(googleSess(u));
    save(); emit('TOKEN_REFRESHED');
    return { data: { session: sess() }, error: null };
  },
  async signInAnonymously() {
    const id = uuid();
    db.users.push({ id, email: '', password: '', anonymous: true });
    setSess({ user: { id, email: null, is_anonymous: true }, access_token: 'demo' });
    save(); emit('SIGNED_IN');
    return { data: { session: sess() }, error: null };
  },
  // scope 'others': öteki cihazlar kapanır, bu oturum sürer (önizlemede tek cihaz var; ortak akislar.md 31)
  async signOut(opts?: { scope?: string }) { if (opts?.scope === 'others') return { error: null }; sync(); setSess(null); save(); emit('SIGNED_OUT'); return { error: null }; },
  async updateUser({ password, current_password }: { password?: string; current_password?: string }) {
    const u = db.users.find((x) => x.id === sess()?.user.id);
    // Supabase "Require current password when updating" açık (ortak akislar.md 31)
    if (u && password && current_password !== undefined && current_password !== u.password) return fail('Current password is incorrect', 'current_password_mismatch');
    if (u && password && u.password === password) return fail('New password should be different from the old password.', 'same_password');
    if (u && password) u.password = password;
    save();
    return { data: {}, error: null };
  },
  async resetPasswordForEmail() { return { data: {}, error: null }; },
  async resend() { return { data: {}, error: null }; },
  async setSession() { return { data: {}, error: null }; },
  // E-posta bağlantısı (akislar.md 30): önizlemede her anahtar geçerli; açık oturumun kullanıcısı döner
  async verifyOtp() { return { data: { user: sess()?.user ?? null, session: sess() }, error: null }; },
  async exchangeCodeForSession() { return { data: {}, error: null }; },
  startAutoRefresh() {},
  stopAutoRefresh() {},
};

/* ---------- Sunucu fonksiyonları ---------- */

const CODE_CHARS = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
const makeCode = () => Array.from({ length: 6 }, () => CODE_CHARS[Math.floor(Math.random() * CODE_CHARS.length)]).join('');

async function rpc(name: string, args: Row = {}): Promise<{ data: any; error: Err }> {
  // Önizleme eski sunucu gibi davranır: bu işlevler yok, uygulama eski yola düşer
  if (name === 'family_tasks_save' || name === 'parent_stone_balance') return { data: null, error: { message: `Could not find the function public.${name}`, code: 'PGRST202' } as Err };
  await new Promise((r) => setTimeout(r, 120));
  sync();
  const me = myProfile();
  const uid = sess()?.user.id;
  if (!uid) return { data: null, error: { message: 'Önce giriş yapmalısın' } };
  if (name === 'account_kind') return { data: myClinician() ? 'clinician' : me ? 'parent' : 'none', error: null };
  if (name === 'parent_signup_complete') {
    if (!me) newFamilyFor(uid, String(args.p_name).trim());
    const u: any = db.users.find((x) => x.id === uid);
    if (u) u.meta = { ...u.meta, account: 'parent', name: args.p_name };
    save();
    return { data: null, error: null };
  }
  if (name === 'signup_cancel') {
    if (me || myClinician()) return { data: false, error: null };
    db.users = db.users.filter((x) => x.id !== uid); save();
    return { data: true, error: null };
  }
  // Uzaktan ayar: önizlemede localStorage 'demo-client-config' ile denenir
  if (name === 'client_config') {
    let cfg: any = { app: {}, flags: {} };
    try { cfg = JSON.parse(localStorage.getItem('demo-client-config') || 'null') ?? cfg; } catch {}
    return { data: cfg, error: null };
  }
  // Ebeveyn kararlarının uzmana toplu bildirimi (ortak öneri 20261201110000): önizlemede bildirim yok
  if (name === 'family_suggestions_decided') return { data: 0, error: null };
  // Çocuğa bildirim (ortak migrations/20261102200000_child_push.sql): ayar tabloya yazılır, gönderim yok
  if (name === 'parent_set_child_push') {
    const fam = me?.family_id;
    if (!db.children.some((c: Row) => c.id === args.p_child && c.family_id === fam)) return { data: null, error: { message: 'Çocuk bulunamadı' } };
    const from = args.p_quiet_from ?? '20:30', to = args.p_quiet_to ?? '07:00';
    if (from === to) return { data: null, error: { message: 'Sessiz saat aralığı geçersiz' } };
    const rows: Row[] = (db.child_push_settings ??= []);
    const i = rows.findIndex((x) => x.child_id === args.p_child);
    const r = { reminder_cap: 2, reminders_paused_until: null, ...(rows[i] ?? {}), child_id: args.p_child, family_id: fam, enabled: !!args.p_enabled,
      quiet_from: `${from}:00`, quiet_to: `${to}:00`, school_quiet: args.p_school_quiet ?? true, updated_by: uid, updated_at: now() };
    if (i >= 0) rows[i] = r; else rows.push(r);
    save();
    return { data: { child_id: r.child_id, enabled: r.enabled, quiet_from: from, quiet_to: to, school_quiet: r.school_quiet }, error: null };
  }
  // Çocuğa hatırlatma ayarı (ortak öneri 20261219130000_child_reminders.sql): sınır 1–3, duraklatma bugün … +90 gün
  if (name === 'parent_set_child_reminders') {
    const fam = me?.family_id;
    if (!db.children.some((c: Row) => c.id === args.p_child && c.family_id === fam)) return { data: null, error: { message: 'Çocuk bulunamadı' } };
    const cap = Number(args.p_cap ?? 2);
    if (![1, 2, 3].includes(cap)) return { data: null, error: { message: 'Günlük hatırlatma sınırı 1–3 olmalı' } };
    const until: string | null = args.p_paused_until ?? null;
    const today = new Date().toISOString().slice(0, 10), max = new Date(Date.now() + 90 * 864e5).toISOString().slice(0, 10);
    if (until && (until < today || until > max)) return { data: null, error: { message: 'Duraklatma bugünden en çok 90 gün sonrasına kadar olabilir' } };
    const rows: Row[] = (db.child_push_settings ??= []);
    const i = rows.findIndex((x) => x.child_id === args.p_child);
    const r = { enabled: false, quiet_from: '20:30:00', quiet_to: '07:00:00', school_quiet: true, ...(rows[i] ?? {}),
      child_id: args.p_child, family_id: fam, reminder_cap: cap, reminders_paused_until: until, updated_by: uid, updated_at: now() };
    if (i >= 0) rows[i] = r; else rows.push(r);
    save();
    return { data: { child_id: r.child_id, enabled: r.enabled, reminder_cap: cap, reminders_paused_until: until }, error: null };
  }
  // Bildirim ayarları (ortak akislar.md 25 "5a"): önizlemede bu sekmede localStorage'da
  if (name === 'parent_notification_prefs' || name === 'parent_notification_prefs_set' || name === 'parent_notification_mode_set') {
    const KEY = 'demo-notification-prefs';
    let p: Row = { step_done: true, day_complete: true, tips: true, retry_done: true, routine_mode: 'each', step_mode: 'each' }; // retry_done: ortak öneri 20261201110000, seçimler: 20261226120000
    try { p = { ...p, ...(JSON.parse(localStorage.getItem(KEY) || 'null') ?? {}) }; } catch {}
    if (name === 'parent_notification_prefs_set') {
      if (!['step_done', 'day_complete', 'tips', 'retry_done'].includes(args.p_key)) return { data: null, error: { message: 'Geçersiz bildirim ayarı' } };
      p[args.p_key] = !!args.p_on;
      try { localStorage.setItem(KEY, JSON.stringify(p)); } catch {}
    }
    if (name === 'parent_notification_mode_set') {
      p[args.p_key] = args.p_mode;
      p.step_done = p.routine_mode !== 'off' || p.step_mode !== 'off';
      try { localStorage.setItem(KEY, JSON.stringify(p)); } catch {}
    }
    return { data: p, error: null };
  }
  // Tanıtım e-postası izni (ortak öneri 20261223140000): önizlemede bayrak localStorage 'demo-marketing' = '1' iken açık
  if (name === 'marketing_consent' || name === 'marketing_consent_set') {
    const KEY = 'demo-marketing-consent', V = 'tanitim-eposta-v1';
    const flag = localStorage.getItem('demo-marketing') === '1';
    let on = localStorage.getItem(KEY) === '1';
    if (name === 'marketing_consent_set') {
      if (args.p_on && !on && !flag) return { data: null, error: { message: 'Bu ayar şu an kullanılamıyor' } };
      if (args.p_on && !on && args.p_version !== V) return { data: null, error: { message: 'İzin metni güncellendi. Ekranı yeniden açıp tekrar dene' } };
      on = !!args.p_on;
      localStorage.setItem(KEY, on ? '1' : '0');
    }
    return { data: { on, available: on || flag, version: V, title: 'Kampanya ve yenilikler', body: 'Tanıtım ve kampanya e-postaları. İstediğin an kapatabilirsin.' }, error: null };
  }
  // Destek önerileri ayarı (ortak öneri 20261226160000): önizlemede localStorage 'demo-support' = '1' iken görünür
  if (name === 'support_suggestions' || name === 'support_suggestions_set') {
    const KEY = `demo-support-off:${sess()?.user.id}`;
    if (name === 'support_suggestions_set') { if (args.p_on) localStorage.removeItem(KEY); else localStorage.setItem(KEY, '1'); }
    return { data: { available: localStorage.getItem('demo-support') === '1', on: !localStorage.getItem(KEY), other_off: false }, error: null };
  }
  // Tanışmadaki dokuz sorunun izni (ortak öneri 20261224200000): önizlemede bayrak localStorage 'demo-intake-consent' = '1' iken açık
  if (name === 'intake_consents' || name === 'intake_consent_set') {
    const uid = sess()?.user.id;
    if (!uid || !myProfile()?.family_id) return { data: null, error: { message: 'Yalnız ebeveyn', code: '42501' } };
    const KEY = 'demo-intake-consents', flag = localStorage.getItem('demo-intake-consent') === '1';
    let all: Row[] = [];
    try { all = JSON.parse(localStorage.getItem(KEY) ?? '[]'); } catch {}
    if (name === 'intake_consent_set') {
      if (args.p_on && !flag) return { data: null, error: { message: 'Bu ayar şu an kullanılamıyor' } };
      const had = all.some((c) => c.user_id === uid && c.child_id === args.p_child);
      if (args.p_on && !had) all.push({ user_id: uid, child_id: args.p_child, version: args.p_version, at: now() });
      if (!args.p_on) {
        all = all.filter((c) => !(c.user_id === uid && c.child_id === args.p_child));
        db.intake_answers = db.intake_answers.filter((a: Row) => !(a.user_id === uid && a.child_id === args.p_child && /^child_(therapists|organizing|effort_avoid|waiting|rules_argue|tantrums|feelings|worry|transitions)$/.test(a.question_key)));
        save();
      }
      localStorage.setItem(KEY, JSON.stringify(all));
    }
    return { data: { available: flag, children: all.filter((c) => c.user_id === uid) }, error: null };
  }
  // Uzmandan gelen raporlar (ortak öneri 20261123100000): önizlemede kurgusal iki örnek, ilk açılışta "görüldü".
  // demo-report-2 içerik biçimi v2 (rapor Aşama 1b, öneri 20261202100000): haftalık sütun, rutin çizgisi, pay çubukları, önce / sonra.
  if (name === 'family_reports' || name === 'family_report') {
    const KEY = 'demo-report-seen';
    let seenMap: Record<string, string> = {};
    try { const raw = localStorage.getItem(KEY); seenMap = raw ? (raw.startsWith('{') ? JSON.parse(raw) : { 'demo-report-1': raw }) : {}; } catch {}
    const kid = db.children.find((c: Row) => c.id === 'c-nazli');
    const d = (n: number) => { const x = new Date(Date.now() - n * 864e5); return x.toISOString().slice(0, 10); };
    const mon = (k: number) => { const x = new Date(); x.setHours(12, 0, 0, 0); x.setDate(x.getDate() - ((x.getDay() + 6) % 7) - 7 * k); return iso(x); };
    const weeks = (n: number) => Array.from({ length: n }, (_, i) => mon(n - i));
    const base = { child_id: kid?.id ?? null, child_name: kid?.name ?? '', clinician_name: 'Elif Örnek, Aile danışmanı' };
    const rows = [
      { id: 'demo-report-3', ...base, title: 'Davranış trendi', period_start: mon(4), period_end: d(1), created_at: new Date(Date.now() - 600e3).toISOString() },
      { id: 'demo-report-2', ...base, title: 'Davranış trendi', period_start: mon(12), period_end: d(1), created_at: new Date(Date.now() - 1 * 3600e3).toISOString() },
      { id: 'demo-report-1', ...base, title: 'Aylık ilerleme özeti', period_start: d(30), period_end: d(1), created_at: new Date(Date.now() - 26 * 3600e3).toISOString() },
    ].map((r) => ({ ...r, seen_at: seenMap[r.id] ?? null }));
    if (name === 'family_reports') return { data: rows.filter((r) => !args.p_child || args.p_child === r.child_id), error: null };
    const row = rows.find((r) => r.id === args.p_id);
    if (!row) return { data: null, error: { message: 'Rapor bulunamadı' } };
    if (!row.seen_at) { row.seen_at = now(); seenMap[row.id] = row.seen_at; try { localStorage.setItem(KEY, JSON.stringify(seenMap)); } catch {} }
    const head = { child: { name: row.child_name }, period: { start: row.period_start, end: row.period_end }, footer: 'Örnek rapordur; adlar ve sayılar kurgusaldır.' };
    if (row.id === 'demo-report-1') {
      return { data: { ...row, content: { v: 1, ...head, sections: [
        { type: 'text', title: 'Genel', body: 'Bu ay sabah rutini daha düzenli ilerledi. Hatırlatma sayısı azaldı.\n\nÖnümüzdeki dönemde akşam rutinine odaklanacağız.' },
        { type: 'kv', title: 'Özet', rows: [['Tamamlanan adım', '64'], ['Düzenli gün', '22 / 30'], ['En düzenli rutin', 'Sabah rutini']] },
        { type: 'table', title: 'Rutinler', columns: ['Rutin', 'Hafta 1', 'Hafta 2', 'Hafta 3', 'Hafta 4'], rows: [['Sabah', '%60', '%70', '%80', '%85'], ['Akşam', '%40', '%45', '%55', '%60']] },
        { type: 'list', title: 'Evde deneyebileceğiniz', items: ['Akşam adımlarını aynı sırayla yapın.', 'Tamamlanan adımı hemen fark edin.'] },
      ] } }, error: null };
    }
    const w12 = weeks(12), w8 = weeks(8);
    if (row.id === 'demo-report-3') { // Mercek'in gönderdiği biçim (clinic-app trendShare.ts, v2, 4 hafta)
      const w4 = weeks(4);
      const beh = (title: string, kinds: string, kind: string, values: (number | null)[], body: string) => [
        { type: 'text', title, body },
        { type: 'series', title: `Haftalık kayıt · ${kinds}`, unit: kind === 'duration' ? 'dk' : 'olay', direction: 'down_good', weeks: w4,
          lines: [{ name: title, kind, style: 'solid', values, hollow: [] }], phases: [], medians: false, sessions: [0, 2],
          alt: `${title}, haftalık: ${values.map((v) => v ?? 'kayıt yok').join(', ')}.` },
      ];
      return { data: { ...row, content: { v: 2, ...head, footer: "Sizin Moyo'da bıraktığınız kayıtların özetidir; tanı ya da değerlendirme değildir.", sections: [
        { type: 'list', title: 'Kısaca', items: ["Son 4 haftada planlanan rutin adımlarının %70'i tamamlandı.", '4 hedef davranış için kayıt girdiniz.', 'Değişimi görmek için en az 6 haftalık rapor gerekiyor.'] },
        ...beh('Ekranı kapatırken ağlama', 'Sıklık, ABC', 'abc', [4, 4, 3, 1], '4 haftada 12 olay kaydettiniz; son hafta 1.'),
        ...beh('Kardeşine vurma', 'Sıklık', 'frequency', [4, 5, 4, 3], '4 haftada 16 olay kaydettiniz; son hafta 3.'),
        ...beh('Yatma saati direnci', 'Süre', 'duration', [16, 16, 10, 5], 'Haftalık süre: 16, 16, 10, 5 dk.'),
        ...beh('Ödev başında masadan kalkma', 'Sıklık', 'frequency', [null, null, 2, 2], '4 haftada 4 olay kaydettiniz; son hafta 2.'),
        { type: 'series', title: 'Haftalık tamamlama oranı', unit: '%', weeks: w4,
          lines: [{ name: 'Sabah rutini', kind: 'rate', style: 'solid', values: [71, 81, 71, 52], hollow: [] },
            { name: 'Akşam rutini', kind: 'rate', style: 'dash', values: [69, 81, 88, 50], hollow: [] },
            { name: 'Okul dönüşü', kind: 'rate', style: 'dot', values: [70, 100, 80, 30], hollow: [] }],
          phases: [], medians: false, sessions: [], alt: 'Her hafta planlanan adımların ne kadarının tamamlandığı.' },
        { type: 'bars', title: 'Adımlar', columns: ['Tamamlanan'], rows: ([['Diş fırçalama', 86], ['Giyinme', 82], ['Çanta hazırlama', 39], ['Pijama giyme', 82], ['Yatma kartı', 57], ['Ayakkabıları dolaba koyma', 65], ['Ara öğün', 75], ['Odayı toplama', 88]] as [string, number][])
          .map(([label, pct]) => ({ label, pct, values: [`%${pct}`], dim: false })), note: 'Son 4 haftada adımın planlandığı günlerin yüzde kaçında onaylandığı.' },
        { type: 'text', title: 'Uzmanınızın notu', body: 'Akşam rutininde ilk adımı birlikte başlatmayı deneyelim. Seansta konuşuruz.' },
      ] } }, error: null };
    }
    return { data: { ...row, content: { v: 2, ...head, sections: [
      { type: 'list', title: 'Kısaca', items: ['Ekranı kapatırken ağlama 12 haftada azaldı.', 'Sabah rutini son 4 haftada daha düzenli.', 'Önce–sonra cümlesinden sonra olumlu tepki daha sık.'] },
      { type: 'series', title: 'Ekranı kapatırken ağlama', unit: 'olay', direction: 'down_good', weeks: w12,
        lines: [{ name: 'Haftalık olay', kind: 'abc', style: 'solid', values: [6, 7, 5, null, 6, 4, 4, 3, 3, 2, 2, 1], hollow: [2] }],
        phases: [{ index: 5, label: '5 dakika önce uyar' }], medians: true, sessions: [1, 3, 5, 7, 9, 11],
        caption: 'Uyarı başladıktan sonra haftalık olay sayısı azaldı. Dördüncü haftada kayıt yok.',
        alt: `Ekranı kapatırken ağlama, haftalık olay sayısı: ${w12.length} hafta. Önce 6, 7, 5, kayıt yok, 6; 5 dakika önce uyar başladıktan sonra 4, 4, 3, 3, 2, 2, 1.` },
      { type: 'series', title: 'Haftalık kayıt · ABC, Süre', unit: 'dk', direction: 'down_good', weeks: w12,
        lines: [{ name: 'Ekranı kapatırken ağlama', kind: 'duration', style: 'solid', values: [16.5, 15.5, 15, 14, 13, 12, 11, 10, 9, 8, null, 6.5], hollow: [] }],
        phases: [{ index: 10, label: 'Önceden uyarı ve zamanlayıcı' }], medians: true, sessions: [6, 7, 9, 11],
        caption: 'Kesikli dikey çizgi: müdahale başlangıcı; üstünde uzmanınızın verdiği ad.',
        alt: 'Ekranı kapatırken ağlama, haftalık bir olayın tipik süresi, dakika: 16,5; 15,5; 15; 14; 13; 12; 11; 10; 9; 8; kayıt yok; 6,5.' },
      { type: 'series', title: 'Rutinler', unit: '%', weeks: w8,
        lines: [{ name: 'Sabah rutini', kind: 'rate', style: 'solid', values: [55, 60, 58, 70, 74, 80, 85, 88], hollow: [] },
          { name: 'Akşam rutini', kind: 'rate', style: 'dash', values: [40, 42, 45, 44, 50, 52, 55, 60], hollow: [] }],
        phases: [], medians: false, sessions: [],
        alt: 'Rutin tamamlama yüzdesi, 8 hafta. Sabah rutini yüzde 55\'ten 88\'e, akşam rutini yüzde 40\'tan 60\'a.' },
      { type: 'bars', title: 'Stratejiye göre olumlu tepki', columns: ['Strateji', 'Olumlu tepki', 'Olay'], ref: 47, ref_label: 'Bütün olaylarda',
        rows: [{ label: 'Önce–sonra cümlesi kur', pct: 68, values: ['%68', '22'], dim: false },
          { label: '5 dakika önce uyar', pct: 55, values: ['%55', '11'], dim: false },
          { label: 'Sakin kal, kısa konuş', pct: 40, values: ['%40', '5'], dim: true }],
        note: 'Soluk satırda olay sayısı az; yorum için erken.' },
      { type: 'dumbbell', title: 'Adımlar: ilk ve son 4 hafta', columns: ['İlk 4 hafta', 'Son 4 hafta'],
        rows: [{ label: 'Dişlerini fırçala', from: 70, to: 89 }, { label: 'Çantanı hazırla', from: 45, to: 72 }, { label: 'Yatağını topla', from: null, to: 60 }],
        note: '"Yatağını topla" dönemin ortasında eklendi.' },
      { type: 'text', title: 'Uzmanınızın notu', body: 'Uyarıyı aynı cümleyle sürdürelim. Akşam rutininde banyodan önceki adımı birlikte gözden geçireceğiz.' },
    ] } }, error: null };
  }
  // Uzmanla paylaşım silinince ailede kalan eğitimler: deneme verisinde yok (bölüm görünmez)
  if (name === 'family_kept_trainings') return { data: [], error: null };
  if (name === 'create_invite_code') {
    if (!me?.family_id) return { data: null, error: { message: 'Önce giriş yapmalısın' } };
    if (args.p_kind === 'child') db.invite_codes.forEach((i: Row) => { if (i.child_id === args.p_child_id && !i.used_at && i.expires_at > now()) i.expires_at = now(); });
    const row = {
      code: makeCode(), family_id: me.family_id, kind: args.p_kind ?? 'parent', child_id: args.p_child_id ?? null,
      created_by: uid, created_at: now(), expires_at: new Date(Date.now() + 15 * 60e3).toISOString(), used_at: null,
    };
    db.invite_codes.push(row);
    save();
    return { data: [{ code: row.code, expires_at: row.expires_at }], error: null };
  }
  // Kod hataları sunucudaki gibi: süresi doldu / kullanıldı / bulunamadı (ortak/sozlesme/durumlar.md 11)
  const codeErr = (inv: Row | undefined) => {
    const hint = !inv ? 'not_found' : inv.used_at ? 'used' : inv.expires_at <= now() ? 'expired' : null;
    if (!hint) return null;
    const message = hint === 'expired' ? 'Kodun süresi doldu (kodlar 15 dakika geçerli). Yeni kod iste.'
      : hint === 'used' ? 'Bu kod daha önce kullanıldı. Yeni kod iste.' : 'Kod bulunamadı. Harfleri kontrol et ya da yeni kod iste.';
    return { data: null, error: { message, hint, code: 'P0001' } };
  };
  if (name === 'redeem_child_code') {
    const inv = db.invite_codes.find((i: Row) => i.code === String(args.p_code).trim().toUpperCase() && i.kind === 'child');
    const bad = codeErr(inv);
    if (bad) return bad;
    const c = db.children.find((x: Row) => x.id === inv.child_id);
    db.children.forEach((x: Row) => { if (x.user_id === uid) x.user_id = null; });
    c.user_id = uid;
    inv.used_at = now(); inv.used_by = uid;
    save();
    return { data: { child_id: c.id, family_id: c.family_id, name: c.name, avatar: c.avatar }, error: null };
  }
  // Pofi Adası (M4) fonksiyonları: yaş bandı, ret + not, coin bakiyesi, cihaz bağlantısı
  const myChild = (id: string) => db.children.find((x: Row) => x.id === id && x.family_id === me?.family_id);
  if (name === 'set_child_age_band') {
    const c = myChild(args.p_child_id);
    if (!c) return { data: null, error: { message: 'Çocuk bulunamadı' } };
    c.age_band = args.p_band;
    save();
    return { data: null, error: null };
  }
  if (name === 'review_completion') {
    const key = { task_id: args.p_task_id, child_id: args.p_child_id, date: args.p_date };
    let row = db.completions.find((r: Row) => r.task_id === key.task_id && r.child_id === key.child_id && r.date === key.date);
    if (!row) { row = { id: uuid(), family_id: me.family_id, ...key, created_at: now() }; db.completions.push(row); }
    // ortak proposed/20261027130000_review_detail.sql: + retry, motivasyon 1–5, taş 0–6 (yalnız onayda)
    if (!['approved', 'rejected', 'pending', 'retry'].includes(args.p_status)) return { data: null, error: { message: 'Geçersiz durum' } };
    Object.assign(row, { status: args.p_status, parent_note: args.p_note ?? null, reviewed_at: now(), reviewed_by: uid,
      motivation: args.p_motivation ?? null, stones: args.p_status === 'approved' ? args.p_stones ?? null : null });
    save();
    return { data: null, error: null };
  }
  if (name === 'child_balance') {
    const c = myChild(args.p_child_id);
    if (!c) return { data: null, error: { message: 'Yetki yok' } };
    const earned = db.completions
      .filter((r: Row) => r.child_id === c.id && r.status === 'approved')
      .reduce((sum: number, r: Row) => sum + (db.task_assignments.find((a: Row) => a.task_id === r.task_id && a.child_id === c.id)?.coins ?? 0), 0);
    return { data: earned - (c.coins_spent ?? 0), error: null };
  }
  if (name === 'unlink_child_device') {
    const c = myChild(args.p_child_id);
    if (!c) return { data: null, error: { message: 'Çocuk bulunamadı' } };
    c.user_id = null;
    save();
    return { data: null, error: null };
  }
  if (name === 'join_family') {
    const inv = db.invite_codes.find((i: Row) => i.code === String(args.p_code).trim().toUpperCase() && i.kind === 'parent');
    const bad = codeErr(inv);
    if (bad) return bad;
    if (inv.family_id === me.family_id) return { data: null, error: { message: 'Zaten bu ailedesin' } };
    const old = me.family_id;
    me.family_id = inv.family_id;
    inv.used_at = now(); inv.used_by = uid;
    if (old && !db.profiles.some((p: Row) => p.family_id === old)) {
      const fam = db.families.filter((f: Row) => f.id === old);
      db.families = db.families.filter((f: Row) => f.id !== old);
      cascade('families', fam);
    }
    save();
    return { data: { family_id: inv.family_id }, error: null };
  }
  if (name === 'delete_account') {
    const fid = me?.family_id;
    db.profiles = db.profiles.filter((p: Row) => p.id !== uid);
    if (fid && !db.profiles.some((p: Row) => p.family_id === fid)) {
      const fam = db.families.filter((f: Row) => f.id === fid);
      db.families = db.families.filter((f: Row) => f.id !== fid);
      cascade('families', fam);
    }
    db.users = db.users.filter((u) => u.id !== uid);
    save();
    return { data: null, error: null };
  }
  // Klinik (ClinicApp) fonksiyonları: sunucudaki 20261019000000_clinic.sql ile aynı kurallar
  const err = (message: string) => ({ data: null, error: { message } });
  const clinicActive = (id: string) => {
    const c = db.clinics.find((x: Row) => x.id === id);
    return !!c && (['small', 'business', 'custom'].includes(c.plan) || (c.plan === 'trial' && c.trial_ends_at > now()));
  };
  // Bu çocuğun bu paylaşımdan önce başka bir klinikle paylaşımı var mı (önceki uzman kayıtları)
  const hasHistory = (l: Row) => db.clinic_links.some((o: Row) => o.child_id === l.child_id && o.clinic_id !== l.clinic_id && o.consent_at <= l.consent_at);
  const anyInvite = (code: string, kind: string) =>
    db.clinic_invites.find((i: Row) => i.code === String(code ?? '').trim().toUpperCase() && i.kind === kind);
  const openInvite = (code: string, kind: string) => {
    const i = anyInvite(code, kind);
    return i && !codeErr(i) ? i : undefined;
  };
  if (name === 'clinician_me') {
    const m = myClinician();
    if (!m) return { data: null, error: null };
    const c = db.clinics.find((x: Row) => x.id === m.clinic_id);
    return { data: { id: m.id, name: m.name, title: m.title, role: m.role, clinic_id: c.id, clinic: c.name, plan: c.plan, seat_limit: c.seat_limit, trial_ends_at: c.trial_ends_at, active: clinicActive(c.id) }, error: null };
  }
  if (name === 'clinic_create_invite') {
    const m = myClinician();
    if (!m) return err('Yalnızca uzman hesabı');
    if (args.p_kind === 'clinician' && m.role !== 'owner') return err('Ekibe yalnızca klinik sahibi davet eder');
    let code = makeCode();
    while (db.clinic_invites.some((i: Row) => i.code === code)) code = makeCode();
    const row = { code, clinic_id: m.clinic_id, clinician_id: m.id, kind: args.p_kind ?? 'family', label: String(args.p_label ?? '').slice(0, 60),
      created_at: now(), expires_at: new Date(Date.now() + 15 * 60e3).toISOString(), used_at: null, used_by: null };
    db.clinic_invites.push(row);
    save();
    return { data: { code, expires_at: row.expires_at }, error: null };
  }
  if (name === 'clinic_invite_preview') {
    if (!me?.family_id) return err('Önce ebeveyn olarak giriş yapmalısın');
    const inv = openInvite(args.p_code, 'family');
    if (!inv) return codeErr(anyInvite(args.p_code, 'family'))!;
    const m = db.clinicians.find((x: Row) => x.id === inv.clinician_id);
    return { data: { clinic: db.clinics.find((x: Row) => x.id === inv.clinic_id)?.name, clinician: m?.name ?? '', title: m?.title ?? '' }, error: null };
  }
  if (name === 'redeem_clinic_invite') {
    if (!me?.family_id) return err('Önce ebeveyn olarak giriş yapmalısın');
    if (!myChild(args.p_child_id)) return err('Çocuk bulunamadı');
    const inv = openInvite(args.p_code, 'family');
    if (!inv) return codeErr(anyInvite(args.p_code, 'family'))!;
    if (db.clinic_links.some((l: Row) => l.clinic_id === inv.clinic_id && l.child_id === args.p_child_id && l.status === 'active')) {
      return err('Bu çocuk bu klinikle zaten paylaşılıyor');
    }
    const id = uuid();
    db.clinic_links.push({ id, clinic_id: inv.clinic_id, clinician_id: inv.clinician_id, family_id: me.family_id, child_id: args.p_child_id,
      label: inv.label, status: 'active', consent_by: uid, consent_at: now(), revoked_at: null, created_at: now() });
    inv.used_at = now(); inv.used_by = uid;
    save();
    return { data: { link_id: id }, error: null };
  }
  if (name === 'redeem_clinic_invite_children') {
    if (!me?.family_id) return err('Önce ebeveyn olarak giriş yapmalısın');
    const ids: string[] = [...new Set<string>(args.p_child_ids ?? [])];
    if (!ids.length) return err('En az bir çocuk seç');
    if (ids.some((c) => !myChild(c))) return err('Çocuk bulunamadı');
    const inv = openInvite(args.p_code, 'family');
    if (!inv) return codeErr(anyInvite(args.p_code, 'family'))!;
    const linkIds: string[] = [];
    ids.forEach((child_id) => {
      if (db.clinic_links.some((l: Row) => l.clinic_id === inv.clinic_id && l.child_id === child_id && l.status === 'active')) return;
      const id = uuid();
      linkIds.push(id);
      db.clinic_links.push({ id, clinic_id: inv.clinic_id, clinician_id: inv.clinician_id, family_id: me.family_id, child_id,
        label: inv.label, status: 'active', consent_by: uid, consent_at: now(), revoked_at: null, created_at: now() });
    });
    inv.used_at = now(); inv.used_by = uid;
    save();
    return { data: { link_ids: linkIds, clinic_id: inv.clinic_id }, error: null };
  }
  if (name === 'clinic_share_child') {
    if (!me?.family_id) return err('Önce ebeveyn olarak giriş yapmalısın');
    if (!myChild(args.p_child_id)) return err('Çocuk bulunamadı');
    const base = db.clinic_links.find((l: Row) => l.family_id === me.family_id && l.clinic_id === args.p_clinic_id && l.status === 'active');
    if (!base) return err('Bu uzmanla etkin paylaşım yok; uzmandan yeni kod iste');
    const have = db.clinic_links.find((l: Row) => l.clinic_id === args.p_clinic_id && l.child_id === args.p_child_id && l.status === 'active');
    if (have) return { data: { link_id: have.id }, error: null };
    const id = uuid();
    db.clinic_links.push({ id, clinic_id: args.p_clinic_id, clinician_id: base.clinician_id, family_id: me.family_id, child_id: args.p_child_id,
      label: '', status: 'active', consent_by: uid, consent_version: args.p_consent_version ?? null, consent_at: now(), revoked_at: null, created_at: now() });
    save();
    return { data: { link_id: id }, error: null };
  }
  if (name === 'register_push_token' || name === 'unregister_push_token') return { data: null, error: null };
  if (name === 'mark_notifications_read') {
    let n = 0;
    db.notifications.forEach((r: Row) => {
      if (r.user_id === uid && !r.read_at && (!args.p_ids || args.p_ids.includes(r.id))) { r.read_at = now(); n++; }
    });
    save();
    return { data: n, error: null };
  }
  if (name === 'revoke_clinic_link') {
    const m = myClinician();
    const l = db.clinic_links.find((x: Row) => x.id === args.p_link_id && x.status === 'active'
      && ((me?.family_id && x.family_id === me.family_id) || (m && x.clinic_id === m.clinic_id)));
    if (!l) return err('Paylaşım bulunamadı');
    Object.assign(l, { status: 'revoked', revoked_at: now(), revoked_by: uid });
    save();
    return { data: null, error: null };
  }
  if (name === 'family_clinic_links') {
    const rows = db.clinic_links.filter((l: Row) => l.family_id === me?.family_id && l.status === 'active').map((l: Row) => {
      const m = db.clinicians.find((x: Row) => x.id === l.clinician_id);
      return { link_id: l.id, clinic_id: l.clinic_id, child_id: l.child_id, clinic: db.clinics.find((x: Row) => x.id === l.clinic_id)?.name ?? '', clinician: m?.name ?? '', title: m?.title ?? '', consent_at: l.consent_at,
        history_shared: db.clinic_link_history.some((h: Row) => h.link_id === l.id), history_available: hasHistory(l), verified_as: m?.id === 'demo-clinician' ? 'Klinik psikolog' : null };
    });
    return { data: rows, error: null };
  }
  // Uzman daveti (20261026100000_family_invite_links.sql)
  const famInvite = (key: string) => db.clinic_invites.find((i: Row) => i.kind === 'family'
    && (i.code === String(key ?? '').trim().toUpperCase() || i.token === String(key ?? '').trim().toLowerCase()));
  const rejected = (reason: string) => ({ data: null, error: { message: reason === 'expired' ? 'Davetin süresi doldu (davetler 3 gün geçerli). Uzmanından yeni davet iste.'
    : reason === 'used' ? 'Bu davet başka bir ailede kullanıldı. Uzmanından yeni davet iste.' : 'Davet bulunamadı. Kodu kontrol et ya da uzmanından yeni davet iste.', hint: reason } as any });
  const inviteRow = (i: Row) => {
    const m = db.clinicians.find((x: Row) => x.id === i.clinician_id);
    return { code: i.code, clinic_id: i.clinic_id, clinic: db.clinics.find((x: Row) => x.id === i.clinic_id)?.name ?? '', clinician: m?.name ?? '', title: m?.title ?? '',
      verified_as: null, child_name: i.child_name, child_age_group: i.child_age_group, claimed_at: i.claimed_at,
      has_plan: db.care_modules.some((x: Row) => x.invite_code === i.code) };
  };
  if (name === 'parent_setup_complete') {
    if (!me) return err('Önce ebeveyn olarak giriş yapmalısın');
    me.setup_completed_at = me.setup_completed_at ?? now();
    save();
    return { data: me.setup_completed_at, error: null };
  }
  if (name === 'family_pending_invites') {
    return { data: db.clinic_invites.filter((i: Row) => i.kind === 'family' && i.claimed_family === me?.family_id && !i.used_at && !i.revoked_at).map(inviteRow), error: null };
  }
  if (name === 'claim_clinic_invite') {
    if (!me?.family_id) return err('Önce ebeveyn olarak giriş yapmalısın');
    const i = famInvite(args.p_key);
    if (!i) return rejected('not_found');
    if (i.revoked_at) return rejected('expired');
    if (i.claimed_at && i.claimed_family !== me.family_id) return rejected('used');
    if (!i.claimed_at) {
      if (i.used_at) return rejected('used');
      if (i.expires_at <= now()) return rejected('expired');
      Object.assign(i, { claimed_at: now(), claimed_family: me.family_id });
      save();
    }
    return { data: inviteRow(i), error: null };
  }
  if (name === 'family_decline_invite') {
    const i = famInvite(args.p_key);
    if (!i || i.used_at || i.revoked_at) return err('Davet bulunamadı');
    Object.assign(i, { declined_at: now(), revoked_at: now(), child_name: null, child_age_group: null });
    save();
    return { data: null, error: null };
  }
  if (name === 'family_accept_invite') {
    if (!me?.family_id) return err('Önce ebeveyn olarak giriş yapmalısın');
    const i = famInvite(args.p_key);
    if (!i) return rejected('not_found');
    if (i.revoked_at) return rejected('expired');
    if (i.used_at) return rejected('used');
    let ids: string[] = [...(args.p_child_ids ?? [])];
    const c = args.p_child;
    if (c) {
      const nm = String(c.name ?? '').trim();
      if (!nm || nm.length > 40) return err('Çocuğun adını yaz (en çok 40 harf)');
      const dup = db.children.find((x: Row) => x.family_id === me.family_id && x.name.trim().toLowerCase() === nm.toLowerCase() && !ids.includes(x.id));
      if (dup && !c.allow_duplicate) {
        return { data: { error: 'duplicate_child', child_id: dup.id, name: dup.name, message: 'Kayıtlarında bu isimde bir çocuk var. Aynı çocuksa onu seç; değilse yine de ekleyebilirsin.' }, error: null };
      }
      const id = uuid();
      db.children.push({ id, family_id: me.family_id, name: nm, avatar: c.avatar || 'kedi', gender: c.gender ?? null, birthday: c.birthday ?? null,
        age_band: ['K', 'A'].includes(c.age_group) ? 'A' : ['B', 'C'].includes(c.age_group) ? 'B' : null, user_id: null, created_at: now() });
      ids = [...ids, id];
    }
    if (!ids.length) return err('En az bir çocuk seç');
    const linkIds: string[] = [];
    ids.forEach((child_id) => {
      const id = uuid();
      linkIds.push(id);
      db.clinic_links.push({ id, clinic_id: i.clinic_id, clinician_id: i.clinician_id, family_id: me.family_id, child_id, label: '', status: 'active',
        consent_by: uid, consent_at: now(), revoked_at: null, created_at: now(), consent_version: args.p_consent_version });
      if (args.p_share_history) db.clinic_link_history.push({ link_id: id, consent_version: args.p_history_version });
    });
    Object.assign(i, { used_at: now(), used_by: uid, child_name: null, child_age_group: null });
    save();
    return { data: { link_ids: linkIds, child_ids: ids, clinic_id: i.clinic_id }, error: null };
  }
  if (name === 'clinic_link_history_set') {
    const l = db.clinic_links.find((x: Row) => x.id === args.p_link_id && x.family_id === me?.family_id);
    if (!l) return err('Paylaşım bulunamadı');
    db.clinic_link_history = db.clinic_link_history.filter((h: Row) => h.link_id !== l.id);
    if (args.p_on) db.clinic_link_history.push({ link_id: l.id, consent_version: args.p_consent_version });
    save();
    return { data: 1, error: null };
  }
  if (name === 'family_care_plan') {
    const l = db.clinic_links.find((x: Row) => x.id === args.p_link_id && x.family_id === me?.family_id && x.status === 'active');
    if (!l) return { data: null, error: null };
    const week = day(-6);
    return { data: {
      goals: db.clinic_goals.filter((g: Row) => g.link_id === l.id && g.shared && !g.archived)
        .map((g: Row) => ({ id: g.id, title: g.title, description: g.description, target: g.target ?? '', home_support: g.home_support ?? '', status: g.status ?? 'active' })),
      // Takip planı yeniden tasarımı (proposed/20261102100000_plan_redesign): programın hedefleri ve kabul edilen rutinler
      modules: db.care_modules.filter((m: Row) => m.link_id === l.id && m.status !== 'planned').map((m: Row) => ({ ...m,
        goal_ids: m.id === 'm-rutin' ? ['g-sabah'] : [],
        practiced_week: db.care_module_logs.filter((x: Row) => x.module_id === m.id && x.practiced && x.day >= week).length })),
      routines: Object.values(db.clinic_task_suggestions.filter((x: Row) => x.link_id === l.id && x.status === 'accepted' && (x.kind ?? 'new') === 'new')
        .reduce((acc: Record<string, Row>, x: Row) => {
          const k = x.routine_group ?? x.id;
          const r = acc[k] ??= { id: k, title: x.routine_title ?? x.title, icon: x.routine_icon ?? x.emoji, single: !x.routine_group, goal_id: x.goal_id ?? null, task_ids: [] };
          if (x.task_id) r.task_ids.push(x.task_id);
          return acc;
        }, {})),
    }, error: null };
  }
  if (name === 'family_premium') {
    const fid = args.p_family_id ?? me?.family_id;
    const own = db.family_subscriptions.some((s: Row) => s.family_id === fid && s.plan === 'premium');
    return { data: own || db.clinic_links.some((l: Row) => l.family_id === fid && l.status === 'active' && clinicActive(l.clinic_id)), error: null };
  }
  // Abonelik (20261021140000_subscriptions.sql)
  const fam = db.families.find((f: Row) => f.id === me?.family_id);
  const cfg = { enforce: false, trial_days: 14, free_max_tasks: 3, free_max_children: 1, ...(db.billing ?? {}) };
  const access = () => {
    const sub = db.family_subscriptions.find((x: Row) => x.family_id === fam?.id);
    const premium = sub?.plan === 'premium' && (!sub.period_end || sub.period_end > now());
    const end = fam?.trial_started_at ? new Date(new Date(fam.trial_started_at).getTime() + (fam.trial_days ?? cfg.trial_days) * 864e5) : null;
    const state = premium ? 'premium' : !end ? 'pending' : end.getTime() > Date.now() ? 'trial' : 'expired';
    return {
      state, enforced: cfg.enforce, full: state !== 'expired' || !cfg.enforce, trial_ends_at: end?.toISOString() ?? null,
      days_left: state === 'trial' ? Math.ceil((end!.getTime() - Date.now()) / 864e5) : null,
      plan: premium ? sub.billing : null, period_end: premium ? sub.period_end : null, auto_renew: premium ? sub.auto_renew : null,
      limits: { max_tasks: cfg.free_max_tasks, max_children: cfg.free_max_children },
    };
  };
  // Misafir kartı (ortak proposed/20261028120000_guest_pass.sql)
  if (name === 'create_guest_pass') {
    db.guest_passes = db.guest_passes ?? [];
    const g = db.guest_passes.find((x: Row) => x.family_id === fam?.id && !x.redeemed_at && x.expires_at > now());
    if (g) return { data: { code: g.code, expires_at: g.expires_at, new: false }, error: null };
    const row = { code: Array.from({ length: 8 }, () => CODE_CHARS[Math.floor(Math.random() * CODE_CHARS.length)]).join(''), family_id: fam?.id,
      created_by: uid, created_at: now(), expires_at: new Date(Date.now() + 60 * 864e5).toISOString(), redeemed_family: null, redeemed_at: null };
    db.guest_passes.push(row);
    save();
    return { data: { code: row.code, expires_at: row.expires_at, new: true }, error: null };
  }
  if (name === 'redeem_guest_pass') {
    const g = (db.guest_passes ?? []).find((x: Row) => x.code === String(args.p_code ?? '').trim().toUpperCase());
    const e = !g ? 'not_found' : g.redeemed_at ? 'used' : g.expires_at <= now() ? 'expired' : g.family_id === fam?.id ? 'own'
      : fam?.trial_days ? 'already' : fam?.trial_started_at && fam.trial_started_at < ago(cfg.trial_days * 1440) ? 'not_new' : null;
    if (e) return { data: { ok: false, error: e }, error: null };
    fam.trial_days = cfg.trial_days + 7;
    fam.trial_started_at = fam.trial_started_at ?? now();
    Object.assign(g, { redeemed_family: fam.id, redeemed_at: now() });
    save();
    return { data: { ok: true, trial_ends_at: new Date(new Date(fam.trial_started_at).getTime() + 14 * 864e5).toISOString() }, error: null };
  }
  // Davet özeti (önizlemede örnek: 2 aile başladı, 1'i abone oldu → 1 ay)
  if (name === 'my_referrals') {
    return { data: { joined: 2, paid: 1, months: 1, year_left: 11, pending_codes: 0, codes: [], bonus_until: null }, error: null };
  }
  const premiumErr = (what: string) => ({ data: null, error: { message: `Bu özellik Premium üyelikte: ${what}`, hint: 'premium_required', code: 'P0001' } });
  if (name === 'family_access') return { data: access(), error: null };

  // Mesajlar (20261021150000_messages.sql)
  if (name === 'mark_messages_read') {
    let n = 0;
    db.messages.forEach((m: Row) => { if (m.child_id === args.p_child_id && m.family_id === me?.family_id && m.sender === 'child' && !m.read_at) { m.read_at = now(); n++; } });
    save();
    return { data: n, error: null };
  }

  // Güneş Taşı ve ödüller (20261021160000_sun_stones_rewards.sql)
  const stones = (cid: string) => db.sun_stone_ledger.filter((l: Row) => l.child_id === cid).reduce((a: number, l: Row) => a + l.amount, 0);
  const spend = (cid: string, amount: number, reason: string, note: string | null) => {
    const bal = stones(cid);
    if (bal < amount) return { data: null, error: { message: `Yeterli Güneş Taşı yok (bakiye ${bal}, gereken ${amount})`, hint: 'not_enough_stones' } };
    db.sun_stone_ledger.push({ id: db.sun_stone_ledger.length + 1, family_id: me.family_id, child_id: cid, amount: -amount, reason, ref: uuid(), note, created_by: uid, created_at: now() });
    return null;
  };
  // Yasal metinler ve KVKK başvurusu (ortak 20261027200000_legal.sql)
  const legalFor = (app: string) => db.legal_documents.filter((d: Row) => d.apps.includes(app)).map((d: Row) => ({
    ...d, accepted_at: db.legal_acceptances.find((a: Row) => a.user_id === uid && a.doc_key === d.key && a.version === d.version)?.accepted_at ?? null,
  }));
  const legalPend = (app: string) => legalFor(app).filter((d: Row) => d.requires_acceptance && !d.accepted_at);
  if (name === 'legal_documents_for') return { data: legalFor(args.p_app), error: null };
  if (name === 'legal_pending') return { data: legalPend(args.p_app), error: null };
  if (name === 'legal_accept') {
    if (args.p_app === 'child' && !me) return err('Moyo Oyun koşullarını veli Moyo\'da onaylar');
    for (const x of args.p_docs ?? []) {
      if (!db.legal_acceptances.some((a: Row) => a.user_id === uid && a.doc_key === x.key && a.version === x.version))
        db.legal_acceptances.push({ user_id: uid, doc_key: x.key, version: x.version, app: args.p_app, accepted_at: now() });
    }
    save();
    return { data: legalPend(args.p_app), error: null };
  }
  if (name === 'kvkk_request_create') {
    if (['correct', 'object', 'damages', 'other'].includes(args.p_kind) && String(args.p_detail ?? '').trim().length < 5) return err('Talebini kısaca yaz');
    const r = { id: uuid(), user_id: uid, app: args.p_app, kind: args.p_kind, detail: args.p_detail ?? '', child_id: args.p_child ?? null,
      status: 'received', received_at: now(), due_at: new Date(Date.now() + 30 * 864e5).toISOString(), answered_at: null };
    db.kvkk_requests.push(r);
    save();
    return { data: { id: r.id, status: r.status, received_at: r.received_at, due_at: r.due_at }, error: null };
  }
  if (name === 'my_kvkk_requests') return { data: db.kvkk_requests.filter((r: Row) => r.user_id === uid).reverse(), error: null };
  // Ebeveyn görevi işareti ve hediye (ortak 20261027140000_parent_tasks_gifts.sql)
  const pbal = () => Math.max(0, db.parent_stone_ledger.filter((l: Row) => l.user_id === uid).reduce((a: number, l: Row) => a + l.amount, 0));
  // Seans planlama (öneri 20261105100000_sessions.sql; akislar.md 20)
  if (name.startsWith('family_session') || name === 'family_offer_respond' || name === 'family_booking_slots' || name === 'family_book_slot') {
    const fam = me?.family_id;
    const KIND: Row = { individual: 'Bireysel seans', family: 'Aile görüşmesi', parent: 'Ebeveyn görüşmesi', group: 'Grup seansı', intake: 'İlk görüşme' };
    const visible = (db.clinic_sessions as Row[]).filter((x) => db.clinic_links.some((l: Row) => l.id === x.link_id && l.status === 'active' && l.family_id === fam)
      && (x.status !== 'offered' || x.offer_expires_at > now()));
    const slotsFor = () => {
      const out: Row[] = [];
      for (let d = 2; d <= 9; d++) for (const h of [10, 11, 16]) {
        const t = new Date(); t.setDate(t.getDate() + d); t.setHours(h, 0, 0, 0);
        if (t.getDay() === 0 || t.getDay() === 6) continue;
        const iso2 = t.toISOString();
        if (!(db.clinic_sessions as Row[]).some((x) => x.starts_at === iso2 && x.status === 'planned')) out.push({ starts_at: iso2, duration_min: 45 });
      }
      return out;
    };
    const find = () => visible.find((x) => x.id === args.p_id);
    // Seans değişikliği (ortak öneri 20261201100000_session_changes.sql, akislar.md 20.1): önizlemede uzman yanıt vermez
    const reqs: Row[] = (db.session_requests ??= []);
    const lastReq = (sid: string) => {
      const q = reqs.filter((r) => r.session_id === sid).sort((a, b) => (a.created_at < b.created_at ? 1 : -1))[0];
      return q ? { ...q, status: q.status === 'pending' && q.expires_at <= now() ? 'expired' : q.status } : null;
    };
    if (name === 'family_sessions') return { data: visible.sort((a, b) => (a.starts_at < b.starts_at ? -1 : 1)).map((x) => {
      const l = db.clinic_links.find((k: Row) => k.id === x.link_id);
      return { ...x, child_id: l.child_id, child: db.children.find((c: Row) => c.id === l.child_id)?.name ?? '',
        clinician: db.clinicians.find((c: Row) => c.id === x.clinician_id)?.name ?? '', clinic: db.clinics.find((c: Row) => c.id === x.clinic_id)?.name ?? '',
        kind_label: KIND[x.kind] ?? 'Görüşme', reminders: [1440, 120],
        cancelled_by: x.cancelled_by ?? null, clinician_note: x.clinician_note ?? null, clinician_note_at: x.clinician_note_at ?? null, request: lastReq(x.id) };
    }), error: null };
    if (name === 'family_session_change_request') {
      const x = find(); if (!x) return err('session_not_found');
      if (x.status !== 'planned' || x.starts_at <= now()) return err('session_closed');
      if (new Date(x.starts_at).getTime() < Date.now() + 3 * 3600e3) return err('request_too_late');
      if (lastReq(x.id)?.status === 'pending') return err('request_pending');
      if (reqs.filter((r) => r.session_id === x.id && r.created_at > ago(1440)).length >= 3) return err('too_many_requests');
      const opts = Array.isArray(args.p_options) ? args.p_options : [];
      const days = opts.map((o: Row) => o.date);
      if (!opts.length || opts.length > 3 || new Set(days).size !== days.length || opts.some((o: Row) => !o.date || !!o.part === !!o.time)) return err('bad_options');
      const id = uuid(), exp = new Date(Math.min(Date.now() + 48 * 3600e3, new Date(x.starts_at).getTime())).toISOString();
      reqs.push({ id, session_id: x.id, status: 'pending', options: [...opts].sort((a: Row, b: Row) => (a.date < b.date ? -1 : 1)),
        note: (args.p_note ?? '').trim().slice(0, 300) || null, created_at: now(), expires_at: exp, answer_note: null, answered_at: null, new_starts_at: null });
      save(); return { data: { id, expires_at: exp }, error: null };
    }
    if (name === 'family_session_change_withdraw') {
      const q = reqs.find((r) => r.id === args.p_request); if (!q) return err('request_not_found');
      if (q.status !== 'pending') return err('request_not_pending');
      q.status = 'withdrawn'; save(); return { data: null, error: null };
    }
    if (name === 'family_session_cancel') {
      const x = find(); if (!x) return err('session_not_found');
      if (x.status !== 'planned' || x.starts_at <= now()) return err('session_closed');
      reqs.filter((r) => r.session_id === x.id && r.status === 'pending').forEach((r) => { r.status = 'withdrawn'; });
      x.status = 'cancelled'; x.cancelled_by = 'family'; save(); return { data: null, error: null };
    }
    if (name === 'family_session_respond') {
      const x = find(); if (!x) return err('session_not_found');
      if (x.status !== 'planned' || x.starts_at <= now()) return err('session_closed');
      x.family_response = args.p_response; x.family_note = (args.p_note ?? '').trim().slice(0, 300) || null; save(); return { data: null, error: null };
    }
    if (name === 'family_offer_respond') {
      const x = find(); if (!x || x.status !== 'offered') return err('offer_not_found');
      x.status = args.p_accept ? 'planned' : 'cancelled'; x.family_response = args.p_accept ? 'ok' : null; x.offer_expires_at = null; save();
      return { data: x.status, error: null };
    }
    if (name === 'family_booking_slots') return { data: db.clinic_links.some((l: Row) => l.id === args.p_link_id && l.family_id === fam && l.status === 'active') ? slotsFor() : [], error: null };
    if (name === 'family_book_slot') {
      if (!slotsFor().some((x) => x.starts_at === args.p_starts_at)) return err('slot_not_available');
      if ((db.clinic_sessions as Row[]).filter((x) => x.link_id === args.p_link_id && x.booked_by === 'family' && x.status === 'planned' && x.starts_at > now()).length >= 2) return err('too_many_bookings');
      const l = db.clinic_links.find((k: Row) => k.id === args.p_link_id);
      const id = uuid();
      db.clinic_sessions.push({ id, link_id: l.id, clinic_id: l.clinic_id, clinician_id: l.clinician_id, starts_at: args.p_starts_at, duration_min: 45,
        kind: 'individual', mode: 'in_person', room: 'Oda 2', location: 'Kadıköy', status: 'planned', family_response: 'ok', family_note: null,
        booked_by: 'family', offer_expires_at: null, series: false });
      save(); return { data: id, error: null };
    }
  }
  // Ebeveyn eğitimi (öneri 20261110100000_parent_trainings.sql, akislar.md 23): aile yalnız işlevlerle; taslak görünmez
  if (name.startsWith('family_training')) {
    const fam = me?.family_id;
    if (!fam) return err('Önce ebeveyn olarak giriş yapmalısın');
    const linkOk = (id: string) => db.clinic_links.some((l: Row) => l.id === id && l.family_id === fam && l.status === 'active');
    const actor = (tid: string) => { const t = db.parent_trainings.find((x: Row) => x.id === tid);
      return !!t && t.status === 'active' && linkOk(t.link_id) && (!t.parent_id || t.parent_id === uid); };
    const trDay = () => new Date(Date.now() + 3 * 3600e3).toISOString().slice(0, 10);
    if (name === 'family_trainings') {
      const by = (a: Row, b: Row) => (a.position ?? 0) - (b.position ?? 0) || String(a.created_at).localeCompare(String(b.created_at));
      const list = (db.parent_trainings as Row[]).filter((t) => t.status !== 'draft' && linkOk(t.link_id))
        .sort((a, b) => String(b.started_at).localeCompare(String(a.started_at))).map((t) => {
          const l = db.clinic_links.find((k: Row) => k.id === t.link_id);
          return { id: t.id, link_id: t.link_id, child_id: l.child_id, child_name: db.children.find((c: Row) => c.id === l.child_id)?.name ?? null,
            title: t.title, status: t.status, started_at: t.started_at, activated_at: t.activated_at ?? null, mastered_at: t.mastered_at ?? null,
            parent_id: t.parent_id ?? null, parent_name: t.parent_name ?? '', mine: !t.parent_id || t.parent_id === uid,
            modules: (db.parent_training_modules as Row[]).filter((m) => m.training_id === t.id && !m.archived).sort(by)
              .map(({ id, item_key, position, completed_at, correct, total, answers }) => ({ id, item_key, position, completed_at, correct, total, answers })),
            tasks: (db.parent_training_tasks as Row[]).filter((k) => k.training_id === t.id && !k.archived).sort(by)
              .map(({ id, title, description, measure, position }) => ({ id, title, description, measure, position })),
            logs: (db.parent_training_logs as Row[]).filter((g) => g.training_id === t.id).sort((a, b) => String(b.day).localeCompare(String(a.day))),
            todos: (db.parent_training_todos as Row[]).filter((d) => d.training_id === t.id && !d.archived).sort(by)
              .map(({ id, title, description, done_at, rating, reflection, created_at }) => ({ id, title, description, done_at, rating, reflection, created_at })) };
        });
      return { data: list, error: null };
    }
    if (name === 'family_training_module_complete') {
      const m = db.parent_training_modules.find((x: Row) => x.id === args.p_module && !x.archived);
      if (!m || !actor(m.training_id)) return err('training_not_found');
      if (!m.completed_at) Object.assign(m, { completed_at: now(), completed_by: uid, answers: args.p_answers ?? null,
        correct: args.p_total == null ? null : args.p_correct ?? 0, total: args.p_total ?? null });
      save(); return { data: m.id, error: null };
    }
    if (name === 'family_training_log') {
      const k = db.parent_training_tasks.find((x: Row) => x.id === args.p_task && !x.archived);
      if (!k || !actor(k.training_id)) return err('training_not_found');
      if (k.measure === 'frequency' && args.p_count == null) return err('count_required');
      if (k.measure === 'accuracy' && (args.p_successes == null || args.p_attempts == null)) return err('attempts_required');
      if (k.measure === 'duration' && args.p_minutes == null) return err('minutes_required');
      const id = uuid();
      db.parent_training_logs.push({ id, task_id: k.id, training_id: k.training_id, family_id: fam, day: args.p_day ?? trDay(),
        count: k.measure === 'frequency' ? args.p_count : null, successes: k.measure === 'accuracy' ? args.p_successes : null,
        attempts: k.measure === 'accuracy' ? args.p_attempts : null, minutes: k.measure === 'duration' ? args.p_minutes : null,
        reflection: String(args.p_reflection ?? '').slice(0, 255), created_by: uid, created_at: now() });
      save(); return { data: id, error: null };
    }
    if (name === 'family_training_todo_set') {
      const d = db.parent_training_todos.find((x: Row) => x.id === args.p_todo && !x.archived);
      if (!d || !actor(d.training_id)) return err('training_not_found');
      Object.assign(d, args.p_done ? { done_at: d.done_at ?? now(), done_by: d.done_by ?? uid, rating: args.p_rating ?? null, reflection: String(args.p_reflection ?? '').slice(0, 140) }
        : { done_at: null, done_by: null, rating: null, reflection: '' });
      save(); return { data: null, error: null };
    }
  }
  // "Bugün olmadı" (öneri 20261202110000_report_phase2, akislar.md 24 adım 7): bugün ve son 7 gün, geri alınabilir
  if (name === 'family_behavior_none') {
    const fam = me?.family_id;
    const l = (db.clinic_links as Row[]).find((x) => x.id === args.p_link && x.family_id === fam && x.status === 'active');
    if (!fam || !l) return err('link_not_found');
    const b = (db.clinic_target_behaviors as Row[]).find((x) => x.id === args.p_behavior && x.link_id === l.id && !x.archived && x.parent_logging);
    if (!b) return err('behavior_not_found');
    const day = String(args.p_day ?? iso(new Date()));
    const today = iso(new Date()), first = iso(new Date(Date.now() - 7 * 864e5)), start = String(b.started_at ?? b.created_at ?? '').slice(0, 10);
    if (day > today || day < first || (start && day < start)) return err('date_out_of_range');
    const list = db.behavior_none_days as Row[];
    const has = list.find((r) => r.behavior_id === b.id && r.day === day);
    if (args.p_on === false) { db.behavior_none_days = list.filter((r) => r !== has); save(); return { data: false, error: null }; }
    if ((db.behavior_incidents as Row[]).some((r) => r.behavior_id === b.id && iso(new Date(r.occurred_at)) === day)) return err('incident_exists');
    if (!has) list.push({ id: uuid(), behavior_id: b.id, behavior_title: b.title, day, link_id: l.id, family_id: fam, child_id: l.child_id, created_by: uid, created_at: now() });
    save(); return { data: true, error: null };
  }
  // Hedef davranışlar ve olaylar (öneri 20261110110000_target_behaviors.sql, akislar.md 24)
  if (name === 'family_target_behaviors' || name === 'family_incident_report') {
    const fam = me?.family_id;
    if (!fam) return err('Önce ebeveyn olarak giriş yapmalısın');
    const links = (db.clinic_links as Row[]).filter((l) => l.family_id === fam && l.status === 'active');
    if (name === 'family_target_behaviors') {
      return { data: links.map((l) => ({ link_id: l.id, child_id: l.child_id, child_name: db.children.find((c: Row) => c.id === l.child_id)?.name ?? null, clinic_id: l.clinic_id,
        behaviors: (db.clinic_target_behaviors as Row[]).filter((b) => b.link_id === l.id && !b.archived && b.parent_logging)
          .map(({ id, title, description, strategies, log_type, log_types, status, antecedent_options, consequence_options }) => ({ id, title, description, strategies,
            log_type, log_types: log_types ?? [log_type], status, antecedent_options: antecedent_options ?? [], consequence_options: consequence_options ?? [] })) })), error: null };
    }
    const l = links.find((x) => x.id === args.p_link);
    if (!l) return err('link_not_found');
    const at = args.p_occurred_at ?? now();
    if (Date.parse(at) > Date.now() + 5 * 60e3 || Date.parse(at) < Date.now() - 30 * 864e5) return err('date_out_of_range');
    const b = args.p_behavior ? db.clinic_target_behaviors.find((x: Row) => x.id === args.p_behavior && x.link_id === l.id && !x.archived && x.parent_logging) : null;
    if (args.p_behavior && !b) return err('behavior_not_found');
    if (b?.log_type === 'frequency' && !(args.p_count >= 1)) return err('count_required');
    // Seçim: uzmanın listesindeki metin ya da "Diğer"; ABC'de her biri için Diğer dışı seçim ya da serbest metin yeter (öneri 20261202110000)
    const ac = String(args.p_antecedent_choice ?? '').trim(), cc = String(args.p_consequence_choice ?? '').trim();
    const okChoice = (v: string, list: unknown) => !v || (!!b && (v === 'Diğer' ? Array.isArray(list) && list.length > 0 : Array.isArray(list) && list.includes(v)));
    if (!okChoice(ac, b?.antecedent_options)) return err('antecedent_choice_invalid');
    if (!okChoice(cc, b?.consequence_options)) return err('consequence_choice_invalid');
    const filled = (choice: string, text: unknown) => (!!choice && choice !== 'Diğer') || !!String(text ?? '').trim();
    if (b?.log_type === 'abc' && (!filled(ac, args.p_antecedent) || !filled(cc, args.p_consequence))) return err('abc_required');
    if (b?.log_type === 'duration' && args.p_duration_min == null) return err('duration_required');
    if (!b && !String(args.p_other_behavior ?? '').trim()) return err('behavior_required');
    const id = uuid(), t = b?.log_type ?? null;
    db.behavior_incidents.push({ id, link_id: l.id, family_id: fam, child_id: l.child_id, behavior_id: b?.id ?? null, log_type: t,
      other_behavior: b ? '' : String(args.p_other_behavior).trim().slice(0, 120), occurred_at: at,
      count: !b || t === 'frequency' ? args.p_count ?? null : null, duration_min: !b || t === 'duration' ? args.p_duration_min ?? null : null,
      antecedent: !b || t === 'abc' ? String(args.p_antecedent ?? '').trim() : '', consequence: !b || t === 'abc' ? String(args.p_consequence ?? '').trim() : '',
      strategy: String(args.p_strategy ?? '').trim().slice(0, 200), response: args.p_response ?? null, reporter_id: uid,
      antecedent_choice: ac || null, consequence_choice: cc || null,
      reporter_name: (String(me?.name ?? '').trim() || me?.nickname) ?? '', created_at: now() });
    // O gün bildirilen olay "bugün olmadı" işaretini kaldırır
    if (b) db.behavior_none_days = (db.behavior_none_days as Row[]).filter((r) => !(r.behavior_id === b.id && r.day === iso(new Date(at))));
    save(); return { data: id, error: null };
  }
  // Ebeveyn dersleri (öneri 20261105200000_parent_lessons.sql): hafta Pzt–Paz, uygulanan gün başına 1 taş, haftada en çok 3
  if (name.startsWith('parent_lesson_') || name === 'family_lessons') {
    const today = iso(new Date());
    const wsOf = (d: string) => { const x = new Date(`${d}T12:00:00`); x.setDate(x.getDate() - ((x.getDay() + 6) % 7)); return iso(x); };
    const ws = wsOf(today);
    const fam = me?.family_id;
    if (!fam) return err('Önce ebeveyn olarak giriş yapmalısın');
    const prog = db.parent_lesson_progress as Row[], prac = db.parent_lesson_practice as Row[];
    const weekStones = (w: string) => (db.parent_stone_ledger as Row[]).filter((l) => l.user_id === uid && (l.reason === 'lesson' || l.reason === 'lesson_undo') && l.ref.split('|')[1] === w).reduce((a, l) => a + l.amount, 0);
    const resync = (w: string) => {
      const end = iso(new Date(new Date(`${w}T12:00:00`).getTime() + 6 * 864e5));
      const want = Math.min(3, new Set(prac.filter((x) => x.user_id === uid && x.day >= w && x.day <= end).map((x) => x.day)).size);
      const have = weekStones(w);
      if (want !== have) db.parent_stone_ledger.push({ id: db.parent_stone_ledger.reduce((m: number, l: Row) => Math.max(m, l.id), 0) + 1, family_id: fam, user_id: uid,
        amount: want - have, reason: want > have ? 'lesson' : 'lesson_undo', ref: `lesson|${w}|${Date.now()}`, created_at: now() });
      return want;
    };
    const activeAsg = () => (db.parent_lesson_assignments as Row[]).filter((a) => a.family_id === fam && a.status === 'active'
      && db.clinic_links.some((k: Row) => k.id === a.link_id && k.status === 'active'));
    const view = () => ({
      today, week_start: ws,
      catalog: (db.parent_lessons as Row[]).filter((l) => l.status !== 'draft').sort((a, b) => a.position - b.position)
        .map(({ key, title, summary, minutes, try_text, domain, status }) => ({ key, title, summary, minutes, try_text, domain, status })),
      assigned: activeAsg().map((a) => ({ id: a.id, lesson_key: a.lesson_key, link_id: a.link_id, note: a.note, created_at: a.created_at })),
      mine: prog.filter((p) => p.user_id === uid).sort((a, b) => (a.started_at < b.started_at ? 1 : -1)).map((p) => ({ ...p,
        days: prac.filter((x) => x.user_id === uid && x.lesson_key === p.lesson_key).length,
        week_days: prac.filter((x) => x.user_id === uid && x.lesson_key === p.lesson_key && x.day >= ws).map((x) => x.day).sort() })),
      week_practiced: new Set(prac.filter((x) => x.user_id === uid && x.day >= ws).map((x) => x.day)).size,
      week_stones: weekStones(ws), week_cap: 3, balance: pbal(),
    });
    const k = args.p_key;
    const p = prog.find((x) => x.user_id === uid && x.lesson_key === k);
    const fail = (m: string, hint: string) => ({ data: null, error: { message: m, hint } });
    if (name === 'family_lessons') return { data: view(), error: null };
    if (name === 'parent_lesson_start') {
      if (!db.parent_lessons.some((l: Row) => l.key === k && l.status === 'published')) return fail('Ders bulunamadı', 'lesson_not_found');
      prog.filter((x) => x.user_id === uid && x.status === 'current' && x.lesson_key !== k).forEach((x) => {
        const used = prac.some((y) => y.user_id === uid && y.lesson_key === x.lesson_key);
        x.status = used ? 'learned' : 'paused'; if (used) x.learned_at = x.learned_at ?? now();
      });
      const asg = activeAsg().find((a) => a.lesson_key === k)?.id ?? null;
      if (p) { if (p.status !== 'current') p.started_at = now(); p.status = 'current'; p.assignment_id = p.assignment_id ?? asg; }
      else prog.push({ user_id: uid, lesson_key: k, family_id: fam, assignment_id: asg, status: 'current', started_at: now(), opened_at: null, learned_at: null });
      save(); return { data: view(), error: null };
    }
    if (name === 'parent_lesson_open') { if (p && !p.opened_at) { p.opened_at = now(); save(); } return { data: null, error: null }; }
    if (name === 'parent_lesson_finish') {
      if (!p) return fail('Bu derse başlamadın', 'lesson_not_started');
      p.status = 'learned'; p.learned_at = p.learned_at ?? now(); save(); return { data: view(), error: null };
    }
    if (name === 'parent_lesson_practice') {
      if (!p) return fail('Önce bu derse başla', 'lesson_not_started');
      const d = args.p_day ?? today;
      if (d > today || d < day(-6)) return fail('Yalnız son bir haftanın günü işaretlenebilir', 'date_range');
      const w = wsOf(d), before = weekStones(w);
      const i = prac.findIndex((x) => x.user_id === uid && x.lesson_key === k && x.day === d);
      if (args.p_done !== false && i < 0) prac.push({ user_id: uid, lesson_key: k, family_id: fam, day: d, created_at: now() });
      if (args.p_done === false && i >= 0) prac.splice(i, 1);
      const after = resync(w); save();
      return { data: { ok: true, day: d, week_start: w, week_days: prac.filter((x) => x.user_id === uid && x.lesson_key === k && wsOf(x.day) === w).map((x) => x.day).sort(),
        week_practiced: new Set(prac.filter((x) => x.user_id === uid && wsOf(x.day) === w).map((x) => x.day)).size,
        week_stones: after, week_cap: 3, stone_given: after - before, balance: pbal() }, error: null };
    }
  }
  if (name === 'parent_task_done') {
    const a = db.parent_assignments.find((x: Row) => x.task_id === args.p_task_id && x.user_id === uid);
    if (!a) return err('Bu macera sana atanmamış');
    const k = `${args.p_task_id}|${args.p_date}`;
    const i = db.parent_completions.findIndex((x: Row) => x.task_id === args.p_task_id && x.user_id === uid && x.date === args.p_date);
    const nextId = () => db.parent_stone_ledger.reduce((m: number, l: Row) => Math.max(m, l.id), 0) + 1;
    if (args.p_done !== false && i < 0) {
      db.parent_completions.push({ task_id: args.p_task_id, user_id: uid, date: args.p_date, family_id: me.family_id, done_at: now() });
      db.parent_stone_ledger.push({ id: nextId(), family_id: me.family_id, user_id: uid, amount: ({ easy: 1, medium: 2, hard: 3 } as Row)[a.difficulty], reason: 'task', ref: `${k}:${Date.now()}`, created_at: now() });
    } else if (args.p_done === false && i >= 0) {
      db.parent_completions.splice(i, 1);
      const n = db.parent_stone_ledger.filter((l: Row) => l.user_id === uid && l.ref.split(':')[0] === k && (l.reason === 'task' || l.reason === 'task_undo')).reduce((s: number, l: Row) => s + l.amount, 0);
      if (n > 0) db.parent_stone_ledger.push({ id: nextId(), family_id: me.family_id, user_id: uid, amount: -n, reason: 'task_undo', ref: `${k}:${Date.now()}`, created_at: now() });
    }
    save();
    return { data: pbal(), error: null };
  }
  if (name === 'send_gift') {
    if (!myChild(args.p_child_id)) return err('Yetki yok');
    const g = db.gift_items.find((x: Row) => x.item_id === args.p_item_id);
    if (!g) return { data: { ok: false, balance: pbal(), gift_id: null, error: 'unknown_item' }, error: null };
    if (pbal() < g.stones) return { data: { ok: false, balance: pbal(), gift_id: null, error: 'not_enough_stones' }, error: null };
    const id = uuid();
    db.child_gifts.push({ id, family_id: me.family_id, child_id: args.p_child_id, item_id: g.item_id, from_user: uid, from_name: me.nickname, note: args.p_note ?? null, stones: g.stones, created_at: now(), claimed_at: null });
    db.parent_stone_ledger.push({ id: db.parent_stone_ledger.reduce((m: number, l: Row) => Math.max(m, l.id), 0) + 1, family_id: me.family_id, user_id: uid, amount: -g.stones, reason: 'gift', ref: id, item_id: g.item_id, child_id: args.p_child_id, created_at: now() });
    save();
    return { data: { ok: true, balance: pbal(), gift_id: id, error: null }, error: null };
  }
  if (name === 'sun_stones_spendable') {
    if (!myChild(args.p_child_id)) return err('Yetki yok');
    return { data: stones(args.p_child_id), error: null };
  }
  if (name === 'give_reward') {
    if (!myChild(args.p_child_id)) return err('Çocuk bulunamadı');
    if (!access().full) return premiumErr('ödül verme');
    const r = db.rewards.find((x: Row) => x.id === args.p_reward_id && x.family_id === me.family_id && x.active);
    if (!r || ((r.child_ids ?? []).length && !r.child_ids.includes(args.p_child_id))) return err('Ödül bulunamadı');
    const q = args.p_quantity ?? 1;
    const label = r.unit ? `${r.title} · ${r.unit_amount * q} ${r.unit === 'minute' ? 'dakika' : 'TL'}` : r.title;
    const bad = spend(args.p_child_id, r.cost * q, 'reward', label);
    if (bad) return bad;
    db.reward_requests.push({ id: uuid(), family_id: me.family_id, child_id: args.p_child_id, reward_id: r.id, title: r.title, quantity: q, cost: r.cost * q, unit: r.unit, amount: r.unit ? r.unit_amount * q : null, source: 'parent', status: 'approved', created_at: now(), decided_at: now() });
    save();
    return { data: { balance: stones(args.p_child_id) }, error: null };
  }
  if (name === 'deduct_sun_stones') {
    if (!myChild(args.p_child_id)) return err('Çocuk bulunamadı');
    if (!(args.p_amount >= 1 && args.p_amount <= 100)) return err('Düşülecek taş 1–100 arası olmalı');
    if (!access().full) return premiumErr('Güneş Taşı düşme');
    const bad = spend(args.p_child_id, args.p_amount, 'penalty', args.p_note ?? null);
    if (bad) return bad;
    save();
    return { data: { balance: stones(args.p_child_id) }, error: null };
  }
  if (name === 'decide_reward_request') {
    const q = db.reward_requests.find((x: Row) => x.id === args.p_request_id && x.family_id === me?.family_id);
    if (!q) return err('İstek bulunamadı');
    if (q.status !== 'pending') return err('Bu isteğe zaten karar verildi');
    if (args.p_approve) {
      const bad = spend(q.child_id, q.cost, 'reward', q.title);
      if (bad) return bad;
    }
    Object.assign(q, { status: args.p_approve ? 'approved' : 'rejected', note: args.p_note ?? null, decided_at: now(), decided_by: uid });
    save();
    return { data: { status: q.status }, error: null };
  }
  return { data: null, error: null };
}

/* ---------- Dosyalar (Posta fotoğraf/ses) ---------- */

function toDataUrl(body: ArrayBuffer, type: string) {
  const bytes = new Uint8Array(body);
  let bin = '';
  for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return `data:${type};base64,${btoa(bin)}`;
}

const storage = {
  from: () => ({
    async upload(path: string, body: ArrayBuffer, opts?: { contentType?: string }) {
      db.blobs[path] = toDataUrl(body, opts?.contentType ?? 'application/octet-stream');
      save();
      return { data: { path }, error: null };
    },
    async createSignedUrl(path: string) {
      return { data: { signedUrl: db.blobs[path] ?? '' }, error: null };
    },
    async createSignedUrls(paths: string[]) {
      return { data: paths.map((path) => ({ path, signedUrl: db.blobs[path] ?? '' })), error: null };
    },
    async list(prefix: string) {
      // Supabase gibi: doğrudan dosyalar (id'li) + alt klasörler (id'siz)
      const rest = Object.keys(db.blobs).filter((k) => k.startsWith(`${prefix}/`)).map((k) => k.slice(prefix.length + 1));
      const files = rest.filter((r) => !r.includes('/')).map((name) => ({ name, id: name }));
      const dirs = [...new Set(rest.filter((r) => r.includes('/')).map((r) => r.split('/')[0]))].map((name) => ({ name, id: null }));
      return { data: [...files, ...dirs], error: null };
    },
    async remove(paths: string[]) {
      paths.forEach((p) => delete db.blobs[p]);
      save();
      return { data: paths.map((name) => ({ name })), error: null };
    },
  }),
};

/* ---------- Dışa açılan istemci ---------- */

// Diğer pencerenin ekleme, güncelleme ve silmelerini Realtime gibi ilet.
type NotificationListener = { event: string; filter?: string; cb: (p: any) => void };
const notificationListeners = new Set<NotificationListener>();
const snapshot = () => new Map<number, Row>((db.notifications ?? []).map((r: Row) => [r.id, { ...r }]));
let seenNotifications = snapshot();
const pumpNotifications = () => {
  sync();
  const next = snapshot();
  for (const id of new Set([...seenNotifications.keys(), ...next.keys()])) {
    const old = seenNotifications.get(id);
    const row = next.get(id);
    if (JSON.stringify(old) === JSON.stringify(row)) continue;
    const event = !row ? 'DELETE' : old ? 'UPDATE' : 'INSERT';
    notificationListeners.forEach(l => {
      const m = /^(\w+)=eq\.(.+)$/.exec(l.filter ?? '');
      if (l.event === event && (!m || String((row ?? old)?.[m[1]]) === m[2])) l.cb({ new: row, old });
    });
  }
  seenNotifications = next;
};
try {
  (globalThis as any).addEventListener?.('storage', (e: any) => { if (e?.key === KEY && notificationListeners.size) pumpNotifications(); });
} catch { /* yok say */ }

const channel = () => {
  const mine: NotificationListener[] = [];
  const c: any = {
    on: (type: string, opt: any, cb: any) => {
      if (type === 'postgres_changes' && opt?.table === 'notifications' && typeof cb === 'function') {
        if (!notificationListeners.size) seenNotifications = snapshot();
        const l = { event: opt.event, filter: opt.filter as string | undefined, cb };
        notificationListeners.add(l); mine.push(l);
      }
      return c;
    },
    subscribe: () => c,
    off: () => mine.forEach((l) => notificationListeners.delete(l)),
  };
  return c;
};

// Otomatik deneme (tests/gezi): sayfada __cagrilar dizisi varsa her sunucu işlemi oraya yazılır; __kes doğruysa işlemler
// bağlantı kopmuş gibi hata döner, __cevap[ad] varsa o yanıt verilir (yalnız önizleme; uygulamanın kendisinde yok).
const NET: Err = { message: 'TypeError: Failed to fetch' } as Err;
const kesik = (ad: string) => {
  const k = (globalThis as any).__kes;
  return k === true || (Array.isArray(k) && k.includes(ad));
};
function kaydet(tur: string, ad: string, hata?: string | null) {
  const k = (globalThis as any).__cagrilar;
  if (Array.isArray(k)) k.push({ tur, ad, hata: hata ?? null });
}

export const isSupabaseConfigured = true;
export const MAIL_BUCKET = 'mail';
// Uygulama kodu gerçek istemcinin tipleriyle derlensin diye SupabaseClient olarak sunulur
export const supabase = {
  auth,
  from: (t: string) => new Query(t),
  rpc: async (name: string, args?: Row) => {
    const hazir = (globalThis as any).__cevap?.[name]; // denemenin verdiği hazır yanıt
    const r = kesik(name) ? (await new Promise((ok) => setTimeout(ok, 40)), { data: null, error: NET }) : hazir ? { data: hazir, error: null } : await rpc(name, args);
    kaydet('rpc', name, r.error?.message);
    return r;
  },
  storage,
  channel,
  removeChannel(c: any) { c?.off?.(); },
} as unknown as SupabaseClient;

// Önizlemeyi baştan başlatmak için (tarayıcı konsolunda): parentappSifirla()
(globalThis as any).onizlemeSifirla = (globalThis as any).parentappSifirla = () => {
  try { localStorage.removeItem(KEY); } catch { /* yok say */ }
  db = seed();
  location.reload();
};
