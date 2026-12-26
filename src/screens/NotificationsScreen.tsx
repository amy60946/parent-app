import React from 'react';
import { View, Text, FlatList, Pressable, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StackActions } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, glass } from '../theme';
import { IconButton } from '../components/ui';
import { useNotifications } from '../notifications';
import { AppNotification } from '../lib/notifications';
import { flagOn } from '../clientConfig';
import { PARENT_PAYWALL_FLAG } from '../lib/billing';
import { PARENT_TRAINING_FLAG } from '../lib/trainings';
import { todayISO } from '../dates';
import { declinedTarget } from '../lib/declined';
import { track } from '../lib/track';

const icon: Record<string, keyof typeof Ionicons.glyphMap> = {
  task_done: 'checkmark-circle-outline', task_declined: 'close-circle-outline', retry_done: 'refresh-circle-outline', message: 'mail-outline',
  clinic_suggestion: 'briefcase-outline', clinic_revoked: 'briefcase-outline', device_linked: 'phone-portrait-outline',
  parent_joined: 'person-add-outline', reward_request: 'gift-outline', reward_given: 'gift-outline',
  reward_decided: 'gift-outline', stones_deducted: 'sunny-outline', guest_pass_used: 'gift-outline', referral_reward: 'gift-outline', care_plan_shared: 'clipboard-outline',
  lesson_assigned: 'school-outline', training_assigned: 'school-outline', training_mastered: 'ribbon-outline', training_reminder: 'alarm-outline',
  session_scheduled: 'calendar-outline', session_changed: 'calendar-outline', session_cancelled: 'calendar-outline', session_offer: 'calendar-outline',
  session_change_kept: 'calendar-outline', session_change_expired: 'calendar-outline', session_note: 'chatbox-ellipses-outline',
  day_complete: 'checkmark-done-outline', routine_done: 'checkmark-done-outline', routine_left: 'time-outline', nudge: 'bulb-outline', report_shared: 'document-text-outline',
  target_behavior_added: 'pulse-outline', task_undone: 'arrow-undo-outline', reward_canceled: 'gift-outline',
  child_reminder_quiet: 'alarm-outline',
};

