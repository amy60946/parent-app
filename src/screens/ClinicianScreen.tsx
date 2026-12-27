import React, { useEffect, useRef, useState } from 'react';
import { View, Text, Pressable, ScrollView, StyleSheet, Alert, ActivityIndicator, useWindowDimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import Info from '../components/Info';
import Sheet from '../components/Sheet';
import SuggestionCard from '../components/SuggestionCard';
import RoutinePackCard from '../components/RoutinePackCard';
import ChangeSuggestionCard from '../components/ChangeSuggestionCard';
import { Avatar, IconButton, Toggle } from '../components/ui';
import { ClinicianAvatar } from '../components/ClinicianAvatar';
import { colors, radius, glass } from '../theme';
import { COLUMN } from '../components/Column';
import { useStore } from '../store';
import { useCare, groupClinicians } from '../lib/care';
import { useFlag } from '../clientConfig';
import { ClinicLink, setHistoryShared, stopSharing } from '../lib/clinic';
import { historyConsent, removeText, unlinkText } from '../data/clinicTexts';
import { formatTR, toISO } from '../dates';
import { track } from '../lib/track';
import { afterModal } from '../lib/modal';
import { useTabBarScroll } from '../lib/tabBarScroll';
import SessionsSection from '../components/SessionsSection';
import { SESSIONS_KEY, Session, refreshSessions } from '../lib/sessions';
import { peekCached } from '../lib/cached';
import { PARENT_TRAINING_FLAG, useTrainings } from '../lib/trainings';
import { reportable, useTargetBehaviors } from '../lib/incidents';
import { errorText } from '../lib/errors';

// Uzmanım › uzman (kullanıcı isteği 28 Ekim 2026, Joon "Care › therapist" örneğinden): bugün yapılacaklar (uzmanın aile
// verdiği görevler + davranış kaydı), görev önerileri, paylaşılan çocuklar.
// Sağ üstteki ayar: çocuğu uzmandan ayır ya da uzmanı tamamen kaldır (revoke_clinic_link; akislar.md 5, 8).
// 3 Kasım 2026 (kullanıcı isteği): uzman bağlıysa Uzmanım sekmesi doğrudan bu sayfayla açılır (CareScreen, tab modu):
// geri düğmesi yok, sağ üstte "Uzman bağla"; birden çok uzmanda üstte uzman seçici. Bu ekran bildirimden açılınca kullanılır.
export default function ClinicianScreen({ navigation, route }: any) {
  // Bildirimden açılınca yalnız paylaşım kimliği gelir (care_plan_shared / clinic_suggestion data.link_id; akislar.md 12.1)
  const { familyId } = useStore();
  const state = useCare(familyId);
  // Seans bildiriminden yalnız seans kimliği gelir (data.session_id): paylaşımı randevulardan bul
  const sessionId: string | undefined = route.params?.sessionId;
  // undefined: aranıyor · null: bulunamadı (uzman randevuyu sildi; session_cancelled) ya da okunamadı
  // Randevular önbellekte varsa paylaşım hemen bulunur (bekleme göstergesi yok), liste arkada tazelenir ("Moyo Mercek: G2")
  const known = () => peekCached<Session[] | null>(SESSIONS_KEY)?.find((s) => s.id === sessionId)?.linkId;
  const [sessionLink, setSessionLink] = useState<string | null | undefined>(known);
  const lookup = !!sessionId && !route.params?.linkId && !route.params?.clinicId;
  useEffect(() => {
    if (!lookup) return;
    setSessionLink(known());
    refreshSessions().then((l) => setSessionLink(l?.find((s) => s.id === sessionId)?.linkId ?? null)).catch(() => setSessionLink((x) => x ?? null));
  }, [sessionId]); // eslint-disable-line react-hooks/exhaustive-deps
  const linkId = route.params?.linkId ?? sessionLink ?? undefined;
  const clinicians = groupClinicians(state.care?.links ?? []);
  // Randevu bulunamazsa "paylaşım yok" yerine ilk uzmanın sayfası (bildirim verisinde paylaşım kimliği yok; tek uzmanlı ailede doğru yer)
  const clinicId: string | undefined = route.params?.clinicId ?? state.care?.links.find((l) => l.linkId === linkId)?.clinicId
    ?? (lookup && sessionLink === null ? clinicians[0]?.clinicId : undefined);
  // Randevu aranırken "Bu uzmanla paylaşım yok." bir an görünmesin
  if (lookup && sessionLink === undefined) {
    return <SafeAreaView style={styles.safe}><ActivityIndicator color={colors.ink} style={{ marginTop: 60 }} /></SafeAreaView>;
  }
  // Toplu öneri bildiriminden (clinic_suggestion data.routine_group; akislar.md 7.1) gelince o rutin paketi
  return <ClinicianView navigation={navigation} clinicId={clinicId} sessionId={sessionId} routineGroup={route.params?.routineGroup} {...state} />;
}

type CareHook = ReturnType<typeof useCare>;
export function ClinicianView({ navigation, clinicId, care, reload, setCare, tab, sessionId, routineGroup }: CareHook & {
  navigation: any; clinicId?: string; sessionId?: string; routineGroup?: string;
  // Uzmanım sekmesinde: kaydırılan içeriğin başı (uzman seçici, bekleyen davetler) ve "Uzman bağla"
  tab?: { top?: React.ReactNode; onConnect: () => void };
}) {
  const { children } = useStore();
  const [manage, setManage] = useState(false);
  const [busy, setBusy] = useState<string | null>(null);
  const c = groupClinicians(care?.links ?? []).find((x) => x.clinicId === clinicId);
  const childName = (id: string) => children.find((k) => k.id === id)?.name ?? '';
  // Son çocuk ayrılınca ya da uzman kaldırılınca: sekmede liste yenilenir, ayrı sayfada geri gidilir
  const leave = () => { if (tab) reload(); else navigation.goBack(); };
  // iPad: ekran sütunu kenardan ayrık; başlık da kartlarla aynı hizada, dört köşesi yuvarlak
  const wide = useWindowDimensions().width > COLUMN;
  // Ebeveyn eğitimi görevleri ve davranış olayı (ortak akislar.md 23–24: "Uzmanım › uzman › Günlük yapılacaklar"); sunucuda yoksa görünmez
  const trainings = useTrainings();
  const behaviors = useTargetBehaviors();
  const bar = useTabBarScroll({ enabled: !!tab }); // sekmede yüzen çubuğa bağlı; ayrı sayfada (yığın) çubuk yok
  // Bildirimden gelinen rutin paketi varsa öneriler bölümüne bir kez kaydır (kancalar erken dönüşten önce)
  const scrollRef = useRef<React.ComponentRef<typeof ScrollView>>(null);
  const scrolled = useRef(false);
  useEffect(() => { scrolled.current = false; }, [routineGroup]);
  const trainingOn = useFlag(PARENT_TRAINING_FLAG); // ebeveyn eğitimi kapalıyken (23 Kasım 2026) eğitim görevleri ve metni yok

  if (!care) return <SafeAreaView style={styles.safe}><ActivityIndicator color={colors.ink} style={{ marginTop: 60 }} /></SafeAreaView>;
  if (!c) {
    return (
      <SafeAreaView style={styles.safe} edges={['top']}>
        <View style={{ padding: 12 }}><IconButton name="chevron-back" label="Geri" onPress={() => navigation.goBack()} /></View>
        <Text style={[styles.text, { padding: 24, textAlign: 'center' }]}>Bu uzmanla paylaşım yok.</Text>
      </SafeAreaView>
    );
  }

  const links = c.links;
  const all = care.suggestions.filter((s) => links.some((l) => l.linkId === s.linkId));
  const suggestions = all.filter((s) => s.kind === 'new');
  // Değişiklik önerileri: aynı rutinin değişiklikleri tek kart, diğerleri görev başına (akislar.md 12.1 adım 7)
  const changes = Object.values(all.filter((s) => s.kind === 'change').reduce<Record<string, typeof all>>((acc, s) => {
    (acc[s.routine?.group ?? s.id] ??= []).push(s);
    return acc;
  }, {}));
  // Günlük rutin paketleri (aynı routine.group) tek kart; diğerleri tek tek (akislar.md 5.4 v2)
  const packs = Object.values(suggestions.filter((s) => s.routine).reduce<Record<string, typeof suggestions>>((acc, s) => {
    (acc[s.routine!.group] ??= []).push(s);
    return acc;
  }, {})).sort((a, b) => Number(b[0].routine!.group === routineGroup) - Number(a[0].routine!.group === routineGroup));
  const focusPack = !!routineGroup && packs.some((p) => p[0].routine!.group === routineGroup);
  const singles = suggestions.filter((s) => !s.routine);
  const dropSuggestions = (ids: string[]) => setCare((p) => p && ({ ...p, suggestions: p.suggestions.filter((x) => !ids.includes(x.id)) }));
  const unshared = children.filter((k) => !links.some((l) => l.childId === k.id));
  const myTrainings = (trainings ?? []).filter((t) => t.mine && t.status === 'active' && links.some((l) => l.linkId === t.linkId));
  const tRows = myTrainings.flatMap((t) => [
    ...t.tasks.map((k) => ({ key: k.id, kicker: 'Uygulama görevi', title: k.title,
      go: () => navigation.navigate('TrainingTask', { trainingId: t.id, taskId: k.id }) })),
    ...t.todos.filter((d) => !d.doneAt).map((d) => ({ key: d.id, kicker: 'Tek seferlik görev', title: d.title,
      go: () => navigation.navigate('TrainingTodo', { trainingId: t.id, todoId: d.id }) })),
  ]);
  const canReport = reportable(behaviors).some((l) => l.clinicId === c.clinicId);


  // Başka çocuk: davet ekranıyla aynı bilgi ve onay (ortak hukuk/30, uzman-paylasim-v2), o çocuk seçili açılır
  const add = (childId: string) => navigation.navigate('Invite', { add: { clinicId: c.clinicId, childId, clinician: c.name, clinic: c.clinic, title: c.title } });

  // Önceki uzman kayıtlarının bu uzmana aktarımı: açarken açık rıza (uzman-gecis-v1), kapatınca erişim hemen biter
  const history = (l: ClinicLink, on: boolean) => {
    const apply = async () => { try { await setHistoryShared(l.linkId, on); reload(); } catch (e) { Alert.alert('Kaydedilemedi', errorText(e)); } };
    if (!on) {
      return Alert.alert('Önceki kayıtların paylaşımı durdurulsun mu?', `${c.name}, ${childName(l.childId)} için önceki uzmanların kayıtlarını artık göremez.`,
        [{ text: 'Vazgeç', style: 'cancel' }, { text: 'Durdur', style: 'destructive', onPress: apply }]);
    }
    Alert.alert('Önceki uzmanın kayıtlarını da paylaş (adı gizlenir)', historyConsent(childName(l.childId), c.name),
      [{ text: 'Vazgeç', style: 'cancel' }, { text: 'Onaylıyorum', onPress: apply }]);
  };

  const unlink = (l: ClinicLink) => Alert.alert(`${childName(l.childId)} bu uzmandan ayrılsın mı?`, unlinkText(childName(l.childId), c.name), [
    { text: 'Vazgeç', style: 'cancel' },
    { text: 'Ayır', style: 'destructive', onPress: async () => {
      setBusy(l.linkId);
      try {
        await stopSharing(l.linkId);
        refreshSessions().catch(() => {}); // paylaşım bitince randevular kalkar; hatırlatmalar da (ortak randevu önbelleği tazelenir)
        track('clinic.unlink', { all: links.length === 1 });
        // Son çocuk da ayrıldı: sayfa kapanır (alttaki sayfa kapanınca; iOS'ta kapanırken geri gitmek dokunuşu kilitleyebilir)
        if (links.length === 1) { setManage(false); afterModal(leave); } else reload();
      } catch (e) { Alert.alert('Ayrılamadı', errorText(e)); } finally { setBusy(null); }
    } },
  ]);
  const remove = () => Alert.alert(`${c.name} kaldırılsın mı?`, removeText(c.name), [
    { text: 'Vazgeç', style: 'cancel' },
    { text: 'Uzmanı kaldır', style: 'destructive', onPress: async () => {
      setBusy('all');
      try {
        for (const l of links) await stopSharing(l.linkId);
        refreshSessions().catch(() => {}); // paylaşım bitince randevular kalkar; hatırlatmalar da
        track('clinic.remove', { n: links.length });
        setManage(false);
        afterModal(leave);
      } catch (e) { reload(); Alert.alert('Kaldırılamadı', errorText(e)); } finally { setBusy(null); }
    } },
  ]);

  return (
    <View style={styles.safe}>
      <SafeAreaView edges={['top']} style={[styles.hero, wide && styles.heroWide]}>
        {/* Sekmede: düğmeler üst satırda sağda (Uzman bağla + yönet), ad ve unvan alt satırda tam genişlik (telefonda kesilmesin) */}
        {tab && (
          <View style={{ flexDirection: 'row', justifyContent: 'flex-end', alignItems: 'center', gap: 8, paddingHorizontal: 12, paddingTop: 6 }}>
            <IconButton name="settings-outline" label="Uzmanı yönet" onPress={() => setManage(true)} color={colors.ink} style={styles.heroBtn} />
            {/* Uzman bağlıyken yalnız "+" (kullanıcı isteği 24 Kasım 2026); başka çocuk için başka uzman bağlanabilir */}
            <IconButton name="add" label="Yeni uzman bağla" onPress={tab.onConnect} color={colors.onInk} style={styles.connect} />
          </View>
        )}
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: tab ? 16 : 12, paddingTop: tab ? 4 : 6, paddingBottom: 18 }}>
          {!tab && <IconButton name="chevron-back" label="Geri" onPress={() => navigation.goBack()} color={colors.ink} style={styles.heroBtn} />}
          <ClinicianAvatar name={c.name} size={46} />
          <View style={{ flex: 1, gap: 2 }}>
            <Text style={styles.heroName} numberOfLines={1}>{c.name}</Text>
            <Text style={styles.heroCap} numberOfLines={2}>{[c.title, c.clinic !== c.name ? c.clinic : ''].filter(Boolean).join(' · ') || 'Uzman'}</Text>
          </View>
          {!tab && <IconButton name="settings-outline" label="Uzmanı yönet" onPress={() => setManage(true)} color={colors.ink} style={styles.heroBtn} />}
        </View>
      </SafeAreaView>

      <ScrollView ref={scrollRef} {...bar.scrollProps} contentContainerStyle={{ padding: 20, paddingBottom: tab ? bar.contentInsetBottom : 48, gap: 18 }}>
        {tab?.top}

        {changes.map((g) => (
          <ChangeSuggestionCard key={g[0].routine?.group ?? g[0].id} items={g} childName={childName(g[0].childId)} onDecided={dropSuggestions} />
        ))}

        <SessionsSection links={links} childName={childName} highlight={sessionId} />

        <Section title="Bugün yapılacaklar" info={trainingOn ? 'Uzmanının verdiği eğitim görevleri burada görünür. Davranış kaydı ekle, uzmanın görsün.'
          : 'Davranış kaydı ekle, uzmanın görsün.'}>
          {tRows.map((r, i) => (
            <Pressable key={r.key} onPress={r.go} style={[styles.row, i > 0 && styles.sep]} accessibilityRole="button">
              <View style={{ flex: 1, gap: 2 }}>
                <Text style={styles.kicker}>{r.kicker}</Text>
                <Text style={styles.rowTitle}>{r.title}</Text>
              </View>
              <Ionicons name="chevron-forward" size={16} color={colors.faint} />
            </Pressable>
          ))}
          {canReport && (
            <Pressable onPress={() => navigation.navigate('Incident', { clinicId: c.clinicId })} style={[styles.row, tRows.length > 0 && styles.sep]} accessibilityRole="button">
              <View style={{ flex: 1, gap: 2 }}>
                <Text style={styles.rowTitle}>Çocuğunun davranış olayını bildir</Text>
                <Text style={styles.cap}>Uzmanının belirlediği davranışlar</Text>
              </View>
              <Ionicons name="chevron-forward" size={16} color={colors.faint} />
            </Pressable>
          )}
          <Pressable onPress={() => navigation.navigate('Abc', { new: true })} style={[styles.row, (tRows.length > 0 || canReport) && styles.sep]} accessibilityRole="button">
            <View style={{ flex: 1, gap: 2 }}>
              <Text style={styles.rowTitle}>Davranış kaydı ekle</Text>
              <Text style={styles.cap}>Ne oldu, öncesinde ve sonrasında</Text>
            </View>
            <Ionicons name="chevron-forward" size={16} color={colors.faint} />
          </Pressable>
        </Section>

        {suggestions.length > 0 && (
          <View style={{ gap: 14 }} onLayout={(e) => {
            if (!focusPack || scrolled.current) return;
            scrolled.current = true;
            const y = e.nativeEvent.layout.y;
            setTimeout(() => scrollRef.current?.scrollTo({ y: Math.max(0, y - 12), animated: true }), 150);
          }}>
            <Text style={styles.section}>Rutin ve adım önerileri</Text>
            {packs.map((p) => (
              <RoutinePackCard key={p[0].routine!.group} items={p} childName={childName(p[0].childId)} onDecided={dropSuggestions}
                highlight={p[0].routine!.group === routineGroup} />
            ))}
            {singles.map((s) => (
              <SuggestionCard key={s.id} s={s} childName={childName(s.childId)} onDecided={(id) => dropSuggestions([id])} />
            ))}
          </View>
        )}

        <Section title="Paylaşılan çocuklar">
          {links.map((l, i) => {
            const k = children.find((x) => x.id === l.childId);
            return (
              <View key={l.linkId} style={[{ paddingVertical: 12, gap: 8 }, i > 0 && styles.sep]}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                  {k && <Avatar id={k.avatar} size={36} />}
                  <View style={{ flex: 1 }}>
                    <Text style={styles.rowTitle}>{childName(l.childId)}</Text>
                    <Text style={styles.cap}>Paylaşılıyor · {formatTR(toISO(new Date(l.consentAt)))}</Text>
                  </View>
                </View>
                {l.historyAvailable && (
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginLeft: 46 }}>
                    <View style={{ flex: 1 }}>
                      <Text style={{ fontSize: 13, fontWeight: '600', color: colors.text }}>Önceki uzmanın kayıtları</Text>
                      <Text style={styles.cap}>{l.historyShared ? 'Paylaşılıyor · önceki uzmanın adı gizli' : 'Paylaşılmıyor'}</Text>
                    </View>
                    <Toggle label="Önceki uzmanın kayıtlarını paylaş" value={l.historyShared} onChange={(on) => history(l, on)} />
                  </View>
                )}
              </View>
            );
          })}
          {unshared.map((k) => (
            <View key={k.id} style={[styles.row, styles.sep]}>
              <Avatar id={k.avatar} size={36} />
              <View style={{ flex: 1 }}>
                <Text style={styles.rowTitle}>{k.name}</Text>
                <Text style={styles.cap}>Paylaşılmıyor</Text>
              </View>
              <Pressable onPress={() => add(k.id)} hitSlop={8} accessibilityRole="button" accessibilityLabel={`${k.name} çocuğunu da paylaş`}
                style={{ height: 36, paddingHorizontal: 14, borderRadius: radius.pill, backgroundColor: colors.inset, alignItems: 'center', justifyContent: 'center' }}>
                <Text style={{ color: colors.text, fontSize: 14, fontWeight: '700' }}>Ekle</Text>
              </Pressable>
            </View>
          ))}
        </Section>

      </ScrollView>

      {/* Uzmanı yönet: çocuğu ayır / uzmanı kaldır */}
      <Sheet visible={manage} title="Uzmanı yönet" onClose={() => setManage(false)}>
        <Text style={styles.section}>Şu an bağlı</Text>
        <View style={styles.manageCard}>
          {links.map((l, i) => {
            const k = children.find((x) => x.id === l.childId);
            return (
              <View key={l.linkId} style={[styles.row, i > 0 && styles.sep]}>
                {k && <Avatar id={k.avatar} size={32} />}
                <Text style={[styles.rowTitle, { flex: 1 }]}>{childName(l.childId)}</Text>
                <Pressable onPress={() => unlink(l)} disabled={!!busy} hitSlop={8} accessibilityRole="button" accessibilityLabel={`${childName(l.childId)} çocuğunu uzmandan ayır`}>
                  {busy === l.linkId ? <ActivityIndicator color={colors.ink} /> : <Text style={styles.unlink}>Ayır</Text>}
                </Pressable>
              </View>
            );
          })}
        </View>
        <Pressable onPress={remove} disabled={!!busy} style={styles.remove} accessibilityRole="button">
          {busy === 'all' ? <ActivityIndicator color={colors.danger} /> : <Text style={styles.removeText}>{c.name} uzmanını kaldır</Text>}
        </Pressable>
        <Text style={[styles.cap, { textAlign: 'center' }]}>Uzman, ayırdığın çocuğun kayıtlarını artık göremez. Kendi aldığı notlar uzmanda kalır.</Text>
      </Sheet>
    </View>
  );
}

