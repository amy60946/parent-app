import React, { useEffect, useMemo, useState } from 'react';
import { View, Text, Pressable, ScrollView, StyleSheet, useWindowDimensions } from 'react-native';
import { stateProps } from '../lib/a11y';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import NotificationBell from '../components/NotificationBell';
import FirstSteps from '../components/FirstSteps';
import Onboarding from '../components/Onboarding';
import Info from '../components/Info';
import { COLUMN, WIDE_COLUMN } from '../components/Column';
import { Avatar } from '../components/ui';
import { colors, radius, glass } from '../theme';
import { useFlag } from '../clientConfig';
import { PARENT_PAYWALL_FLAG } from '../lib/billing';
import { useStore, taskOccursOn } from '../store';
import { useParentTasks, doneKey } from '../parentTasks';
import { useAuth } from '../lib/auth';
import { useCare } from '../lib/care';
import { intakeKey, intakeStatus } from '../lib/intake';
import { useCached } from '../lib/cached';
import { countSuggestions } from '../lib/clinic';
import { KEPT_NOTE, openTaskCount, trainingPct, useTrainings } from '../lib/trainings';
import { reportable, useBehaviorDays, useTargetBehaviors } from '../lib/incidents';
import BehaviorDaysCard from '../components/BehaviorDaysCard';
import { declinedCount, declinedParams } from '../lib/declined';
import { useToday } from '../lib/useToday';
import { useTabBarScroll } from '../lib/tabBarScroll';
import { pendingChildRequests, pendingRewardsKey } from '../lib/rewards';
import { useNotifications } from '../notifications';

// Ben (ana sayfa; kullanıcı isteği 28 Ekim 2026, Joon "Me" örneğinden): onay bekleyenler (İnceleme), aile davet et kartı (3 Kasım 2026),
// seni bekleyenler (uzman davetleri, önerileri, uygulamalar, tanışma soruları; boşsa yok), programına devam et (program varsa),
// bugünün ilerlemesi, hızlı düğmeler, en altta "ParentApp'i tanı". Sekmede adı yok, yalnız ev simgesi (3 Kasım 2026).
// Her satır ilgili ekranı açar. Misafir kartı kapatılınca sağ üstte hediye simgesi olarak kalır.
const GUEST_HIDDEN = 'guest-pass-hidden';
const DAYS = ['Pazar', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi'];
const MONTHS = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];

type Row = { key: string; icon: keyof typeof Ionicons.glyphMap; title: string; sub?: string; tint?: string; onPress: () => void };