// Bildirime dokununca ilgili ekran. Gösterilecek bir ekran yoksa hiçbir şey olmaz (false döner):
// yalnız bilgi veren bildirimler (eşin katılması, cihaz bağlanması, paylaşımın kapanması) ekran değiştirmez.
export function notificationTarget(n: Pick<AppNotification, 'kind' | 'data'>): [string, object?] | null {
  const declined = declinedTarget(n.kind, n.data ?? {}, todayISO());
  if (declined) return declined;
  const childId = n.data?.child_id;
  // Akşam gelen gün özeti (yanıtsız adım kalmış olabilir, akislar.md 25): onay bekleyen yoksa o günün adımları
  if (n.kind === 'day_complete' && n.data?.unanswered !== undefined && !(Number(n.data?.pending) > 0)) {
    return ['Tabs', { screen: 'Maceralar', params: n.data?.date ? { date: n.data.date } : undefined }];
  }
  if (n.kind === 'task_done' || n.kind === 'day_complete' || n.kind === 'routine_done') return ['Review']; // günün ve rutinin özeti (akislar.md 25 "5a")
  // Yarım kalan rutin (akşam özeti): onay bekleyen varsa İnceleme, yoksa o günün adımları
  if (n.kind === 'routine_left') {
    if (Number(n.data?.pending) > 0) return ['Review'];
    return ['Tabs', { screen: 'Maceralar', params: n.data?.date ? { date: n.data.date } : undefined }];
  }
  // Çocuk oyunda işaretini geri aldı (task_undone, ortak proposed/20261217100000): onay beklemez, o günün adımları
  if (n.kind === 'task_undone') return ['Tabs', { screen: 'Maceralar', params: n.data?.date ? { date: n.data.date } : undefined }];
  // "Bir daha denedi" (akislar.md 7.1, Moyo Ebeveyn 3): o adımın inceleme ayrıntısı; adım artık beklemiyorsa liste
  if (n.kind === 'retry_done') {
    const d = n.data ?? {};
    return ['Review', d.task_id && d.child_id && d.date ? { open: `${d.task_id}|${d.child_id}|${d.date}`, at: Date.now() } : undefined];
  }
  if (n.kind === 'nudge') return nudgeTarget(n.data?.nudge);
  // Uzman hedef davranış ekledi (akislar.md 24 adım 1a; "Moyo Mercek: G1"): olay bildirme ekranı. Tek hedefse o davranış seçili gelir;
  // birkaç hedef tek bildirimde toplandıysa o paylaşımın listesi. Paylaşım kimliği yoksa (beklenmez) ekran kendi seçtirir.
  if (n.kind === 'target_behavior_added') {
    const d = n.data ?? {};
    const one = !!d.behavior_id && Number(d.count ?? 1) <= 1;
    return ['Incident', d.link_id ? { linkId: d.link_id, ...(one ? { behaviorId: d.behavior_id } : {}) } : undefined];
  }
  // "Hatırlatma etkisiz görünüyor" (ortak akislar.md "Çocuğa hatırlatma" kural 5): saati değiştirmek için adım düzenleme
  if (n.kind === 'child_reminder_quiet' && n.data?.task_id) return ['TaskDetails', { taskId: n.data.task_id }];
  if (n.kind === 'message' && childId) return ['Chat', { childId }];
  // Ödül isteği ya da çocuğun isteğini geri çekmesi (reward_canceled): o çocuğun ödülleri
  if (n.kind === 'reward_request' || n.kind === 'reward_canceled') return ['Rewards', { childId }];
  // Uzmanın tek gönderimi (plan + öneriler) ya da öneri: uzmanın sayfası (akislar.md 12, 12.1; data.link_id ya da davetle ilk paylaşım)
  const linkId = n.data?.link_id ?? (Array.isArray(n.data?.link_ids) ? n.data.link_ids[0] : undefined);
  // Toplu öneri (akislar.md 7.1, Moyo Mercek 4): rutin paketiyse data.routine_group o paketi öne alır ve vurgular
  if ((n.kind === 'care_plan_shared' || n.kind === 'clinic_suggestion') && linkId) {
    return ['Clinician', n.kind === 'clinic_suggestion' && n.data?.routine_group ? { linkId, routineGroup: n.data.routine_group } : { linkId }];
  }
  if (n.kind === 'clinic_suggestion') {
    // Tek öneri (suggestions_notify_insert): link_id yok, öneri kimliğiyle uzmanı Uzmanım seçer
    const sid = n.data?.suggestion_id ?? (Array.isArray(n.data?.suggestion_ids) ? n.data.suggestion_ids[0] : undefined);
    const params = { ...(n.data?.routine_group ? { routineGroup: n.data.routine_group } : {}), ...(sid ? { suggestionId: sid } : {}) };
    return ['Tabs', { screen: 'Uzmanım', params: Object.keys(params).length ? { ...params, at: Date.now() } : undefined }];
  }
  // Aile davet et: davet kullanıldı / davet ödülü (akislar.md 19) → davet sayfası (özet ve Apple hediye kodu)
  if (n.kind === 'guest_pass_used' || n.kind === 'referral_reward') return flagOn(PARENT_PAYWALL_FLAG) ? ['GuestPass'] : null;
  // Seans (akislar.md 20): uzmanın sayfasında Randevular, o seans vurgulu; cihazdaki hatırlatma da aynı yere
  if ((n.kind.startsWith('session_')) && n.data?.session_id) return ['Clinician', { sessionId: n.data.session_id }];
  // Ebeveyn eğitimi bayrağı kapalıyken (23 Kasım 2026) ders ve eğitim bildirimleri ekran açmaz
  const training = flagOn(PARENT_TRAINING_FLAG);
  // Uzmanın ders önerisi (akislar.md 22) → Gelişim › Ben
  if (n.kind === 'lesson_assigned') return training ? ['Tabs', { screen: 'Gelişim', params: { who: 'me' } }] : null;
  // Ebeveyn eğitimi (akislar.md 23; durumlar.md P21): o eğitimin sayfası
  if (!training && n.kind.startsWith('training_')) return null;
  if ((n.kind === 'training_assigned' || n.kind === 'training_mastered' || n.kind === 'training_reminder') && n.data?.training_id) {
    return ['Training', { trainingId: n.data.training_id }];
  }
  // Uzmandan gelen rapor (23 Kasım 2026): raporun kendisi
  if (n.kind === 'report_shared' && n.data?.report_id) return ['Report', { reportId: n.data.report_id }];
  if (n.kind === 'kvkk_answered') return ['Kvkk', { tab: 'list' }]; // KVKK başvurusu yanıtlandı (ortak P17)
  return null;
}
// Sunucu hatırlatma motoru (akislar.md 25 "Sunucu motoru"; bayrak nudges_server): metin sunucudan, yer data.nudge'a göre.
// Bilinmeyen tür ana ekranı açar (liste yine okundu sayar).
function nudgeTarget(kind: unknown): [string, object?] {
  switch (kind) {
    case 'child_none': return ['Tabs', { screen: 'Aile', params: { add: Date.now() } }];
    case 'game_link': return ['DeviceSetup'];
    case 'routine_none': return ['CreateTask'];
    case 'done_none': return ['Tabs', { screen: 'Maceralar' }];
    case 'review_waiting': return ['Review'];
    // trial_ending: üyelik ekranı yok (Moyo ücretsiz, 8 Aralık 2026) → ana ekran
    default: return ['Tabs', { screen: 'Ben' }]; // inactive, trial_ending ve bilinmeyenler
  }
}
export function openNotification(navigation: any, n: Pick<AppNotification, 'kind' | 'data'>) {
  const t = notificationTarget(n);
  // Sekmeler yığının dibinde: yeni bir sekme kopyası açılmasın, üstteki ekranlar kapanıp oraya dönülür (React Navigation 7)
  if (t?.[0] === 'Tabs') navigation.dispatch(StackActions.popTo('Tabs', t[1] as object | undefined));
  else if (t) navigation.navigate(...t);
  return !!t;
}