function Section({ title, info, children }: { title: string; info?: string; children: React.ReactNode }) {
  return (
    <View style={{ gap: 12 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
        <Text style={styles.section}>{title}</Text>
        {!!info && <Info title={title} text={info} />}
      </View>
      <View style={styles.card}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  hero: { backgroundColor: colors.card, borderBottomLeftRadius: 24, borderBottomRightRadius: 24, ...glass.card },
  heroBtn: { backgroundColor: colors.inset },
  heroWide: { marginHorizontal: 20, marginTop: 12, borderRadius: 24 },
  heroName: { fontSize: 20, fontWeight: '800', color: colors.text },
  heroCap: { fontSize: 13, color: colors.muted },
  connect: { backgroundColor: colors.ink },
  section: { fontSize: 16, fontWeight: '800', color: colors.text },
  text: { fontSize: 14, lineHeight: 20, color: colors.muted },
  cap: { fontSize: 12, lineHeight: 16, color: colors.muted },
  kicker: { fontSize: 11, fontWeight: '700', color: colors.muted, textTransform: 'uppercase', letterSpacing: 0.3 },
  card: { backgroundColor: colors.card, borderRadius: radius.md, paddingHorizontal: 16, ...glass.card },
  manageCard: { backgroundColor: colors.inset, borderRadius: radius.md, paddingHorizontal: 16 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 13 },
  sep: { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: colors.line },
  rowTitle: { fontSize: 15, fontWeight: '600', color: colors.text },
  unlink: { fontSize: 14, fontWeight: '700', color: colors.text },
  remove: { height: 48, borderRadius: radius.md, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: 'transparent', backgroundColor: colors.inset },
  removeText: { fontSize: 15, fontWeight: '700', color: colors.danger },
});