export default function MeScreen({ navigation }: any) {
  const { parent, children, tasks, completions, familyId } = useStore();
  const pt = useParentTasks();
  const { session } = useAuth();
  const { care } = useCare(familyId);
  const today = useToday();
  const wide = Math.min(useWindowDimensions().width, WIDE_COLUMN) >= 900;
  const bar = useTabBarScroll(); // yüzen sekme çubuğu: kaydırınca küçülür; alt boşluk
  const [guestHidden, setGuestHidden] = useState<boolean | null>(null);
  const referral = useFlag(PARENT_PAYWALL_FLAG); // kapalıyken "Aile davet et" kartı ve hediye simgesi yok (Moyo ücretsiz, 30 Kasım 2026)
  const [guide, setGuide] = useState(false);
  // Ebeveyn eğitimi ve davranış olayı (ortak akislar.md 23–24; rakibin "Görevlerin" / "Derslere devam et" bölümleri).
  // Sunucuda işlev yoksa (SQL uygulanmadı) ya da uzman bir şey vermediyse bölümler görünmez.
  const trainings = useTrainings();
  const behaviors = useTargetBehaviors();
  const taskCount = openTaskCount(trainings ?? []);
  const canReport = reportable(behaviors).length > 0;
  // "Bugün olmadı" kartı (rapor Aşama 2 adım 7; kullanıcı kararı 2 Aralık 2026). Sunucuda tablo yoksa days null: kart görünmez.
  const noneDays = useBehaviorDays(canReport);
  const lessons = (trainings ?? []).filter((t) => !t.kept).sort((a, b) => (a.status === b.status ? 0 : a.status === 'active' ? -1 : 1));
  const kept = (trainings ?? []).filter((t) => t.kept);
  const [keptOpen, setKeptOpen] = useState(false);
  const openTasks = () => {
    const withTasks = (trainings ?? []).filter((t) => t.mine && t.status === 'active' && (t.tasks.length || t.todos.some((d) => !d.doneAt)));
    navigation.navigate('Training', withTasks.length === 1 ? { trainingId: withTasks[0].id } : { list: 'tasks' });
  };

  useEffect(() => { AsyncStorage.getItem(GUEST_HIDDEN).then((v) => setGuestHidden(v === '1')).catch(() => setGuestHidden(false)); }, []);
  // Tanışma soruları atlandıysa (uzman davetiyle gelen aile) burada tamamlanır. Önce eldeki yanıt, öne gelişte arkada yenileme
  // ("Moyo Mercek: G2"); Tanışma ekranı kapanınca bu ekran öne gelir ve yanıt yeniden okunur.
  const uid = session?.user.id;
  const intake = useCached(uid ? intakeKey(uid) : null, () => intakeStatus(uid!));
  const intakeMissing = intake.data ? !intake.data.family : false;
  // Ödül zili (ortak akislar.md 32): çocuğun bekleyen ödül isteği sayısı. Bugün öne gelince ve çocuktan yeni istek
  // bildirimi gelince yenilenir; Ödüller ekranında karar verilip dönülünce sayı düşer. Sunucu okuyamazsa zil görünmez.
  const rewardReqs = useCached(familyId ? pendingRewardsKey(familyId) : null, () => pendingChildRequests(familyId!));
  const lastRewardNote = useNotifications().items.find((n) => n.kind === 'reward_request')?.id;
  const reloadRewardReqs = rewardReqs.reload;
  useEffect(() => { if (lastRewardNote) reloadRewardReqs(); }, [lastRewardNote, reloadRewardReqs]);
  const rewardWaiting = rewardReqs.data ?? 0;
  const hideGuest = () => { setGuestHidden(true); AsyncStorage.setItem(GUEST_HIDDEN, '1').catch(() => {}); };

  const declined = declinedCount(completions, today);
  const pending = Object.values(completions).filter((s) => s === 'pending').length;
  const childName = (id: string) => children.find((c) => c.id === id)?.name ?? '';

  // Bugünün ilerlemesi: ebeveyn (kendine atananlar) + her çocuk; çocukta "Yaptım" denmiş (onay bekleyen dahil) sayılır
  const progress = useMemo(() => {
    const todays = tasks.filter((t) => taskOccursOn(t, today));
    const rows: { id: string; name: string; avatar: string; done: number; total: number }[] = [];
    if (pt.ready && pt.me) {
      const mine = todays.filter((t) => (pt.assigns[t.id] ?? []).some((a) => a.userId === pt.me));
      rows.push({ id: 'me', name: 'Ben', avatar: parent.avatar, total: mine.length, // "Ben": Görevler'deki süzgeçle aynı (kullanıcı kararı 3 Kasım 2026)
        done: mine.filter((t) => pt.done[doneKey(t.id, pt.me!, today)]).length });
    }
    for (const c of children) {
      const theirs = todays.filter((t) => t.assignments.some((a) => a.childId === c.id));
      const st = (t: (typeof theirs)[number]) => completions[`${t.id}|${c.id}|${today}`];
      rows.push({ id: c.id, name: c.name, avatar: c.avatar, total: theirs.length,
        done: theirs.filter((t) => st(t) === 'approved' || st(t) === 'pending').length });
    }
    return rows;
  }, [tasks, children, completions, pt.ready, pt.me, pt.assigns, pt.done, parent.avatar, today]);

  const todo: Row[] = [];
  for (const inv of care?.invites ?? []) {
    todo.push({ key: `inv-${inv.code}`, icon: 'mail-unread-outline', title: `${inv.clinician || inv.clinic} seni bekliyor`,
      sub: inv.childName ? `${inv.childName} için bilgileri kontrol et ve paylaş` : 'Daveti kontrol et ve paylaş', onPress: () => navigation.navigate('Invite', { invite: inv }) });
  }
  // Uzmanın programındaki bugünkü uygulamalar tek satır (ayrıntısı aşağıda "Programına devam et" ve uzman sayfasında)
  const openToday = (care?.todos ?? []).filter((x) => !x.doneToday);
  if (openToday.length) {
    const clinics = [...new Set(openToday.map((t) => care!.links.find((l) => l.linkId === t.linkId)?.clinicId).filter(Boolean))] as string[];
    const who = [...new Set(openToday.map((t) => t.clinician))].join(', ');
    todo.push({ key: 'mods', icon: 'briefcase-outline', title: `Bugün ${openToday.length} uygulama seni bekliyor`, sub: `${who} · uyguladıysan işaretle`,
      onPress: () => navigation.navigate('Uzmanım', clinics.length === 1 ? { clinicId: clinics[0] } : undefined) });
  }
  // Uzmanın önerileri: yeni görev/rutin ve ekli görevlerde değişiklik (akislar.md 12.1); Uzmanım sekmesi o uzmanla açılır
  const openSug = (kind: 'new' | 'change') => {
    const list = (care?.suggestions ?? []).filter((x) => x.kind === kind);
    const clinic = [...new Set(list.map((x) => care!.links.find((l) => l.linkId === x.linkId)?.clinicId).filter(Boolean))] as string[];
    navigation.navigate('Uzmanım', clinic.length === 1 ? { clinicId: clinic[0] } : undefined);
  };
  const { tasks: newSug, changes: changeSug } = countSuggestions(care?.suggestions ?? []); // Görevler'deki bantla aynı sayım
  if (changeSug) {
    todo.push({ key: 'chg', icon: 'swap-horizontal', title: `Uzmanından ${changeSug} değişiklik önerisi`, sub: 'Saat ya da gün değişikliği; uygula ya da şimdilik değil',
      onPress: () => openSug('change') });
  }
  if (newSug) {
    todo.push({ key: 'sug', icon: 'sparkles-outline', title: `Uzmanından ${newSug} adım önerisi`, sub: 'Kabul edersen Rutinler\'e eklenir',
      onPress: () => openSug('new') });
  }
  if (intakeMissing) {
    todo.push({ key: 'intake', icon: 'clipboard-outline', title: 'Tanışma sorularını tamamla', sub: 'Yaklaşık 3 dakika; öneriler ailene göre kişiselleşir',
      onPress: () => navigation.navigate('Intake') });
  }

  const d = new Date();
  const hello = parent.nickname && parent.nickname !== 'Ben' ? `Merhaba, ${parent.nickname}!` : 'Merhaba!';

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView {...bar.scrollProps} contentContainerStyle={{ padding: 20, paddingBottom: bar.contentInsetBottom, gap: 18, width: '100%', maxWidth: wide ? undefined : COLUMN, alignSelf: 'center' }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
          <View style={{ flex: 1 }}>
            <Text style={styles.hello} accessibilityRole="header">{hello}</Text>
            <Text style={styles.cap}>{d.getDate()} {MONTHS[d.getMonth()]}, {DAYS[d.getDay()]}</Text>
          </View>
          {referral && guestHidden && (
            <Pressable onPress={() => navigation.navigate('GuestPass')} hitSlop={8} style={styles.gift} accessibilityRole="button" accessibilityLabel="Aile davet et">
              <Ionicons name="gift-outline" size={20} color={colors.ink} />
            </Pressable>
          )}
          <NotificationBell />
        </View>

        {/* Geniş ekranda (yatay iPad) iki sütun: solda yapılacaklar, sağda program ve ilerleme. Dar ekranda aynı sıra alt alta. */}
        <View style={wide ? styles.cols : styles.stack}>
        <View style={wide ? styles.col : styles.stack}>
        {/* Yeni hesapta: İlk adımlar (çocuk ekle → oyuna bağla → görev → onay → ödül; uzman isteğe bağlı) */}
        <FirstSteps navigation={navigation} hasClinician={!!care?.links.length} />

        {/* Onay bekleyenler → İnceleme */}
        {/* Bekleyen yoksa sade (beyaz/gri), bekleyen varsa yeşil (kullanıcı isteği 3 Kasım 2026) */}
        <Pressable onPress={() => navigation.navigate('Review')} style={[styles.catch, !pending && styles.catchIdle]} accessibilityRole="button">
          <View style={{ flex: 1, gap: 2 }}>
            <Text style={[styles.catchLabel, !pending && { color: colors.muted }]}>Onay bekleyen</Text>
            <Text style={[styles.catchTitle, !pending && styles.catchTitleIdle]}>{pending ? `${pending} adım onayını bekliyor` : 'Onay bekleyen adım yok'}</Text>
          </View>
          <View style={[styles.catchGo, !pending && { backgroundColor: colors.inset }]}><Ionicons name="chevron-forward" size={20} color={pending ? colors.ok : colors.muted} /></View>
        </Pressable>

        {declined > 0 && (
          <Pressable style={styles.declined} accessibilityRole="button" onPress={() => navigation.navigate('Maceralar', declinedParams(today))}>
            <Ionicons name="close-circle-outline" size={20} color={colors.danger} />
            <Text style={{ flex: 1, fontWeight: '600', color: colors.danger }}>Yapılamayan · {declined} adım</Text>
            <Ionicons name="chevron-forward" size={18} color={colors.danger} />
          </Pressable>
        )}

        {referral && guestHidden === false && (
          <View style={styles.guest}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Text style={[styles.h, { flex: 1 }]}>Aile davet et: onlara +1 hafta, sana 1 ay</Text>
              <Pressable onPress={hideGuest} hitSlop={10} accessibilityRole="button" accessibilityLabel="Kapat">
                <Ionicons name="close" size={20} color={colors.ink} />
              </Pressable>
            </View>
            <Text style={styles.text}>Davet ettiğin ailenin ücretsiz denemesi 7 gün uzar. Abone olurlarsa sen 1 ay ücretsiz kazanırsın.</Text>
            <Pressable onPress={() => navigation.navigate('GuestPass')} style={styles.guestBtn} accessibilityRole="button">
              <Text style={styles.guestBtnText}>Davet kodunu paylaş</Text>
            </Pressable>
          </View>
        )}

        {/* Seni bekleyenler (eski "Senin görevlerin"; kullanıcı isteği 3 Kasım 2026): yalnız uzman davetleri, önerileri, uygulamalar ve
            tanışma soruları. Sana atanan görevler ve "Kendine de görev ver" Bugünün ilerlemesi › Kendim satırında; boşsa bölüm görünmez. */}
        {todo.length > 0 && <Section title="Seni bekleyenler">
          {todo.map((r, i) => (
            <Pressable key={r.key} onPress={r.onPress} style={[styles.row, i > 0 && styles.sep]} accessibilityRole="button">
              <View style={[styles.rowIcon, r.tint ? { backgroundColor: r.tint } : null]}><Ionicons name={r.icon} size={18} color={colors.ink} /></View>
              <View style={{ flex: 1, gap: 1 }}>
                <Text style={styles.rowTitle} numberOfLines={2}>{r.title}</Text>
                {!!r.sub && <Text style={styles.cap} numberOfLines={2}>{r.sub}</Text>}
              </View>
              <Ionicons name="chevron-forward" size={16} color={colors.faint} />
            </Pressable>
          ))}
        </Section>}

        {/* Ebeveyn eğitimi kapalıyken (23 Kasım 2026) yalnız olay bildirme satırı kalır: başlık ona göre */}
        {(taskCount > 0 || canReport) && <Section title={taskCount > 0 ? 'Görevlerin' : 'Uzmanına bildir'}>
          {taskCount > 0 && (
            <Pressable onPress={openTasks} style={styles.row} accessibilityRole="button">
              <View style={styles.rowIcon}><Ionicons name="clipboard-outline" size={18} color={colors.ink} /></View>
              <Text style={[styles.rowTitle, { flex: 1 }]} numberOfLines={2}>Uzmanından {taskCount} görev</Text>
              <Ionicons name="chevron-forward" size={16} color={colors.faint} />
            </Pressable>
          )}
          {canReport && (
            <Pressable onPress={() => navigation.navigate('Incident')} style={[styles.row, taskCount > 0 && styles.sep]} accessibilityRole="button">
              <View style={styles.rowIcon}><Ionicons name="pulse-outline" size={18} color={colors.ink} /></View>
              <Text style={[styles.rowTitle, { flex: 1 }]} numberOfLines={2}>Çocuğunun davranış olayını bildir</Text>
              <Ionicons name="chevron-forward" size={16} color={colors.faint} />
            </Pressable>
          )}
        </Section>}

        {canReport && !!noneDays.days && (
          <BehaviorDaysCard links={reportable(behaviors)} days={noneDays.days} mark={noneDays.mark}
            onReport={(linkId, behaviorId) => navigation.navigate('Incident', { linkId, behaviorId })} />
        )}

        </View>
        <View style={wide ? styles.col : styles.stack}>
        {lessons.length > 0 && <Section title="Derslere devam et">
          {lessons.map((t, i) => {
            const pct = trainingPct(t);
            return (
              <Pressable key={t.id} onPress={() => navigation.navigate('Training', { trainingId: t.id })} style={[styles.row, i > 0 && styles.sep]}
                accessibilityRole="button" accessibilityLabel={`${t.title}, yüzde ${pct}`}>
                <View style={{ flex: 1, gap: 6 }}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                    <Text style={[styles.rowTitle, { flex: 1 }]} numberOfLines={2}>{t.title}</Text>
                    <Text style={[styles.pct, { minWidth: 0 }]}>%{pct}</Text>
                  </View>
                  <View style={styles.bar}><View style={[styles.barFill, { width: `${pct}%` }]} /></View>
                  {(t.status === 'mastered' || !t.mine) && (
                    <Text style={styles.cap}>{t.status === 'mastered' ? 'Tamamlandı' : `${t.parentName || 'Öteki ebeveyn'} için`}</Text>
                  )}
                </View>
                <Ionicons name="chevron-forward" size={16} color={colors.faint} />
              </Pressable>
            );
          })}
        </Section>}

        {/* Uzmanla paylaşım silinince ailede kalan eğitimler (kullanıcı kararı 20 Kasım 2026; ortak akislar.md 23,
            family_kept_trainings): açılıp kapanan ayrı bölüm, uzman adı yok, salt okunur (benchmark: Google Classroom arşivi) */}
        {kept.length > 0 && <View style={{ gap: 8 }}>
          <Pressable onPress={() => setKeptOpen((v) => !v)} style={styles.keptHead} accessibilityRole="button"
            {...stateProps({ expanded: keptOpen })} accessibilityLabel={`Önceki eğitimlerin, ${kept.length}`}>
            <Text style={[styles.section, { flex: 1 }]}>Önceki eğitimlerin</Text>
            <Text style={styles.cap}>{kept.length}</Text>
            <Ionicons name={keptOpen ? 'chevron-up' : 'chevron-down'} size={16} color={colors.muted} />
          </Pressable>
          {keptOpen && <View style={styles.card}>
            <Text style={[styles.cap, { paddingVertical: 12 }]}>{KEPT_NOTE}</Text>
            {kept.map((t) => (
              <Pressable key={t.id} onPress={() => navigation.navigate('Training', { trainingId: t.id })} style={[styles.row, styles.sep]}
                accessibilityRole="button" accessibilityLabel={`${t.title}, yalnızca görüntülenebilir`}>
                <View style={styles.rowIcon}><Ionicons name="archive-outline" size={18} color={colors.ink} /></View>
                <View style={{ flex: 1, gap: 2 }}>
                  <Text style={styles.rowTitle} numberOfLines={2}>{t.title}</Text>
                  <Text style={styles.cap}>{[t.childName, t.status === 'mastered' ? 'Tamamlandı' : `%${trainingPct(t)}`].filter(Boolean).join(' · ')}</Text>
                </View>
                <Ionicons name="chevron-forward" size={16} color={colors.faint} />
              </Pressable>
            ))}
          </View>}
        </View>}

        {/* Uzmanın programı varsa (kullanıcı isteği 3 Kasım 2026: program yokken başlık görünmez; rehber satırı en altta) */}
        {!!care?.todos.length && <Section title="Programına devam et">
          {care.todos.map((t, i) => (
            <Pressable key={t.module.id} onPress={() => navigation.navigate('CarePlan', { linkId: t.linkId, childName: childName(t.childId), clinician: t.clinician })}
              style={[styles.row, i > 0 && styles.sep]} accessibilityRole="button">
              <View style={{ flex: 1, gap: 6 }}>
                <Text style={styles.rowTitle} numberOfLines={2}>{t.module.title}</Text>
                <View style={styles.bar}><View style={[styles.barFill, { width: `${Math.round((Math.min(t.module.practicedWeek, 7) / 7) * 100)}%` }]} /></View>
                <Text style={styles.cap}>{t.clinician} · {childName(t.childId)} · bu hafta {Math.min(t.module.practicedWeek, 7)}/7 gün</Text>
              </View>
              {t.doneToday ? <Ionicons name="checkmark-circle" size={22} color={colors.easy.fg} /> : <Ionicons name="chevron-forward" size={16} color={colors.faint} />}
            </Pressable>
          ))}
        </Section>}

        <Section title="Bugünün ilerlemesi">
          {progress.map((r, i) => {
            const pct = r.total ? Math.round((r.done / r.total) * 100) : 0;
            return (
              <Pressable key={r.id} onPress={() => (r.total ? navigation.navigate('Maceralar', { filter: r.id, date: today }) : navigation.navigate('CreateTask', { date: today }))}
                style={[styles.row, i > 0 && styles.sep]} accessibilityRole="button" accessibilityLabel={`${r.name}: ${r.total ? `bugün ${r.total} adım, ${r.done} yapıldı` : 'bugün adım yok'}`}>
                <Avatar id={r.avatar} size={34} />
                <View style={{ flex: 1, gap: 5 }}>
                  {r.id === 'me' ? (
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                      <Text style={styles.rowTitle}>{r.name}</Text>
                      <Info title="Sen de katıl" text={'Çocuğunla birlikte yaptığınız adımlara kendini de ekle (ör. ailecek piknik): adımı aç › Ebeveynler › kendini seç.\n\nYaptıkça Güneş Taşı kazanırsın › Güneş Taşlarınla çocuğuna oyunda hediye gönderirsin (Aile › Ben › Güneş Taşım).'} />
                    </View>
                  ) : <Text style={styles.rowTitle}>{r.name}</Text>}
                  {r.total > 0 && <View style={styles.bar}><View style={[styles.barFill, { width: `${pct}%` }]} /></View>}
                </View>
                {r.total ? <Text style={styles.pct}>{r.done} / {r.total} adım</Text> : <View style={styles.setUp}><Text style={styles.setUpText}>Rutin ekle</Text></View>}
              </Pressable>
            );
          })}
        </Section>

        <View style={{ flexDirection: 'row', gap: 8 }}>
          {([['add-circle-outline', 'Rutin ekle', () => navigation.navigate('CreateTask', { date: today })],
            ['gift-outline', 'Ödül', () => navigation.navigate('Rewards')],
            ['document-text-outline', 'Davranış kaydı', () => navigation.navigate('Abc', { new: true })]] as const).map(([icon, label, go]) => (
            <Pressable key={label} onPress={go} style={styles.quick} accessibilityRole="button"
              accessibilityLabel={label === 'Ödül' && rewardWaiting ? `Ödül, ${rewardWaiting} bekleyen istek` : label}>
              <Ionicons name={icon} size={18} color={colors.ink} />
              <Text style={styles.quickText} numberOfLines={1}>{label}</Text>
              {label === 'Ödül' && rewardWaiting > 0 && (
                <View style={styles.bell} importantForAccessibility="no-hide-descendants">
                  <Ionicons name="notifications" size={11} color={colors.onBadge} />
                  <Text style={styles.bellText}>{rewardWaiting > 9 ? '9+' : rewardWaiting}</Text>
                </View>
              )}
            </Pressable>
          ))}
        </View>

        {/* Rehber: sayfanın en altında, başlıksız tek satır */}
        <Pressable onPress={() => setGuide(true)} style={[styles.card, styles.row]} accessibilityRole="button">
          <View style={styles.rowIcon}><Ionicons name="compass-outline" size={18} color={colors.ink} /></View>
          <View style={{ flex: 1, gap: 1 }}>
            <Text style={styles.rowTitle}>Moyo'yu tanı</Text>
            <Text style={styles.cap}>Adım adım rehber · 1 dakika</Text>
          </View>
          <Ionicons name="chevron-forward" size={16} color={colors.faint} />
        </Pressable>
        </View>
        </View>
      </ScrollView>
      <Onboarding visible={guide} mode="full" onClose={() => setGuide(false)} />
    </SafeAreaView>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <View style={{ gap: 12 }}>
      <Text style={styles.section}>{title}</Text>
      <View style={styles.card}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  cols: { flexDirection: 'row', alignItems: 'flex-start', gap: 20 },
  col: { flex: 1, gap: 18 },
  stack: { gap: 18 },
  keptHead: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  hello: { fontSize: 26, fontWeight: '800', color: colors.text },
  cap: { fontSize: 12, lineHeight: 16, color: colors.muted },
  text: { fontSize: 14, lineHeight: 20, color: colors.muted },
  h: { fontSize: 16, fontWeight: '800', color: colors.text },
  section: { fontSize: 16, fontWeight: '800', color: colors.text },
  gift: { width: 40, height: 40, borderRadius: 20, backgroundColor: colors.inset, alignItems: 'center', justifyContent: 'center' },
  declined: { flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: colors.dangerBg, borderRadius: radius.lg, paddingHorizontal: 18, paddingVertical: 12 },
  catch: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: colors.okBg, borderRadius: radius.lg, padding: 18, ...glass.cardEdge },
  catchLabel: { fontSize: 12, fontWeight: '700', color: colors.ok },
  catchTitle: { fontSize: 18, fontWeight: '800', color: colors.text },
  catchIdle: { backgroundColor: colors.card, ...glass.card },
  catchTitleIdle: { fontSize: 17, fontWeight: '700', color: colors.text },
  catchGo: { width: 40, height: 40, borderRadius: 20, backgroundColor: colors.inset, alignItems: 'center', justifyContent: 'center' },
  guest: { backgroundColor: colors.card, borderRadius: radius.lg, padding: 16, gap: 10, ...glass.card },
  guestBtn: { height: 46, borderRadius: radius.pill, backgroundColor: colors.ink, alignItems: 'center', justifyContent: 'center' },
  guestBtnText: { color: colors.onInk, fontSize: 15, fontWeight: '700' },
  card: { backgroundColor: colors.card, borderRadius: radius.md, paddingHorizontal: 16, ...glass.card },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 13 },
  sep: { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: colors.line },
  rowIcon: { width: 36, height: 36, borderRadius: 18, backgroundColor: colors.inset, alignItems: 'center', justifyContent: 'center' },
  rowTitle: { fontSize: 15, fontWeight: '600', color: colors.text },
  bar: { height: 6, borderRadius: 3, backgroundColor: colors.inset, overflow: 'hidden' },
  barFill: { height: 6, borderRadius: 3, backgroundColor: colors.progress },
  pct: { fontSize: 15, fontWeight: '800', color: colors.text, minWidth: 44, textAlign: 'right' },
  setUp: { borderWidth: 1, borderColor: 'transparent', backgroundColor: colors.inset, borderRadius: radius.pill, paddingHorizontal: 12, paddingVertical: 5 },
  setUpText: { fontSize: 13, fontWeight: '700', color: colors.text },
  quick: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 4, height: 60, borderRadius: radius.md, backgroundColor: colors.card, ...glass.card },
  quickText: { fontSize: 13, fontWeight: '700', color: colors.text },
  // Ödül zili: düğmenin sağ üst köşesinde kırmızı hap (okunmamış rozetiyle aynı renk), zil + sayı
  bell: { position: 'absolute', top: 6, right: 6, flexDirection: 'row', alignItems: 'center', gap: 2, minWidth: 20, height: 18, borderRadius: 9, paddingHorizontal: 5, backgroundColor: colors.badge },
  bellText: { fontSize: 11, fontWeight: '800', color: colors.onBadge },
});