const ago = (iso: string) => {
  const m = Math.round((Date.now() - new Date(iso).getTime()) / 60000);
  if (m < 1) return 'şimdi';
  if (m < 60) return `${m} dk`;
  if (m < 1440) return `${Math.round(m / 60)} sa`;
  return `${Math.round(m / 1440)} g`;
};

export default function NotificationsScreen({ navigation }: any) {
  const { items, unread, markRead, remove } = useNotifications();

  // Ekranı olan bildirim: bildirimler kapanır ve o ekran açılır. Olmayan: yalnız okundu sayılır, ekran değişmez.
  const open = (n: AppNotification) => {
    if (!n.readAt) markRead([n.id]);
    if (!notificationTarget(n)) return;
    track('notification.open', { kind: n.kind });
    navigation.goBack();
    openNotification(navigation, n);
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.header}>
        <IconButton name="chevron-back" onPress={() => navigation.goBack()} label="Geri" />
        <Text style={styles.title}>Bildirimler</Text>
        <Pressable onPress={() => markRead()} disabled={!unread} hitSlop={8}>
          <Text style={[styles.link, !unread && { color: colors.faint }]}>Tümü okundu</Text>
        </Pressable>
        {/* Telefona gönderme anahtarı ve bildirim türleri ayar sayfasında (kullanıcı kararı 20 Kasım 2026) */}
        <IconButton name="settings-outline" onPress={() => navigation.navigate('NotificationSettings')} label="Bildirim ayarları" />
      </View>

      <FlatList
        data={items}
        keyExtractor={(n) => String(n.id)}
        contentContainerStyle={{ padding: 20, gap: 10 }}
        ListEmptyComponent={<Text style={styles.empty}>Henüz bildirim yok.</Text>}
        renderItem={({ item: n }) => (
          <Pressable onPress={() => open(n)} onLongPress={() => remove(n.id)} style={[styles.row, !n.readAt && styles.unread]}
            accessibilityHint={notificationTarget(n) ? 'Açmak için dokun. Uzun basınca silinir' : 'Uzun basınca silinir'}>
            <Ionicons name={icon[n.kind] ?? 'notifications-outline'} size={20} color={colors.ink} />
            <View style={{ flex: 1 }}>
              <Text style={[styles.h, !n.readAt && { fontWeight: '700' }]}>{n.title}</Text>
              {!!n.body && <Text style={styles.cap}>{n.body}</Text>}
            </View>
            <Text style={styles.cap}>{ago(n.createdAt)}</Text>
            {!n.readAt && <View style={styles.dot} />}
            {notificationTarget(n) && <Ionicons name="chevron-forward" size={16} color={colors.faint} />}
          </Pressable>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 12, paddingVertical: 8 },
  title: { flex: 1, fontSize: 17, fontWeight: '700', color: colors.text },
  link: { fontSize: 13, fontWeight: '600', color: colors.link },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14, borderRadius: radius.md, backgroundColor: colors.card, ...glass.card },
  unread: { backgroundColor: colors.inset },
  h: { fontSize: 14, fontWeight: '600', color: colors.text },
  cap: { fontSize: 12, color: colors.muted, marginTop: 2 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.progress },
  empty: { textAlign: 'center', color: colors.muted, marginTop: 40, lineHeight: 20, paddingHorizontal: 20 },
});
